import {
  Calendar,
  Clock,
  Gift,
  MapPin,
  Store,
  Truck,
  User,
} from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';
import type {
  DeliveryDayOption,
  DeliveryMethod,
  OrderFormState,
  OrderValidationErrors,
} from '../types/store';
import { formatCurrency, getIsoDateOffset } from '../utils/format';

interface CheckoutFormProps {
  form: OrderFormState;
  errors: OrderValidationErrors;
  onChange: <K extends keyof OrderFormState>(field: K, value: OrderFormState[K]) => void;
}

const DAY_OPTIONS: { id: DeliveryDayOption; label: string }[] = [
  { id: 'today', label: 'Bugün' },
  { id: 'tomorrow', label: 'Yarın' },
  { id: 'custom', label: 'Tarih Seç' },
];

export function CheckoutForm({ form, errors, onChange }: CheckoutFormProps) {
  const { districts, timeSlots, quickCardNotes, settings } = useStoreData();
  const europeDistricts = districts.filter((d) => d.side === 'Avrupa');
  const anatoliaDistricts = districts.filter((d) => d.side === 'Anadolu');
  const todayIso = getIsoDateOffset(0);
  const noteLength = form.cardNote.length;
  const maxNoteLength = settings.cardNoteMaxLength;

  const setDeliveryMethod = (method: DeliveryMethod) => {
    onChange('deliveryMethod', method);
  };

  return (
    <div className="space-y-6">
      {/* 1. Teslimat Yöntemi */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#234233]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1F241F]">1. Teslimat Yöntemi</h3>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setDeliveryMethod('courier')}
            className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
              form.deliveryMethod === 'courier'
                ? 'border-[#234233] bg-[#EEF3EE] text-[#1F241F]'
                : 'border-[#E6E0D6] bg-white text-[#525852] hover:border-[#C8BFB0]'
            }`}
          >
            <Truck className="h-4 w-4 text-[#234233]" aria-hidden="true" />
            <span className="mt-2 text-xs font-bold">Kurye ile Teslimat</span>
            <span className="mt-0.5 text-[11px] text-[#646A64]">İlçeye göre ücretli</span>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMethod('pickup')}
            className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
              form.deliveryMethod === 'pickup'
                ? 'border-[#234233] bg-[#EEF3EE] text-[#1F241F]'
                : 'border-[#E6E0D6] bg-white text-[#525852] hover:border-[#C8BFB0]'
            }`}
          >
            <Store className="h-4 w-4 text-[#234233]" aria-hidden="true" />
            <span className="mt-2 text-xs font-bold">Mağazadan Teslim</span>
            <span className="mt-0.5 text-[11px] text-[#2E6B47]">Ücretsiz · Teşvikiye</span>
          </button>
        </div>

        {form.deliveryMethod === 'courier' ? (
          <div>
            <label
              htmlFor="district-select"
              className="mb-1.5 block text-xs font-semibold text-[#3C423C]"
            >
              Teslimat İlçesi <span className="text-[#B4443C]">*</span>
            </label>
            <select
              id="district-select"
              value={form.districtId}
              onChange={(e) => onChange('districtId', e.target.value)}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1F241F] outline-none transition-colors focus:border-[#234233] ${
                errors.districtId ? 'border-[#C2453D]' : 'border-[#DDD6CA]'
              }`}
            >
              <option value="">İlçe seçiniz...</option>
              <optgroup label="Avrupa Yakası">
                {europeDistricts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name} — {formatCurrency(district.courierFee)}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Anadolu Yakası">
                {anatoliaDistricts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name} — {formatCurrency(district.courierFee)}
                  </option>
                ))}
              </optgroup>
            </select>
            {errors.districtId && (
              <p className="mt-1 text-xs font-medium text-[#B4443C]">{errors.districtId}</p>
            )}
          </div>
        ) : (
          <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCE6DC] bg-[#F4F8F4] p-3.5 text-xs text-[#2D4638]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#234233]" aria-hidden="true" />
            <div>
              <p className="font-semibold">Mağaza Teslim Adresi</p>
              <p className="mt-0.5 text-[#455B4E]">{settings.pickupAddress}</p>
              <p className="mt-0.5 text-[11px] text-[#5B7063]">{settings.workingHours}</p>
            </div>
          </div>
        )}
      </section>

      {/* 2. Teslimat Günü ve Saat Aralığı */}
      <section className="space-y-3 border-t border-[#ECE6DC] pt-5">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#234233]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1F241F]">2. Teslimat Günü & Saati</h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {DAY_OPTIONS.map((option) => {
            const isSelected = form.deliveryDay === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChange('deliveryDay', option.id)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-[#234233] bg-[#234233] text-white'
                    : 'border-[#E2DBD0] bg-white text-[#414741] hover:border-[#234233]/40'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {form.deliveryDay === 'custom' && (
          <div>
            <label
              htmlFor="custom-date"
              className="mb-1.5 block text-xs font-semibold text-[#3C423C]"
            >
              Teslimat Tarihi <span className="text-[#B4443C]">*</span>
            </label>
            <input
              id="custom-date"
              type="date"
              min={todayIso}
              value={form.customDate}
              onChange={(e) => onChange('customDate', e.target.value)}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1F241F] outline-none focus:border-[#234233] ${
                errors.customDate ? 'border-[#C2453D]' : 'border-[#DDD6CA]'
              }`}
            />
            {errors.customDate && (
              <p className="mt-1 text-xs font-medium text-[#B4443C]">{errors.customDate}</p>
            )}
          </div>
        )}

        <div>
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#3C423C]">
            <Clock className="h-3.5 w-3.5 text-[#5E645E]" aria-hidden="true" />
            Saat Aralığı <span className="text-[#B4443C]">*</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => {
              const isSelected = form.timeSlotId === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => onChange('timeSlotId', slot.id)}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-left transition-all ${
                    isSelected
                      ? 'border-[#234233] bg-[#EEF3EE] text-[#234233]'
                      : 'border-[#E6E0D6] bg-white text-[#4A504A] hover:border-[#C8BFB0]'
                  }`}
                >
                  <span className="tabular-nums block text-xs font-bold">{slot.label}</span>
                  {slot.sublabel && (
                    <span className="block text-[11px] opacity-80">{slot.sublabel}</span>
                  )}
                </button>
              );
            })}
          </div>
          {errors.timeSlotId && (
            <p className="mt-1 text-xs font-medium text-[#B4443C]">{errors.timeSlotId}</p>
          )}
        </div>
      </section>

      {/* 3. Alıcı Bilgileri */}
      <section className="space-y-3 border-t border-[#ECE6DC] pt-5">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-[#234233]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-[#1F241F]">
            {form.deliveryMethod === 'pickup'
              ? '3. Teslim Alacak Kişi Bilgileri'
              : '3. Alıcı Bilgileri'}
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="recipient-name"
              className="mb-1 block text-xs font-semibold text-[#3C423C]"
            >
              Ad Soyad <span className="text-[#B4443C]">*</span>
            </label>
            <input
              id="recipient-name"
              type="text"
              placeholder="Örn. Zeynep Kaya"
              value={form.recipientName}
              onChange={(e) => onChange('recipientName', e.target.value)}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#9CA19C] outline-none focus:border-[#234233] ${
                errors.recipientName ? 'border-[#C2453D]' : 'border-[#DDD6CA]'
              }`}
            />
            {errors.recipientName && (
              <p className="mt-1 text-xs font-medium text-[#B4443C]">
                {errors.recipientName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="recipient-phone"
              className="mb-1 block text-xs font-semibold text-[#3C423C]"
            >
              Telefon Numarası <span className="text-[#B4443C]">*</span>
            </label>
            <input
              id="recipient-phone"
              type="tel"
              placeholder="05XX XXX XX XX"
              value={form.recipientPhone}
              onChange={(e) => onChange('recipientPhone', e.target.value)}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#9CA19C] outline-none focus:border-[#234233] ${
                errors.recipientPhone ? 'border-[#C2453D]' : 'border-[#DDD6CA]'
              }`}
            />
            {errors.recipientPhone && (
              <p className="mt-1 text-xs font-medium text-[#B4443C]">
                {errors.recipientPhone}
              </p>
            )}
          </div>
        </div>

        {form.deliveryMethod === 'courier' && (
          <div>
            <label
              htmlFor="delivery-address"
              className="mb-1 block text-xs font-semibold text-[#3C423C]"
            >
              Açık Teslimat Adresi <span className="text-[#B4443C]">*</span>
            </label>
            <textarea
              id="delivery-address"
              rows={3}
              placeholder="Mahalle, cadde/sokak, bina no, kat, daire ve varsa adres tarifi..."
              value={form.address}
              onChange={(e) => onChange('address', e.target.value)}
              className={`w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#9CA19C] outline-none focus:border-[#234233] ${
                errors.address ? 'border-[#C2453D]' : 'border-[#DDD6CA]'
              }`}
            />
            {errors.address && (
              <p className="mt-1 text-xs font-medium text-[#B4443C]">{errors.address}</p>
            )}
          </div>
        )}
      </section>

      {/* 4. Hediye Kart Notu */}
      <section className="space-y-2.5 border-t border-[#ECE6DC] pt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="h-4 w-4 text-[#234233]" aria-hidden="true" />
            <label htmlFor="card-note" className="text-sm font-bold text-[#1F241F]">
              4. Hediye Kart Notu
            </label>
          </div>
          <span
            className={`tabular-nums text-xs font-medium ${
              noteLength >= maxNoteLength ? 'text-[#B4443C]' : 'text-[#6E746E]'
            }`}
          >
            {noteLength} / {maxNoteLength}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {quickCardNotes.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChange('cardNote', preset.text.slice(0, maxNoteLength))}
              className="cursor-pointer rounded-full border border-[#E2DBD0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#464D46] transition-colors hover:border-[#234233] hover:bg-[#EEF3EE] hover:text-[#234233]"
            >
              + {preset.label}
            </button>
          ))}
        </div>

        <textarea
          id="card-note"
          rows={3}
          maxLength={maxNoteLength}
          placeholder="Çiçeğinizle birlikte zarfta iletilecek notunuzu yazın (isteğe bağlı)..."
          value={form.cardNote}
          onChange={(e) => onChange('cardNote', e.target.value)}
          className="w-full resize-none rounded-xl border border-[#DDD6CA] bg-white px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#9CA19C] outline-none focus:border-[#234233]"
        />
      </section>
    </div>
  );
}
