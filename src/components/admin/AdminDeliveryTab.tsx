import { useState } from 'react';
import { Check, Clock, Plus, Store, Trash2, Truck } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import type { DistrictOption, TimeSlotOption } from '../../types/store';

export function AdminDeliveryTab() {
  const {
    districts,
    timeSlots,
    settings,
    setDistricts,
    setTimeSlots,
    updateSettings,
  } = useStoreData();

  const [newDistrictName, setNewDistrictName] = useState('');
  const [newDistrictSide, setNewDistrictSide] = useState<'Avrupa' | 'Anadolu'>('Avrupa');
  const [newDistrictFee, setNewDistrictFee] = useState('180');

  const [newSlotLabel, setNewSlotLabel] = useState('');
  const [newSlotSublabel, setNewSlotSublabel] = useState('');
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const flashSaved = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => setSavedToast(null), 2500);
  };

  const handleDistrictUpdate = (
    id: string,
    field: keyof DistrictOption,
    value: string | number,
  ) => {
    setDistricts(
      districts.map((d) => (d.id === id ? { ...d, [field]: value } : d)),
    );
  };

  const handleAddDistrict = (event: React.FormEvent) => {
    event.preventDefault();
    const name = newDistrictName.trim();
    if (!name) return;
    const id = `${name
      .toLocaleLowerCase('tr-TR')
      .replace(/[^a-z0-9]/g, '-')}-${Date.now()}`;
    setDistricts([
      ...districts,
      {
        id,
        name,
        side: newDistrictSide,
        courierFee: Math.max(0, Number(newDistrictFee) || 0),
      },
    ]);
    setNewDistrictName('');
    flashSaved(`${name} ilçesi kurye listesine eklendi.`);
  };

  const handleDeleteDistrict = (id: string) => {
    setDistricts(districts.filter((d) => d.id !== id));
  };

  const handleSlotUpdate = (
    id: string,
    field: keyof TimeSlotOption,
    value: string,
  ) => {
    setTimeSlots(
      timeSlots.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  };

  const handleAddSlot = (event: React.FormEvent) => {
    event.preventDefault();
    const label = newSlotLabel.trim();
    if (!label) return;
    setTimeSlots([
      ...timeSlots,
      {
        id: `slot-${Date.now()}`,
        label,
        sublabel: newSlotSublabel.trim() || undefined,
      },
    ]);
    setNewSlotLabel('');
    setNewSlotSublabel('');
    flashSaved(`${label} saat aralığı eklendi.`);
  };

  return (
    <div className="space-y-6">
      {savedToast && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#CBE0D1] bg-[#EDF7F0] px-4 py-3 text-sm font-medium text-[#1E5C36]">
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          {savedToast}
        </div>
      )}

      {/* Mağaza, İletişim & Kargo Genel Ayarları */}
      <section className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Store className="h-4 w-4 text-[#234233]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1F241F]">
            Mağaza, WhatsApp & Ücretsiz Kurye Ayarları
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              Mağaza Adı
            </label>
            <input
              type="text"
              value={settings.brandName}
              onChange={(e) => updateSettings({ brandName: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              Alt Slogan
            </label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => updateSettings({ tagline: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              WhatsApp Sipariş Numarası (Başında + olmadan, örn. 905321234567)
            </label>
            <input
              type="text"
              value={settings.whatsappPhone}
              onChange={(e) => updateSettings({ whatsappPhone: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              Sitede Görünen Telefon
            </label>
            <input
              type="text"
              value={settings.displayPhone}
              onChange={(e) => updateSettings({ displayPhone: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              Mağazadan Teslim Adresi
            </label>
            <input
              type="text"
              value={settings.pickupAddress}
              onChange={(e) => updateSettings({ pickupAddress: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              Çalışma Saatleri
            </label>
            <input
              type="text"
              value={settings.workingHours}
              onChange={(e) => updateSettings({ workingHours: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
              Ücretsiz Kurye Alt Limiti (₺) — Boş bırakılırsa kapalı
            </label>
            <input
              type="number"
              min={0}
              placeholder="Örn. 3500"
              value={settings.freeCourierThreshold ?? ''}
              onChange={(e) => {
                const raw = e.target.value.trim();
                updateSettings({
                  freeCourierThreshold: raw === '' ? null : Math.max(0, Number(raw) || 0),
                });
              }}
              className="tabular-nums w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5 py-2 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* İlçe Bazlı Kurye Ücretleri */}
      <section className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#234233]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1F241F]">
            İlçe Bazlı Kurye / Kargo Ücretleri ({districts.length} ilçe)
          </h3>
        </div>

        <div className="space-y-2">
          {districts.map((district) => (
            <div
              key={district.id}
              className="grid grid-cols-12 items-center gap-2 rounded-xl bg-[#FAF8F5] p-2.5"
            >
              <input
                type="text"
                value={district.name}
                onChange={(e) => handleDistrictUpdate(district.id, 'name', e.target.value)}
                aria-label="İlçe adı"
                className="col-span-5 rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs font-semibold sm:col-span-5"
              />
              <select
                value={district.side}
                onChange={(e) =>
                  handleDistrictUpdate(
                    district.id,
                    'side',
                    e.target.value as 'Avrupa' | 'Anadolu',
                  )
                }
                aria-label="Yaka seçimi"
                className="col-span-3 rounded-lg border border-[#DDD6CA] bg-white px-2 py-1.5 text-xs"
              >
                <option value="Avrupa">Avrupa</option>
                <option value="Anadolu">Anadolu</option>
              </select>
              <div className="relative col-span-3">
                <input
                  type="number"
                  min={0}
                  value={district.courierFee}
                  onChange={(e) =>
                    handleDistrictUpdate(
                      district.id,
                      'courierFee',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  aria-label="Kurye ücreti"
                  className="tabular-nums w-full rounded-lg border border-[#DDD6CA] bg-white py-1.5 pr-6 pl-2.5 text-xs font-bold"
                />
                <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-[11px] text-[#737873]">
                  ₺
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteDistrict(district.id)}
                aria-label={`${district.name} ilçesini sil`}
                className="col-span-1 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-[#8A8F8A] hover:bg-[#FDF1F0] hover:text-[#B4443C]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddDistrict}
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F0EAE1] pt-4"
        >
          <input
            type="text"
            value={newDistrictName}
            onChange={(e) => setNewDistrictName(e.target.value)}
            placeholder="Yeni ilçe adı (örn. Başakşehir)"
            className="min-w-44 flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs outline-none focus:border-[#234233] focus:bg-white"
          />
          <select
            value={newDistrictSide}
            onChange={(e) => setNewDistrictSide(e.target.value as 'Avrupa' | 'Anadolu')}
            className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs"
          >
            <option value="Avrupa">Avrupa Yakası</option>
            <option value="Anadolu">Anadolu Yakası</option>
          </select>
          <input
            type="number"
            min={0}
            value={newDistrictFee}
            onChange={(e) => setNewDistrictFee(e.target.value)}
            placeholder="Ücret (₺)"
            className="tabular-nums w-24 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#234233] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193125]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            İlçe Ekle
          </button>
        </form>
      </section>

      {/* Teslimat Saat Aralıkları */}
      <section className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#234233]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1F241F]">Teslimat Saat Aralıkları</h3>
        </div>

        <div className="space-y-2">
          {timeSlots.map((slot) => (
            <div
              key={slot.id}
              className="grid grid-cols-12 items-center gap-2 rounded-xl bg-[#FAF8F5] p-2.5"
            >
              <input
                type="text"
                value={slot.label}
                onChange={(e) => handleSlotUpdate(slot.id, 'label', e.target.value)}
                className="col-span-5 rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs font-semibold"
              />
              <input
                type="text"
                value={slot.sublabel ?? ''}
                onChange={(e) => handleSlotUpdate(slot.id, 'sublabel', e.target.value)}
                placeholder="Alt etiket (örn. Öğle teslimatı)"
                className="col-span-6 rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => setTimeSlots(timeSlots.filter((s) => s.id !== slot.id))}
                aria-label={`${slot.label} saat aralığını sil`}
                className="col-span-1 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-[#8A8F8A] hover:bg-[#FDF1F0] hover:text-[#B4443C]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddSlot}
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F0EAE1] pt-4"
        >
          <input
            type="text"
            value={newSlotLabel}
            onChange={(e) => setNewSlotLabel(e.target.value)}
            placeholder="Saat aralığı (örn. 20:00 - 22:00)"
            className="min-w-44 flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs outline-none focus:border-[#234233] focus:bg-white"
          />
          <input
            type="text"
            value={newSlotSublabel}
            onChange={(e) => setNewSlotSublabel(e.target.value)}
            placeholder="Açıklama (örn. Gece ekspres)"
            className="min-w-40 flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs outline-none focus:border-[#234233] focus:bg-white"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#234233] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193125]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Saat Ekle
          </button>
        </form>
      </section>
    </div>
  );
}
