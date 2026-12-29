/**
 * Mağaza genel ayarları.
 * Vercel üzerinde ortam değişkeni (VITE_WHATSAPP_PHONE) tanımlayarak
 * WhatsApp sipariş numarasını koda dokunmadan güncelleyebilirsiniz.
 */
export const STORE_CONFIG = {
  brandName: 'Çiçek Mahal',
  tagline: 'Butik Bitki, Teraryum & Bonsai Atölyesi',
  city: 'İstanbul',
  currency: 'TRY',
  locale: 'tr-TR',
  /**
   * Uluslararası formatta, başında + veya boşluk olmadan WhatsApp numarası.
   * Örnek: '905320000000'
   */
  whatsappPhone: (import.meta.env.VITE_WHATSAPP_PHONE as string | undefined) || '905320000000',
  displayPhone: '+90 532 000 00 00',
  pickupAddress: 'Teşvikiye Mah. Hüsrev Gerede Cad. No: 42/A, Şişli / İstanbul',
  workingHours: 'Her gün 09:00 – 20:30',
  cardNoteMaxLength: 180,
  /**
   * Havale/EFT hesabı. IBAN boşken ödeme adımında "hesap bilgileri WhatsApp'tan gönderilir" yazar;
   * doldurulunca IBAN ve kopyalama düğmesi görünür.
   */
  bankTransfer: { accountHolder: '', bankName: '', iban: '' } as {
    accountHolder: string;
    bankName: string;
    iban: string;
  },
  /**
   * Opsiyonel: Belirli bir tutar üzeri ücretsiz kurye kampanyası tanımlamak için
   * null yerine sayısal tutar (örn. 3500) verebilirsiniz.
   */
  freeCourierThreshold: null as number | null,
} as const;
