import { DELIVERY_DISTRICTS, DELIVERY_TIME_SLOTS } from '../config/delivery';
import { STORE_CONFIG } from '../config/storeConfig';
import type {
  CartItem,
  ConfirmedOrder,
  DistrictOption,
  OrderFormState,
  OrderValidationErrors,
  StoreSettings,
  TimeSlotOption,
} from '../types/store';
import {
  formatCurrency,
  formatTurkishDate,
  generateOrderCode,
  getIsoDateOffset,
  normalizePhoneDigits,
} from './format';

export function calculateCourierFee(
  deliveryMethod: OrderFormState['deliveryMethod'],
  districtId: string,
  subtotal: number,
  districts: DistrictOption[] = DELIVERY_DISTRICTS,
  freeCourierThreshold: number | null = STORE_CONFIG.freeCourierThreshold,
): number {
  if (deliveryMethod === 'pickup') return 0;
  if (freeCourierThreshold !== null && freeCourierThreshold > 0 && subtotal >= freeCourierThreshold) {
    return 0;
  }
  const district = districts.find((d) => d.id === districtId);
  return district ? district.courierFee : 0;
}

export function resolveDeliveryDateLabel(form: OrderFormState): string {
  if (form.deliveryDay === 'today') {
    return `Bugün (${formatTurkishDate(getIsoDateOffset(0))})`;
  }
  if (form.deliveryDay === 'tomorrow') {
    return `Yarın (${formatTurkishDate(getIsoDateOffset(1))})`;
  }
  return form.customDate ? formatTurkishDate(form.customDate) : 'Belirtilmedi';
}

export function validateOrder(
  items: CartItem[],
  form: OrderFormState,
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  if (items.length === 0) {
    errors.cart = 'Sipariş oluşturmak için sepetinize en az bir ürün eklemelisiniz.';
  }

  if (form.deliveryMethod === 'courier' && !form.districtId) {
    errors.districtId = 'Lütfen teslimat yapılacak ilçeyi seçin.';
  }

  if (form.deliveryDay === 'custom') {
    if (!form.customDate) {
      errors.customDate = 'Lütfen bir teslimat tarihi seçin.';
    } else if (form.customDate < getIsoDateOffset(0)) {
      errors.customDate = 'Geçmiş bir tarih seçilemez.';
    }
  }

  if (!form.timeSlotId) {
    errors.timeSlotId = 'Lütfen teslimat saat aralığı seçin.';
  }

  if (form.recipientName.trim().length < 2) {
    errors.recipientName =
      form.deliveryMethod === 'pickup'
        ? 'Lütfen teslim alacak kişinin adını ve soyadını girin.'
        : 'Lütfen alıcının adını ve soyadını girin.';
  }

  const phoneDigits = normalizePhoneDigits(form.recipientPhone);
  if (phoneDigits.length < 10) {
    errors.recipientPhone = 'Lütfen geçerli bir telefon numarası girin (en az 10 hane).';
  }

  if (form.deliveryMethod === 'courier' && form.address.trim().length < 10) {
    errors.address = 'Lütfen mahalle, sokak, bina ve daire bilgisiyle açık adres girin.';
  }

  if (form.invoiceName.trim().length < 2) {
    errors.invoiceName = 'Lütfen fatura kesilecek kişinin adını ve soyadını girin.';
  }
  if (!/^\S+@\S+\.\S+$/.test(form.invoiceEmail.trim())) {
    errors.invoiceEmail = 'Lütfen geçerli bir e-posta adresi girin.';
  }
  if (normalizePhoneDigits(form.invoicePhone).length < 10) {
    errors.invoicePhone = 'Lütfen geçerli bir telefon numarası girin (en az 10 hane).';
  }
  if (form.corporateInvoice) {
    if (form.companyName.trim().length < 2) errors.companyName = 'Lütfen firma unvanını girin.';
    if (form.taxOffice.trim().length < 2) errors.taxOffice = 'Lütfen vergi dairesini girin.';
    // Şahıs firmalarında 11 haneli T.C. kimlik numarası kullanılır
    if (!/^\d{10,11}$/.test(form.taxNumber.trim())) {
      errors.taxNumber = 'Vergi numarası 10 ya da 11 haneli olmalı.';
    }
  }

  return errors;
}

export function buildConfirmedOrder(
  items: CartItem[],
  form: OrderFormState,
  options?: {
    districts?: DistrictOption[];
    timeSlots?: TimeSlotOption[];
    settings?: StoreSettings;
    paymentRef?: string;
  },
): ConfirmedOrder {
  const districts = options?.districts ?? DELIVERY_DISTRICTS;
  const timeSlots = options?.timeSlots ?? DELIVERY_TIME_SLOTS;
  const settings = options?.settings ?? STORE_CONFIG;

  const orderCode = generateOrderCode();
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const courierFee = calculateCourierFee(
    form.deliveryMethod,
    form.districtId,
    subtotal,
    districts,
    settings.freeCourierThreshold,
  );
  const total = subtotal + courierFee;

  const district = districts.find((d) => d.id === form.districtId) ?? null;
  const timeSlot = timeSlots.find((s) => s.id === form.timeSlotId);
  const timeSlotLabel = timeSlot ? timeSlot.label : 'Belirtilmedi';
  const deliveryDateLabel = resolveDeliveryDateLabel(form);

  const deliveryMethodLabel =
    form.deliveryMethod === 'courier' ? 'Kurye ile Teslimat' : 'Mağazadan Teslim';

  const productLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.productName}${item.variantLabel ? ` (${item.variantLabel})` : ''} x${item.quantity} — ${formatCurrency(
          item.unitPrice * item.quantity,
        )}`,
    )
    .join('\n');

  const addressBlock =
    form.deliveryMethod === 'courier'
      ? `İlçe: ${district?.name ?? 'Seçilmedi'}\nAdres: ${form.address.trim()}`
      : `Teslim Noktası: ${settings.pickupAddress}`;

  const cardNoteBlock = form.cardNote.trim()
    ? `"${form.cardNote.trim()}"`
    : 'Kart notu eklenmedi';

  const senderLabel = form.anonymousSender ? 'İsimsiz gönderilecek' : form.senderName.trim();
  const paymentLabel = form.paymentMethod === 'card' ? `Kredi Kartı, ödendi (Tosla no: ${options?.paymentRef})` : 'Havale/EFT';
  const invoiceLabel = [
    form.invoiceName.trim(),
    form.invoiceEmail.trim(),
    form.invoicePhone.trim(),
    ...(form.corporateInvoice
      ? [form.companyName.trim(), `${form.taxOffice.trim()} VD`, form.taxNumber.trim()]
      : []),
  ].join(' · ');

  const summaryLines = [
    `🌸 *${settings.brandName} — Yeni Sipariş Özeti*`,
    `Sipariş Kodu: ${orderCode}`,
    ``,
    `*Ürünler:*`,
    productLines,
    ``,
    `*Teslimat Bilgileri:*`,
    `Yöntem: ${deliveryMethodLabel}`,
    `Tarih: ${deliveryDateLabel}`,
    `Saat Aralığı: ${timeSlotLabel}`,
    addressBlock,
    ``,
    `*Alıcı Bilgileri:*`,
    `Ad Soyad: ${form.recipientName.trim()}`,
    `Telefon: ${form.recipientPhone.trim()}`,
    ``,
    `*Hediye Kart Notu:*`,
    cardNoteBlock,
    ...(senderLabel ? [`Gönderen: ${senderLabel}`] : []),
    ``,
    `*Fatura Bilgileri:*`,
    invoiceLabel,
    ``,
    `*Ödeme Özeti:*`,
    `Ürünler Ara Toplam: ${formatCurrency(subtotal)}`,
    `Kurye Ücreti: ${courierFee === 0 ? 'Ücretsiz' : formatCurrency(courierFee)}`,
    `*Genel Toplam: ${formatCurrency(total)}*`,
    `Ödeme Yöntemi: ${paymentLabel}`,
  ];

  const summaryText = summaryLines.join('\n');
  const cleanWaPhone = normalizePhoneDigits(settings.whatsappPhone);
  const whatsappUrl = `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(summaryText)}`;

  return {
    orderCode,
    createdAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    items: [...items],
    subtotal,
    courierFee,
    total,
    deliveryMethod: form.deliveryMethod,
    districtName: district?.name ?? null,
    deliveryDateLabel,
    timeSlotLabel,
    recipientName: form.recipientName.trim(),
    recipientPhone: form.recipientPhone.trim(),
    address: form.deliveryMethod === 'courier' ? form.address.trim() : settings.pickupAddress,
    cardNote: form.cardNote.trim(),
    senderLabel,
    paymentLabel,
    invoiceLabel,
    summaryText,
    whatsappUrl,
  };
}
