import { Clock, Flower2, MapPin, Phone, Settings } from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { settings } = useStoreData();

  return (
    <footer
      id="iletisim"
      className="mt-8 border-t border-[#E8E2D9] bg-[#1F2C24] text-[#EAE5DC]"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5]/10 text-[#C8DFCE]">
              <Flower2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl font-semibold text-white">
              {settings.brandName}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#C2C9C3]">
            {settings.tagline}. Kapalı ekosistem teraryumlar, şelaleli bonsai ağaçları ve ışıklı
            butik bitki tasarımları.
          </p>
        </div>

        <div className="space-y-2.5 text-sm text-[#D1D7D2]">
          <p className="text-xs font-semibold tracking-wider text-[#9FB8A7] uppercase">
            Atölye & Mağazadan Teslim
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9FB8A7]" aria-hidden="true" />
            <span>{settings.pickupAddress}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-[#9FB8A7]" aria-hidden="true" />
            <span>{settings.workingHours}</span>
          </p>
        </div>

        <div className="space-y-2.5 text-sm text-[#D1D7D2]">
          <p className="text-xs font-semibold tracking-wider text-[#9FB8A7] uppercase">
            Hızlı İletişim & Yönetim
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-[#9FB8A7]" aria-hidden="true" />
            <span>{settings.displayPhone}</span>
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-[#D7E6DC] transition-colors hover:bg-white/10"
          >
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            Yönetim Panelini Aç
          </button>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#9AA69E]">
        © {new Date().getFullYear()} {settings.brandName}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
