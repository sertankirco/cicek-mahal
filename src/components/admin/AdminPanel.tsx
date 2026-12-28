import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Database,
  Flower2,
  Package,
  Truck,
  Users,
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { AdminBackupTab } from './AdminBackupTab';
import { AdminCustomersTab } from './AdminCustomersTab';
import { AdminDeliveryTab } from './AdminDeliveryTab';
import { AdminProductsTab } from './AdminProductsTab';

type AdminTab = 'products' | 'delivery' | 'customers' | 'backup';

interface AdminPanelProps {
  onExitAdmin: () => void;
}

export function AdminPanel({ onExitAdmin }: AdminPanelProps) {
  const { products, districts, customers, settings, storageWarning } = useStoreData();
  const [activeTab, setActiveTab] = useState<AdminTab>('products');

  const tabs: { id: AdminTab; label: string; icon: typeof Package; count?: number }[] = [
    { id: 'products', label: 'Ürünler & Fotoğraflar', icon: Package, count: products.length },
    { id: 'delivery', label: 'Kargo, Kurye & Ayarlar', icon: Truck, count: districts.length },
    { id: 'customers', label: 'Müşteriler & Siparişler', icon: Users, count: customers.length },
    { id: 'backup', label: 'Yedekleme', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F241F]">
      <header className="sticky top-0 z-30 border-b border-[#E8E2D9] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#234233] text-white">
              <Flower2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-2xl leading-none font-semibold text-[#1F241F]">
                {settings.brandName} — Yönetim Paneli
              </h1>
              <p className="text-[11px] text-[#646A64]">
                Ürün, fotoğraf, kargo/kurye ve müşteri yönetimi
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#234233] bg-[#EEF3EE] px-4 py-2 text-xs font-semibold text-[#234233] transition hover:bg-[#234233] hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Vitrine Dön
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {storageWarning && (
          <div className="mb-4 flex items-center gap-2 rounded-2xl border border-[#F0D5D3] bg-[#FDF2F1] px-4 py-3 text-xs font-medium text-[#9C352E]">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {storageWarning}
          </div>
        )}

        {/* Sekme Menüsü */}
        <div
          role="tablist"
          aria-label="Yönetim paneli sekmeleri"
          className="mb-6 flex gap-2 overflow-x-auto pb-1"
        >
          {tabs.map(({ id, label, icon: Icon, count }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-[#234233] text-white shadow-xs'
                    : 'border border-[#E2DBD0] bg-white text-[#414741] hover:border-[#234233]/40'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
                {typeof count === 'number' && (
                  <span
                    className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#F3EFE8] text-[#5E645E]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === 'products' && <AdminProductsTab />}
        {activeTab === 'delivery' && <AdminDeliveryTab />}
        {activeTab === 'customers' && <AdminCustomersTab />}
        {activeTab === 'backup' && <AdminBackupTab />}
      </main>
    </div>
  );
}
