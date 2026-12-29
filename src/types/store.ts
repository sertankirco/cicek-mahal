export type ProductCategoryId =
  | 'teraryumlar'
  | 'bonsai-agaclar'
  | 'isikli-peri-mahal'
  | 'cam-vazo-ozel-bitkiler';

export type VariantCode = 'standart' | 'buyuk' | 'vip';

export interface ProductVariant {
  code: VariantCode;
  label: string;
  detail: string;
  price: number;
}

export interface ProductCareTip {
  label: string;
  text: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  category: ProductCategoryId;
  shortDescription: string;
  features: string[];
  dimensions?: string[];
  story?: string;
  careTips?: ProductCareTip[];
  badge?: string;
  image: string;
  images: string[];
  video?: string;
  imageAlt: string;
  sameDayAvailable: boolean;
  variants: ProductVariant[];
}

export interface CategoryOption {
  id: 'tumu' | ProductCategoryId;
  label: string;
  description: string;
}

export interface CartItem {
  key: string; // `${productId}::${variantCode}`
  productId: string;
  productName: string;
  image: string;
  variantCode: VariantCode;
  variantLabel: string; // tek fiyatlı üründe boş
  unitPrice: number;
  quantity: number;
}

export type DeliveryMethod = 'courier' | 'pickup';

export type PaymentMethod = 'card' | 'transfer';

export type DeliveryDayOption = 'today' | 'tomorrow' | 'custom';

export interface DistrictOption {
  id: string;
  name: string;
  side: 'Avrupa' | 'Anadolu';
  courierFee: number;
  estimatedNote?: string;
}

export interface TimeSlotOption {
  id: string;
  label: string;
  sublabel?: string;
}

export interface QuickCardNote {
  id: string;
  label: string;
  text: string;
}

export interface OrderFormState {
  deliveryMethod: DeliveryMethod;
  districtId: string;
  deliveryDay: DeliveryDayOption;
  customDate: string; // YYYY-MM-DD
  timeSlotId: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  cardNote: string;
  senderName: string;
  anonymousSender: boolean;
  invoiceName: string;
  invoiceEmail: string;
  invoicePhone: string;
  corporateInvoice: boolean;
  companyName: string;
  taxOffice: string;
  taxNumber: string;
  paymentMethod: PaymentMethod;
}

export interface OrderValidationErrors {
  cart?: string;
  districtId?: string;
  customDate?: string;
  timeSlotId?: string;
  recipientName?: string;
  recipientPhone?: string;
  address?: string;
  invoiceName?: string;
  invoiceEmail?: string;
  invoicePhone?: string;
  companyName?: string;
  taxOffice?: string;
  taxNumber?: string;
}

export interface StoreSettings {
  brandName: string;
  tagline: string;
  city: string;
  currency: string;
  locale: string;
  whatsappPhone: string;
  displayPhone: string;
  pickupAddress: string;
  workingHours: string;
  cardNoteMaxLength: number;
  freeCourierThreshold: number | null;
}

export type OrderStatus = 'yeni' | 'hazirlaniyor' | 'kuryede' | 'teslim-edildi' | 'iptal';

export interface CustomerOrderRecord {
  id: string;
  orderCode: string;
  createdAt: string;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  deliveryMethod: DeliveryMethod;
  districtName: string;
  address: string;
  deliveryDateLabel: string;
  timeSlotLabel: string;
  itemsSummary: string;
  subtotal: number;
  courierFee: number;
  total: number;
  cardNote: string;
  internalNote: string;
}

export interface ConfirmedOrder {
  orderCode: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  courierFee: number;
  total: number;
  deliveryMethod: DeliveryMethod;
  districtName: string | null;
  deliveryDateLabel: string;
  timeSlotLabel: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  cardNote: string;
  senderLabel: string;
  paymentLabel: string;
  invoiceLabel: string;
  summaryText: string;
  whatsappUrl: string;
}
