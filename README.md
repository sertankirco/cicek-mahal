# Vera Botanik — Butik Çiçek E-Ticaret Uygulaması

Modern, mobil öncelikli ve Vercel'e tek tıkla deploy edilebilir butik çiçek mağazası vitrini ve sipariş uygulaması.

## Özellikler

- **Butik Vitrin & Kategori Filtreleme:** Taze Buketler, Saksı & Kuru Çiçek, Özel Gün kategorileri.
- **Varyant & Anlık Fiyatlandırma:** Her üründe Standart, Büyük ve VIP boyut seçenekleri.
- **Sepet Çekmecesi (Drawer) & Kalıcı Sepet:** `localStorage` destekli sepet yönetimi (adet artırma/azaltma, silme).
- **Teslimat Yöntemi & İlçe Bazlı Kurye:** Kurye ile Teslimat veya Mağazadan Teslim seçimi; Avrupa/Anadolu yakası ilçe bazlı anlık kurye ücreti ve genel toplam hesabı.
- **Teslimat Günü & Saat Aralığı:** Bugün, Yarın veya tarih seçici + saat dilimi seçimi.
- **Alıcı Bilgileri & Hediye Kart Notu:** Karakter sınırı göstergeli kart notu ve hızlı hazır not şablonları.
- **Sipariş Doğrulama & WhatsApp / Kopyalanabilir Özet:** Zorunlu alan doğrulaması, yapılandırılabilir `https://wa.me/...` sipariş linki ve tek tıkla kopyalanabilir düzenli sipariş özeti.

## Proje Yapısı

```text
src/
├── config/
│   ├── storeConfig.ts      # Mağaza adı, WhatsApp numarası, mağaza adresi, karakter limiti
│   └── delivery.ts         # İlçe kurye ücretleri, saat aralıkları, hazır kart notları
├── data/
│   └── products.ts         # Ürün kataloğu, kategoriler ve boyut/fiyat varyantları
├── context/
│   └── CartContext.tsx     # Sepet state yönetimi ve localStorage senkronizasyonu
├── utils/
│   ├── format.ts           # Para birimi ve Türkçe tarih biçimlendirme yardımcıları
│   └── orderSummary.ts     # Form doğrulama, kurye hesaplama ve WhatsApp özet üretici
├── types/
│   └── store.ts            # Tüm TypeScript veri modelleri
└── components/             # Modüler vitrin, sepet çekmecesi, form ve özet modal bileşenleri
```

## Vitrin Görünümü

Ziyaretçinin gördüğü sahne `src/vitrin/` içindedir: logo girişi, salıncak raflar, gündüz/akşam, ürün penceresi, fanus kurma.

- `Vitrin.tsx` — React ile sahne arasındaki köprü (ürünler, ayarlar, sepet).
- `motor.js` — sahnenin kendisi; kütüphane kullanmaz.
- `katalog.ts` — raftaki arka plansız görseller, bölüm renkleri, açılış ve hediye listeleri. Ad, fiyat, ölçü ve fotoğraflar burada değil, `src/data/products.ts` ve yönetim panelindedir.
- `public/vitrin/` — arka plansız görseller ve logo.

Panelden eklenen ya da ana fotoğrafı değiştirilen ürün, rafta çerçeveli fotoğraf olarak görünür. Yönetim paneli: sayfa sonundaki bağlantı veya `/#admin`.

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm run preview
```

## Vercel Üzerinden Yayınlama

1. Projeyi bir GitHub reposuna gönderin.
2. Vercel hesabınızda **Add New Project** ile GitHub reposunu içe aktarın (Vite otomatik algılanır, `vercel.json` hazırdır).
3. İsteğe bağlı olarak Vercel Environment Variables bölümüne `VITE_WHATSAPP_PHONE` (örnek: `905321234567`) ekleyin.
4. Kartla ödeme (Tosla İşim Sanal POS) için şu değişkenleri ekleyin; değerler Tosla İşim panelinde *İşyeri Bilgileri → API Bilgileri* bölümündedir ve asla koda ya da GitHub'a yazılmaz:
   - `TOSLA_CLIENT_ID`, `TOSLA_API_USER`, `TOSLA_API_PASS`
   - `TOSLA_ORTAM`: gerçek ödeme için `canli`; yazılmazsa Tosla'nın deneme ortamı kullanılır
   - `SITE_URL` (isteğe bağlı): sitenin tam adresi, örn. `https://ornek.com`

   Ödenecek tutar `src/data/products.ts` ve `src/config/delivery.ts` dosyalarından hesaplanır; yönetim panelinde yapılan fiyat değişikliği bu dosyalara da işlenmelidir.
5. **Deploy** butonuna tıklayın.
