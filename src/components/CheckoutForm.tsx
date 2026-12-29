import {
  Calendar,
  Clock,
  MapPin,
  Store,
  Truck,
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
  const { districts, timeSlots, settings } = useStoreData();
  const europeDistricts = districts.filter((d) => d.side === 'Avrupa');
  const anatoliaDistricts = districts.filter((d) => d.side === 'Anadolu');
  const todayIso = getIsoDateOffset(0);

  const setDeliveryMethod = (method: DeliveryMethod) => {
    onChange('deliveryMethod', method);
  };

  return (
    <div className="space-y-6">
      {/* 1. Teslimat Yöntemi */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#1E2B24]" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-[#1E2B24]">1. Teslimat Yöntemi</h3>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setDeliveryMethod('courier')}
            className={`flex cursor-pointer flex-col items-start rounded-sm border p-3.5 text-left transition-all ${
              form.deliveryMethod === 'courier'
                ? 'border-[#1E2B24] bg-[#F1E6DA] text-[#1E2B24]'
                : 'border-[#E1D2BE] bg-[#FFFBF4] text-[#525852] hover:border-[#C8BFB0]'
            }`}
          >
            <Truck className="h-4 w-4 text-[#1E2B24]" aria-hidden="true" />
            <span className="mt-2 text-xs font-semibold">Kurye ile Teslimat</span>
            <span className="mt-0.5 text-[11px] text-[#646A64]">İlçeye göre ücretli</span>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMethod('pickup')}
            className={`flex cursor-pointer flex-col items-start rounded-sm border p-3.5 text-left transition-all ${
              form.deliveryMethod === 'pickup'
                ? 'border-[#1E2B24] bg-[#F1E6DA] text-[#1E2B24]'
                : 'border-[#E1D2BE] bg-[#FFFBF4] text-[#525852] hover:border-[#C8BFB0]'
            }`}
          >
            <Store className="h-4 w-4 text-[#1E2B24]" aria-hidden="true" />
            <span className="mt-2 text-xs font-semibold">Mağazadan Teslim</span>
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
              className={`w-full rounded-sm border bg-[#FFFBF4] px-3.5 py-2.5 text-sm text-[#1E2B24] outline-none transition-colors focus:border-[#1E2B24] ${
                errors.districtId ? 'border-[#C2453D]' : 'border-[#D6C4AC]'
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
          <div className="flex items-start gap-2.5 rounded-sm border border-[#DCE6DC] bg-[#F4F8F4] p-3.5 text-xs text-[#2D4638]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B24]" aria-hidden="true" />
            <div>
              <p className="font-semibold">Mağaza Teslim Adresi</p>
              <p className="mt-0.5 text-[#455B4E]">{settings.pickupAddress}</p>
              <p className="mt-0.5 text-[11px] text-[#5B7063]">{settings.workingHours}</p>
            </div>
          </div>
        )}
      </section>

      {/* 2. Teslimat Günü ve Saat Aralığı */}
      <section className="space-y-3 border-t border-[#E9DCCB] pt-5">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#1E2B24]" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-[#1E2B24]">2. Teslimat Günü & Saati</h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {DAY_OPTIONS.map((option) => {
            const isSelected = form.deliveryDay === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChange('deliveryDay', option.id)}
                className={`cursor-pointer rounded-sm border px-3 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-[#1E2B24] bg-[#1E2B24] text-white'
                    : 'border-[#DCCBB5] bg-[#FFFBF4] text-[#414741] hover:border-[#1E2B24]/40'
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
              className={`w-full rounded-sm border bg-[#FFFBF4] px-3.5 py-2.5 text-sm text-[#1E2B24] outline-none focus:border-[#1E2B24] ${
                errors.customDate ? 'border-[#C2453D]' : 'border-[#D6C4AC]'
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
                  className={`cursor-pointer rounded-sm border px-3 py-2 text-left transition-all ${
                    isSelected
                      ? 'border-[#1E2B24] bg-[#F1E6DA] text-[#1E2B24]'
                      : 'border-[#E1D2BE] bg-[#FFFBF4] text-[#4A504A] hover:border-[#C8BFB0]'
                  }`}
                >
                  <span className="tabular-nums block text-xs font-semibold">{slot.label}</span>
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
    </div>
  );
}
