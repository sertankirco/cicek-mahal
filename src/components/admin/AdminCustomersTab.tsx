import { useMemo, useState } from 'react';
import {
  MessageCircle,
  Pencil,
  Plus,
  Search,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import type { CustomerOrderRecord, DeliveryMethod, OrderStatus } from '../../types/store';
import {
  formatCurrency,
  generateOrderCode,
  normalizePhoneDigits,
} from '../../utils/format';

const STATUS_META: Record<OrderStatus, { label: string; className: string }> = {
  yeni: { label: 'Yeni', className: 'bg-[#EEF3EE] text-[#234233]' },
  hazirlaniyor: { label: 'Hazırlanıyor', className: 'bg-[#FEF4E6] text-[#9A5B13]' },
  kuryede: { label: 'Kuryede', className: 'bg-[#E9F2FE] text-[#1D4ED8]' },
  'teslim-edildi': { label: 'Teslim Edildi', className: 'bg-[#E6F5EC] text-[#1E6B3E]' },
  iptal: { label: 'İptal', className: 'bg-[#FDECEC] text-[#B4443C]' },
};

function createEmptyCustomerRecord(): CustomerOrderRecord {
  return {
    id: `cust-${Date.now()}`,
    orderCode: generateOrderCode(),
    createdAt: new Date().toLocaleString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    status: 'yeni',
    customerName: '',
    customerPhone: '',
    deliveryMethod: 'courier',
    districtName: 'Şişli',
    address: '',
    deliveryDateLabel: 'Bugün',
    timeSlotLabel: '14:00 - 17:00',
    itemsSummary: '',
    subtotal: 0,
    courierFee: 140,
    total: 140,
    cardNote: '',
    internalNote: '',
  };
}

export function AdminCustomersTab() {
  const {
    customers,
    districts,
    timeSlots,
    upsertCustomerRecord,
    updateCustomerStatus,
    deleteCustomerRecord,
  } = useStoreData();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'tumu' | OrderStatus>('tumu');
  const [editing, setEditing] = useState<CustomerOrderRecord | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR');
    return customers.filter((c) => {
      if (statusFilter !== 'tumu' && c.status !== statusFilter) return false;
      if (!q) return true;
      return `${c.orderCode} ${c.customerName} ${c.customerPhone} ${c.districtName} ${c.itemsSummary}`
        .toLocaleLowerCase('tr-TR')
        .includes(q);
    });
  }, [customers, search, statusFilter]);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !editing.customerName.trim()) return;
    const subtotal = Math.max(0, Number(editing.subtotal) || 0);
    const courierFee =
      editing.deliveryMethod === 'pickup' ? 0 : Math.max(0, Number(editing.courierFee) || 0);
    upsertCustomerRecord({
      ...editing,
      customerName: editing.customerName.trim(),
      customerPhone: editing.customerPhone.trim(),
      address: editing.address.trim(),
      itemsSummary: editing.itemsSummary.trim(),
      cardNote: editing.cardNote.trim(),
      internalNote: editing.internalNote.trim(),
      subtotal,
      courierFee,
      total: subtotal + courierFee,
    });
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      {/* Araç çubuğu */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E8E2D9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative min-w-52 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7E847E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Müşteri adı, telefon, sipariş kodu veya ilçe ara..."
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] py-2 pr-3 pl-9 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'tumu' | OrderStatus)}
            aria-label="Sipariş durumuna göre filtrele"
            className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-sm outline-none focus:border-[#234233]"
          >
            <option value="tumu">Tüm Durumlar ({customers.length})</option>
            {(Object.keys(STATUS_META) as OrderStatus[]).map((status) => (
              <option key={status} value={status}>
                {STATUS_META[status].label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setEditing(createEmptyCustomerRecord())}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#234233] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193125]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Yeni Müşteri / Sipariş Ekle
        </button>
      </div>

      {/* Kayıt Listesi */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D6CEC2] bg-white px-6 py-12 text-center">
          <UserPlus className="mx-auto h-9 w-9 text-[#A7A093]" aria-hidden="true" />
          <p className="font-display mt-3 text-2xl font-semibold text-[#1F241F]">
            Henüz müşteri veya sipariş kaydı yok
          </p>
          <p className="mt-1 text-xs text-[#5E645E]">
            Vitrinden onaylanan siparişler otomatik olarak buraya düşer. İsterseniz yukarıdan
            manuel müşteri/sipariş kaydı da oluşturabilirsiniz.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((record) => {
            const digits = normalizePhoneDigits(record.customerPhone);
            const waPhone = digits.startsWith('90')
              ? digits
              : digits.startsWith('0')
                ? `9${digits}`
                : `90${digits}`;
            const statusStyle = STATUS_META[record.status];

            return (
              <div
                key={record.id}
                className="rounded-2xl border border-[#E8E2D9] bg-white p-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#234233]">
                        {record.orderCode}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle.className}`}
                      >
                        {statusStyle.label}
                      </span>
                      <span className="text-[11px] text-[#737873]">{record.createdAt}</span>
                    </div>
                    <h4 className="mt-1 text-base font-bold text-[#1F241F]">
                      {record.customerName}{' '}
                      <span className="text-xs font-medium text-[#5E645E]">
                        · {record.customerPhone}
                      </span>
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={record.status}
                      onChange={(e) =>
                        updateCustomerStatus(record.id, e.target.value as OrderStatus)
                      }
                      aria-label="Sipariş durumunu değiştir"
                      className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-[#234233]"
                    >
                      {(Object.keys(STATUS_META) as OrderStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {STATUS_META[st].label}
                        </option>
                      ))}
                    </select>

                    {digits.length >= 10 && (
                      <a
                        href={`https://wa.me/${waPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl bg-[#E8F6EE] px-3 py-1.5 text-xs font-semibold text-[#1E7A46] hover:bg-[#D5EEDF]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setEditing({ ...record })}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DDD6CA] px-3 py-1.5 text-xs font-semibold text-[#1F241F] hover:border-[#234233]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Düzenle
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('Bu müşteri/sipariş kaydını silmek istediğinize emin misiniz?')) {
                          deleteCustomerRecord(record.id);
                        }
                      }}
                      aria-label="Kaydı sil"
                      className="cursor-pointer rounded-xl p-1.5 text-[#8A8F8A] hover:bg-[#FDF1F0] hover:text-[#B4443C]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 border-t border-[#F2ECE3] pt-3 text-xs text-[#4A504A] sm:grid-cols-3">
                  <div>
                    <span className="block font-semibold text-[#1F241F]">Teslimat</span>
                    <span>
                      {record.deliveryMethod === 'courier'
                        ? `Kurye · ${record.districtName}`
                        : 'Mağazadan Teslim'}
                    </span>
                    <span className="block text-[#6B706B]">
                      {record.deliveryDateLabel} · {record.timeSlotLabel}
                    </span>
                    {record.address && (
                      <span className="mt-0.5 block text-[#5E645E]">{record.address}</span>
                    )}
                  </div>

                  <div>
                    <span className="block font-semibold text-[#1F241F]">
                      Sipariş & Kart Notu
                    </span>
                    <span>{record.itemsSummary || 'Ürün belirtilmedi'}</span>
                    {record.cardNote && (
                      <span className="mt-1 block italic text-[#5E645E]">
                        Kart: “{record.cardNote}”
                      </span>
                    )}
                    {record.internalNote && (
                      <span className="mt-1 block rounded bg-[#FAF8F5] px-2 py-1 text-[11px] font-medium text-[#234233]">
                        Not: {record.internalNote}
                      </span>
                    )}
                  </div>

                  <div className="sm:text-right">
                    <span className="block text-[#6B706B]">
                      Ürün: {formatCurrency(record.subtotal)} · Kurye:{' '}
                      {record.courierFee === 0 ? 'Ücretsiz' : formatCurrency(record.courierFee)}
                    </span>
                    <span className="tabular-nums mt-0.5 block text-base font-bold text-[#234233]">
                      {formatCurrency(record.total)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Müşteri / Sipariş Düzenleme Modalı */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Müşteri ve sipariş formu"
        >
          <div
            onClick={() => setEditing(null)}
            className="fixed inset-0 bg-[#1A201A]/55 backdrop-blur-[2px]"
          />

          <form
            onSubmit={handleSave}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8E2D9] bg-white px-6 py-4">
              <h3 className="font-display text-2xl font-semibold text-[#1F241F]">
                Müşteri & Sipariş Detayları ({editing.orderCode})
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Formu kapat"
                className="cursor-pointer rounded-full p-2 text-[#5E645E] hover:bg-[#F3EFE8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="drawer-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Müşteri / Alıcı Adı Soyadı *
                  </label>
                  <input
                    required
                    type="text"
                    value={editing.customerName}
                    onChange={(e) =>
                      setEditing({ ...editing, customerName: e.target.value })
                    }
                    placeholder="Örn. Ayşe Yılmaz"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Telefon Numarası
                  </label>
                  <input
                    type="tel"
                    value={editing.customerPhone}
                    onChange={(e) =>
                      setEditing({ ...editing, customerPhone: e.target.value })
                    }
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Teslimat Yöntemi
                  </label>
                  <select
                    value={editing.deliveryMethod}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        deliveryMethod: e.target.value as DeliveryMethod,
                      })
                    }
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                  >
                    <option value="courier">Kurye ile Teslimat</option>
                    <option value="pickup">Mağazadan Teslim</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    İlçe
                  </label>
                  <select
                    value={editing.districtName}
                    onChange={(e) => {
                      const found = districts.find((d) => d.name === e.target.value);
                      setEditing({
                        ...editing,
                        districtName: e.target.value,
                        courierFee: found ? found.courierFee : editing.courierFee,
                      });
                    }}
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                  >
                    {districts.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({formatCurrency(d.courierFee)})
                      </option>
                    ))}
                    <option value="Mağazadan Teslim">Mağazadan Teslim</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Teslimat Günü
                  </label>
                  <input
                    type="text"
                    value={editing.deliveryDateLabel}
                    onChange={(e) =>
                      setEditing({ ...editing, deliveryDateLabel: e.target.value })
                    }
                    placeholder="Örn. Bugün veya 18 Aralık"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Saat Aralığı
                  </label>
                  <select
                    value={editing.timeSlotLabel}
                    onChange={(e) =>
                      setEditing({ ...editing, timeSlotLabel: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot.id} value={slot.label}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                  Açık Teslimat Adresi
                </label>
                <textarea
                  rows={2}
                  value={editing.address}
                  onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                  placeholder="Mahalle, sokak, bina ve daire bilgisi..."
                  className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Ürün Tutarı (₺)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editing.subtotal}
                    onChange={(e) =>
                      setEditing({ ...editing, subtotal: Number(e.target.value) || 0 })
                    }
                    className="tabular-nums w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm font-semibold"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Kurye Ücreti (₺)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editing.courierFee}
                    onChange={(e) =>
                      setEditing({ ...editing, courierFee: Number(e.target.value) || 0 })
                    }
                    className="tabular-nums w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm font-semibold"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Durum
                  </label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as OrderStatus })
                    }
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                  >
                    {(Object.keys(STATUS_META) as OrderStatus[]).map((st) => (
                      <option key={st} value={st}>
                        {STATUS_META[st].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                  Sipariş Edilen Ürünler
                </label>
                <input
                  type="text"
                  value={editing.itemsSummary}
                  onChange={(e) =>
                    setEditing({ ...editing, itemsSummary: e.target.value })
                  }
                  placeholder="Örn. Bonsai Buda Şelale (Standart) x1"
                  className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Hediye Kart Notu
                  </label>
                  <textarea
                    rows={2}
                    value={editing.cardNote}
                    onChange={(e) => setEditing({ ...editing, cardNote: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Mağaza İçi Not (Sadece siz görürsünüz)
                  </label>
                  <textarea
                    rows={2}
                    value={editing.internalNote}
                    onChange={(e) =>
                      setEditing({ ...editing, internalNote: e.target.value })
                    }
                    placeholder="Örn. Kapıda ödeme / teslimattan önce ara"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#E8E2D9] bg-white px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-full border border-[#DDD6CA] px-5 py-2.5 text-xs font-semibold text-[#4A504A] hover:bg-[#FAF8F5]"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#234233] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#193125]"
              >
                Kaydı Kaydet
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
