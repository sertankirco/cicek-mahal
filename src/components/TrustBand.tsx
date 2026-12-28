import { Gift, Leaf, Truck } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: 'Sabah Mezattan Taze Seçim',
    description:
      'Tüm buketlerimiz sipariş üzerine günlük kesim çiçeklerle hazırlanır; su kapsüllü koruma ile tazeliğini korur.',
  },
  {
    icon: Truck,
    title: 'İlçe Bazlı Özenli Kurye',
    description:
      'İstanbul içi seçtiğiniz saat aralığında araçlı özel kuryemizle veya Teşvikiye atölyemizden elden teslim.',
  },
  {
    icon: Gift,
    title: 'Kişiye Özel Kart & Fotoğraf Onayı',
    description:
      'Hediye kart notunuz dokulu zarfta bukete eklenir; kuryeye çıkmadan önce hazırlanan buketin fotoğrafı paylaşılır.',
  },
];

export function TrustBand() {
  return (
    <section id="nasil-calisir" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#E8E2D9] bg-white p-6 sm:p-10">
        <div className="mb-7 max-w-xl">
          <span className="text-xs font-semibold tracking-[0.14em] text-[#234233] uppercase">
            Çiçek Mahal Güvencesi
          </span>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[#1F241F]">
            Özenle hazırlanır, tam vaktinde ulaşır.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl bg-[#FAF8F5] p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF3EE] text-[#234233]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#1F241F]">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E645E]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
