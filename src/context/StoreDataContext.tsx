import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DELIVERY_DISTRICTS,
  DELIVERY_TIME_SLOTS,
  QUICK_CARD_NOTES,
} from '../config/delivery';
import { STORE_CONFIG } from '../config/storeConfig';
import { PRODUCTS } from '../data/products';
import type {
  ConfirmedOrder,
  CustomerOrderRecord,
  DistrictOption,
  OrderStatus,
  Product,
  QuickCardNote,
  StoreSettings,
  TimeSlotOption,
} from '../types/store';

const STORAGE_KEYS = {
  products: 'cicek-mahal-products-v27',
  districts: 'cicek-mahal-districts-v2',
  timeSlots: 'cicek-mahal-timeslots-v2',
  settings: 'cicek-mahal-settings-v2',
  customers: 'cicek-mahal-customers-v2',
} as const;

const DEFAULT_SETTINGS: StoreSettings = {
  brandName: STORE_CONFIG.brandName,
  tagline: STORE_CONFIG.tagline,
  city: STORE_CONFIG.city,
  currency: STORE_CONFIG.currency,
  locale: STORE_CONFIG.locale,
  whatsappPhone: STORE_CONFIG.whatsappPhone,
  displayPhone: STORE_CONFIG.displayPhone,
  pickupAddress: STORE_CONFIG.pickupAddress,
  workingHours: STORE_CONFIG.workingHours,
  cardNoteMaxLength: STORE_CONFIG.cardNoteMaxLength,
  freeCourierThreshold: STORE_CONFIG.freeCourierThreshold,
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export interface StoreBackupPayload {
  exportedAt: string;
  version: number;
  settings: StoreSettings;
  products: Product[];
  districts: DistrictOption[];
  timeSlots: TimeSlotOption[];
  customers: CustomerOrderRecord[];
}

interface StoreDataContextValue {
  products: Product[];
  districts: DistrictOption[];
  timeSlots: TimeSlotOption[];
  quickCardNotes: QuickCardNote[];
  settings: StoreSettings;
  customers: CustomerOrderRecord[];
  storageWarning: string | null;

  // Ürün işlemleri
  upsertProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  // Kargo / Kurye / Ayar işlemleri
  setDistricts: (districts: DistrictOption[]) => void;
  setTimeSlots: (slots: TimeSlotOption[]) => void;
  updateSettings: (next: Partial<StoreSettings>) => void;

  // Müşteri & Sipariş işlemleri
  recordOrderFromStorefront: (order: ConfirmedOrder) => void;
  upsertCustomerRecord: (record: CustomerOrderRecord) => void;
  updateCustomerStatus: (recordId: string, status: OrderStatus) => void;
  deleteCustomerRecord: (recordId: string) => void;

  // Yedekleme & Sıfırlama
  exportBackup: () => StoreBackupPayload;
  importBackup: (payload: Partial<StoreBackupPayload>) => void;
  resetCatalogToDefaults: () => void;
}

const StoreDataContext = createContext<StoreDataContextValue | null>(null);

export function StoreDataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.products, PRODUCTS),
  );
  const [districts, setDistrictsState] = useState<DistrictOption[]>(() =>
    loadFromStorage(STORAGE_KEYS.districts, DELIVERY_DISTRICTS),
  );
  const [timeSlots, setTimeSlotsState] = useState<TimeSlotOption[]>(() =>
    loadFromStorage(STORAGE_KEYS.timeSlots, DELIVERY_TIME_SLOTS),
  );
  const [settings, setSettings] = useState<StoreSettings>(() => ({
    ...DEFAULT_SETTINGS,
    ...loadFromStorage<Partial<StoreSettings>>(STORAGE_KEYS.settings, {}),
  }));
  const [customers, setCustomers] = useState<CustomerOrderRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.customers, []),
  );
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    const ok = saveToStorage(STORAGE_KEYS.products, products);
    setStorageWarning(
      ok
        ? null
        : 'Tarayıcı depolama alanı doldu. Çok büyük görseller yerine daha az sayıda veya URL üzerinden fotoğraf ekleyin.',
    );
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.districts, districts);
  }, [districts]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.timeSlots, timeSlots);
  }, [timeSlots]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.settings, settings);
  }, [settings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.customers, customers);
  }, [customers]);

  const upsertProduct = useCallback((product: Product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) => (p.id === product.id ? product : p));
      }
      return [product, ...prev];
    });
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const setDistricts = useCallback((next: DistrictOption[]) => {
    setDistrictsState(next);
  }, []);

  const setTimeSlots = useCallback((next: TimeSlotOption[]) => {
    setTimeSlotsState(next);
  }, []);

  const updateSettings = useCallback((next: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  }, []);

  const recordOrderFromStorefront = useCallback((order: ConfirmedOrder) => {
    const record: CustomerOrderRecord = {
      id: `ord-${Date.now()}`,
      orderCode: order.orderCode,
      createdAt: new Date().toLocaleString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'yeni',
      customerName: order.recipientName,
      customerPhone: order.recipientPhone,
      deliveryMethod: order.deliveryMethod,
      districtName: order.districtName ?? 'Mağazadan Teslim',
      address: order.address,
      deliveryDateLabel: order.deliveryDateLabel,
      timeSlotLabel: order.timeSlotLabel,
      itemsSummary: order.items
        .map((item) => `${item.productName}${item.variantLabel ? ` (${item.variantLabel})` : ''} x${item.quantity}`)
        .join(', '),
      subtotal: order.subtotal,
      courierFee: order.courierFee,
      total: order.total,
      cardNote: order.cardNote,
      internalNote: [
        `Ödeme: ${order.paymentLabel}`,
        `Fatura: ${order.invoiceLabel}`,
        ...(order.senderLabel ? [`Gönderen: ${order.senderLabel}`] : []),
      ].join('\n'),
    };
    setCustomers((prev) => [record, ...prev]);
  }, []);

  const upsertCustomerRecord = useCallback((record: CustomerOrderRecord) => {
    setCustomers((prev) => {
      const exists = prev.some((r) => r.id === record.id);
      if (exists) {
        return prev.map((r) => (r.id === record.id ? record : r));
      }
      return [record, ...prev];
    });
  }, []);

  const updateCustomerStatus = useCallback((recordId: string, status: OrderStatus) => {
    setCustomers((prev) =>
      prev.map((r) => (r.id === recordId ? { ...r, status } : r)),
    );
  }, []);

  const deleteCustomerRecord = useCallback((recordId: string) => {
    setCustomers((prev) => prev.filter((r) => r.id !== recordId));
  }, []);

  const exportBackup = useCallback((): StoreBackupPayload => {
    return {
      exportedAt: new Date().toISOString(),
      version: 2,
      settings,
      products,
      districts,
      timeSlots,
      customers,
    };
  }, [settings, products, districts, timeSlots, customers]);

  const importBackup = useCallback((payload: Partial<StoreBackupPayload>) => {
    if (Array.isArray(payload.products)) setProducts(payload.products);
    if (Array.isArray(payload.districts)) setDistrictsState(payload.districts);
    if (Array.isArray(payload.timeSlots)) setTimeSlotsState(payload.timeSlots);
    if (payload.settings) setSettings({ ...DEFAULT_SETTINGS, ...payload.settings });
    if (Array.isArray(payload.customers)) setCustomers(payload.customers);
  }, []);

  const resetCatalogToDefaults = useCallback(() => {
    setProducts(PRODUCTS);
    setDistrictsState(DELIVERY_DISTRICTS);
    setTimeSlotsState(DELIVERY_TIME_SLOTS);
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const value = useMemo<StoreDataContextValue>(
    () => ({
      products,
      districts,
      timeSlots,
      quickCardNotes: QUICK_CARD_NOTES,
      settings,
      customers,
      storageWarning,
      upsertProduct,
      deleteProduct,
      setDistricts,
      setTimeSlots,
      updateSettings,
      recordOrderFromStorefront,
      upsertCustomerRecord,
      updateCustomerStatus,
      deleteCustomerRecord,
      exportBackup,
      importBackup,
      resetCatalogToDefaults,
    }),
    [
      products,
      districts,
      timeSlots,
      settings,
      customers,
      storageWarning,
      upsertProduct,
      deleteProduct,
      setDistricts,
      setTimeSlots,
      updateSettings,
      recordOrderFromStorefront,
      upsertCustomerRecord,
      updateCustomerStatus,
      deleteCustomerRecord,
      exportBackup,
      importBackup,
      resetCatalogToDefaults,
    ],
  );

  return (
    <StoreDataContext.Provider value={value}>{children}</StoreDataContext.Provider>
  );
}

export function useStoreData(): StoreDataContextValue {
  const context = useContext(StoreDataContext);
  if (!context) {
    throw new Error('useStoreData must be used within a StoreDataProvider');
  }
  return context;
}
