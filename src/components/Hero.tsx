import { ArrowDownRight, Clock, ShieldCheck, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-12">
      <div className="relative overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#F3EFE8] shadow-xs">
        <div className="grid items-center lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#234233]/15 bg-white/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#234233]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Teraryum, Bonsai & Işıklı Bitki Tasarımları
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-[#1F241F] sm:text-5xl lg:text-[3.4rem]">
              Yaşam alanlarınıza{' '}
              <span className="italic text-[#234233]">yaşayan tasarım</span> katın.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#555B55] sm:text-base">
              Kapalı ekosistem cam teraryumlar, Carmona ve Ginseng bonsai ağaçları, USB-C ışıklı
              Loş Mahal lambaları, Peri Mahal setleri ve topraksız Vanda orkideler İstanbul içi
              aynı gün özenle teslim edilir.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#koleksiyon"
                className="inline-flex items-center gap-2 rounded-full bg-[#234233] px-6 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all hover:bg-[#193125]"
              >
                Koleksiyonu Keşfet
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#nasil-calisir"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4CCC0] bg-white/80 px-5 py-3 text-sm font-semibold text-[#2E342E] transition-colors hover:border-[#234233]/40 hover:bg-white"
              >
                Teslimat Bilgileri
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#E4DDD2] pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#234233]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#1F241F]">Aynı Gün Teslim</p>
                  <p className="text-xs text-[#656B65]">Saat dilimi seçimiyle</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#234233]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#1F241F]">Tazelik Garantisi</p>
                  <p className="text-xs text-[#656B65]">Su kapsüllü koruma</p>
                </div>
              </div>
              <div className="col-span-2 flex items-start gap-2.5 sm:col-span-1">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#234233]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#1F241F]">Özel Kart Notu</p>
                  <p className="text-xs text-[#656B65]">Zarf içinde el yazısı</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-64 sm:h-80 lg:col-span-5 lg:h-full lg:min-h-[430px]">
            <img
              src="/products/cicek-mahal-teraryum-lamba/photo-1.jpg"
              alt="Çiçek Mahal ışıklı teraryum masa lambası"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F241F]/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#F3EFE8]/30 lg:via-transparent" />
            <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/30 bg-white/90 px-4 py-3 backdrop-blur-md sm:left-auto sm:max-w-xs">
              <p className="text-[11px] font-semibold tracking-wider text-[#234233] uppercase">
                Atölyeden Direkt Teslim
              </p>
              <p className="mt-0.5 text-xs text-[#3C423C]">
                Siparişiniz hazırlandığında WhatsApp üzerinden fotoğraf onayı paylaşıyoruz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
