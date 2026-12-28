import type { CategoryOption, Product } from '../types/store';

export const PRODUCT_CATEGORIES: CategoryOption[] = [
  {
    id: 'tumu',
    label: 'Tümü',
    description: 'Çiçek Mahal koleksiyonundaki 23 özel teraryum, şelaleli bonsai, ışıklı tasarım ve cam vazo bitkisi',
  },
  {
    id: 'teraryumlar',
    label: 'Teraryumlar',
    description: 'Mahal Glow, Jade, Aura, Mahal Zen, The Secret Garden, The Secret Forest ve Antoryum fanuslar',
  },
  {
    id: 'bonsai-agaclar',
    label: 'Bonsai & Minyatür Ağaçlar',
    description: 'Satori ve Harmonie şelale bonsailer, Rodin & Giacometti Ficus, Olea zeytin ve Capri limon ağacı',
  },
  {
    id: 'isikli-peri-mahal',
    label: 'Abajur & Momo Serisi',
    description: 'Bloom & Glow canlı bitkili abajur ile kalp LED ışıklı, solmayan güllü Momo Pearl, Peach ve Blush setleri',
  },
  {
    id: 'cam-vazo-ozel-bitkiler',
    label: 'Cam Vazo & Özel Bitkiler',
    description: 'İstanbul Mor Vanda orkide, La Flamme su kültürü Antoryumlar ve Morello kırmızı meyveli Ardisia',
  },
];

function photoList(slug: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => `/products/${slug}/photo-${i + 1}.jpg`);
}

/**
 * Çiçek Mahal güncel ürün kataloğu (22 ürün).
 * Tüm görseller `public/products/<slug>/` altında optimize edilmiş olarak yer alır.
 */
export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. BONSAİ & MİNYATÜR AĞAÇLAR (6 Ürün)
  // =========================================================================
  {
    id: 'bonsai-buda-selale',
    slug: 'bonsai-buda-selale',
    name: 'Satori — Buddha Figürlü Şelale Bonsai',
    subtitle: '12 Yaş Carmona Taki · Elektrikli Akan Şelale',
    category: 'bonsai-agaclar',
    shortDescription:
      'Akan suyla hayat bulan bir sanat eseri: 12 yaşında Carmona Taki (Buda S-formu) bonsai ve elektrikle çalışan entegre huzur verici şelale.',
    badge: 'Akan Şelaleli',
    image: '/products/bonsai-buda-selale/photo-1.jpg',
    images: photoList('bonsai-buda-selale', 5),
    video: '/products/bonsai-buda-selale/video.mp4',
    imageAlt: 'Bonsai Buda Şelale Carmona Taki elektrikli şelaleli bonsai',
    sameDayAvailable: true,
    features: [
      'Tür: Carmona Macrophylla (Fukien çayı), 12 yaşında, parlak yeşil yapraklı ve minik beyaz çiçekli.',
      'Elektrikle çalışan entegre şelale sistemi ve su seviyesi göstergeli 3 hazneli akıllı tasarım.',
      'Paket içeriği: Özel şelaleli saksı ve çalışır durumda elektrikli şelale pompası.',
      'Ev ve ofislerde Zen bahçesi atmosferi yaratan görsel ve duyusal deneyim.',
    ],
    dimensions: [
      'Toplam Yükseklik (Saksı Dahil): 28 cm',
      'Saksı Boyutu (Diyagonal): 29 cm',
      'Yaş: 12 Yıl · Köken: Asya · İç Mekan',
    ],
    careTips: [
      {
        label: 'Bonsai Sulama',
        text: 'Toprağın üst 1–2 cm’i kurudukça (yazın 3–4, kışın 7–10 günde bir) oda sıcaklığında dinlendirilmiş içme suyu verin.',
      },
      {
        label: 'Şelale & Pompa Bakımı',
        text: 'Pompanın susuz kalmaması için 2–3 günde bir su seviyesini kontrol edin; kireçlenmeyi önlemek için yalnızca içme suyu kullanın.',
      },
      {
        label: 'Işık & Sıcaklık',
        text: 'Direkt öğle güneşinden korunan aydınlık pencere kenarı ve 18°C – 24°C oda sıcaklığı idealdir.',
      },
      {
        label: 'Budama & Besin',
        text: 'İlkbahar–yaz aylarında uzayan sürgünleri 2–3 yaprak kalacak şekilde budayın; Mart–Ekim arası ayda 1 bonsai besini verin.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '12 yaş · Şelale dahil', price: 3450 },
      { code: 'buyuk', label: 'Büyük', detail: 'Bonsai besini & bakım kiti', price: 3950 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe hediye sunumu', price: 4450 },
    ],
  },
  {
    id: 'bonsai-tas-selale',
    slug: 'bonsai-tas-selale',
    name: 'Harmonie — Taş Şelale Bonsai',
    subtitle: 'Carmona Taki · Kaya Formu & Elektrikli Şelale',
    category: 'bonsai-agaclar',
    shortDescription:
      'S-formlu kaya tasarımıyla bütünleşen Carmona Taki bonsai ve nazikçe akan elektrikli entegre şelalesiyle dingin bir Zen köşesi.',
    badge: 'Akan Şelaleli',
    image: '/products/bonsai-tas-selale/photo-1.jpg',
    images: photoList('bonsai-tas-selale', 5),
    video: '/products/bonsai-tas-selale/video.mp4',
    imageAlt: 'Bonsai Taş Şelale kaya tasarımlı şelaleli bonsai',
    sameDayAvailable: true,
    features: [
      'Doğal taş/kaya şelale formuyla birleşen parlak yapraklı, minik beyaz çiçekli Carmona bonsai.',
      '3 ayrı hazneli (dış hazne, su haznesi, iç hazne) kolay bakım ve su seviyesi göstergeli sistem.',
      'Elektrikle çalışan sessiz ve rahatlatıcı su akışlı entegre şelale ünitesi dahildir.',
    ],
    dimensions: [
      'Tür: Carmona Macrophylla (Fukien çayı)',
      'S-formlu Kaya Şelale Tasarımı · İç Mekan',
    ],
    careTips: [
      {
        label: 'Bonsai Sulama',
        text: 'Toprak yüzeyi 1–2 cm kurudukça oda sıcaklığında dinlendirilmiş içme suyuyla sulayın.',
      },
      {
        label: 'Şelale Bakımı',
        text: '2–3 günde bir haznedeki su seviyesini kontrol edip eksildikçe içme suyu ekleyin; 2–3 haftada bir suyu yenileyin.',
      },
      {
        label: 'Işık & Sıcaklık',
        text: 'Aydınlık, doğrudan yakıcı güneş almayan bir pencere kenarında 18°C – 24°C sıcaklıkta tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'Kaya formu · Şelale dahil', price: 3450 },
      { code: 'buyuk', label: 'Büyük', detail: 'Bonsai besini & bakım kiti', price: 3950 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe hediye sunumu', price: 4450 },
    ],
  },

  // =========================================================================
  // 2. TERARYUMLAR (7 Ürün)
  // =========================================================================
  {
    id: 'cicek-mahal-teraryum-lamba',
    slug: 'cicek-mahal-teraryum-lamba',
    name: 'Mahal Glow — Canlı Teraryum Abajur',
    subtitle: '36 cm Cam Küre · 51 cm Hasır Abajurlu Ekosistem',
    category: 'teraryumlar',
    shortDescription:
      'Yemyeşil minyatür bir dünyayı hasır abajurlu masa lambasının sıcak ışığıyla birleştiren, 6–12 ay sulama gerektirmeyen imza kapalı teraryum.',
    badge: 'İmza Tasarım',
    image: '/products/cicek-mahal-teraryum-lamba/photo-1.jpg',
    images: photoList('cicek-mahal-teraryum-lamba', 4),
    video: '/products/cicek-mahal-teraryum-lamba/video.mp4',
    imageAlt: 'Çiçek Mahal Teraryum Lamba hasır abajurlu ışıklı cam teraryum',
    sameDayAvailable: true,
    features: [
      'Bir lamba, bir teraryum ve doğadan bir parça hepsi bir arada; gündüz ekosistem, akşam sıcak ambiyans.',
      'Tamamen kapalı cam küre döngüsü sayesinde 6–12 ay boyunca neredeyse hiç sulama gerektirmez.',
      'Hasır abajur şapkası ve ısı yaymayan düşük watt LED ampul uyumu ile güvenli aydınlatma.',
    ],
    dimensions: [
      'Cam Küre Genişliği (Çap): 36 cm',
      'Toplam Yükseklik (Hasır Abajur Dahil): 51 cm',
    ],
    careTips: [
      {
        label: 'Sulama (Neredeyse Hiç)',
        text: 'Kapalı nem döngüsü sayesinde 6–12 ay sulama gerekmez. Çok uzun süre sonra kuruluk fark ederseniz yalnızca 1–2 fıs klorsuz su sıkın.',
      },
      {
        label: 'Güneş Işığı (Kritik)',
        text: 'Kesinlikle direkt güneş ışığına koymayın; cam küre büyüteç etkisi yapabilir. Aydınlık ama dolaylı ışık idealdir.',
      },
      {
        label: 'Buğu & Havalandırma',
        text: 'Hafif buğu sistemin dengede olduğunu gösterir. Aşırı damlacık oluşursa üst başlığı 1–2 saat açıp havalandırın.',
      },
      {
        label: 'Ampul & Sıcaklık',
        text: '18°C – 24°C oda sıcaklığında, ısı yaymayan LED ampul ile akşamları ambiyans amaçlı kullanın.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '36×51 cm · Hasır abajurlu', price: 3850 },
      { code: 'buyuk', label: 'Büyük', detail: 'LED ampul & hediye kartı dahil', price: 4250 },
      { code: 'vip', label: 'VIP', detail: 'VIP kurye & bakım seti', price: 4750 },
    ],
  },
  {
    id: 'cosmo-mahal-jade',
    slug: 'cosmo-mahal-jade',
    name: 'Jade — Zümrüt Yeşili Botanik Abajur',
    subtitle: 'Mini Teraryum · 29 cm · USB-C Kablosuz Dokunmatik LED',
    category: 'teraryumlar',
    shortDescription:
      'Zümrüt yeşili metalik başlığı ve mantar tıpalı cam fanusuyla canlı ekosistemi sıcak LED ışıkla aydınlatan USB-C şarjlı kablosuz mini teraryum.',
    badge: 'Jade · USB-C',
    image: '/products/cosmo-mahal-jade/photo-1.jpg',
    images: photoList('cosmo-mahal-jade', 6),
    imageAlt: 'Cosmo Mahal Jade Zümrüt Yeşili kablosuz şarjlı mini teraryum',
    sameDayAvailable: true,
    features: [
      'Dokunmatik güç düğmeli kablosuz sistem; USB-C kablosuyla telefon şarj eder gibi kolayca şarj edilir.',
      'Mantar tıpa içine entegre LED ünitesi ışığı doğrudan fanus içindeki bitkilere yansıtır.',
      'Canlı Fittonia, minyatür salon bitkileri, top yosunu ve doğal kuvars taşlarıyla kapalı nem döngüsü.',
      'Zarif Metalik Zümrüt Yeşili (Jade) başlık tasarımı.',
    ],
    dimensions: [
      'Toplam Yükseklik (Boy): 29 cm',
      'Cam Fanus Çapı: 12 cm · Üst Şapka Genişliği: 15 – 17 cm',
    ],
    careTips: [
      {
        label: 'Kapalı Nem Döngüsü',
        text: 'Kendi kendini besleyen kapalı sistemdir; doğru dolaylı ışıkta sulama gerektirmeden 1 yıl ve üzeri canlılığını korur.',
      },
      {
        label: 'Işık & Sıcaklık',
        text: 'Doğrudan güneş almayan aydınlık bir köşede, 18°C – 24°C oda sıcaklığında muhafaza edin.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'Jade Yeşil · USB-C', price: 2150 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & kart zarfı', price: 2390 },
      { code: 'vip', label: 'VIP', detail: 'Özel kutu & bakım spreyi', price: 2690 },
    ],
  },
  {
    id: 'cosmo-mahal-aura',
    slug: 'cosmo-mahal-aura',
    name: 'Aura — Gold Botanik Abajur',
    subtitle: 'Mini Teraryum · 29 cm · USB-C Kablosuz Dokunmatik LED',
    category: 'teraryumlar',
    shortDescription:
      'Altın (Gold) metalik abajur başlığı ve cam küre içindeki canlı minyatür ekosistemiyle sıcak bir atmosfer yaratan USB-C kablosuz teraryum lamba.',
    badge: 'Aura · Gold',
    image: '/products/cosmo-mahal-aura/photo-1.jpg',
    images: photoList('cosmo-mahal-aura', 8),
    imageAlt: 'Cosmo Mahal Aura Gold kablosuz şarjlı mini teraryum',
    sameDayAvailable: true,
    features: [
      'Dokunmatik güç düğmeli kablosuz sistem; USB-C kablosuyla kolayca şarj edilir.',
      'Mantar tıpa içine entegre LED ünitesi ışığı doğrudan fanus içindeki bitkilere yansıtır.',
      'Canlı Fittonia, minyatür salon bitkileri, top yosunu ve doğal kuvars taşlarıyla kapalı nem döngüsü.',
      'Göz alıcı Metalik Altın (Gold / Aura) başlık tasarımı.',
    ],
    dimensions: [
      'Toplam Yükseklik (Boy): 29 cm',
      'Cam Fanus Çapı: 12 cm · Üst Şapka Genişliği: 15 – 17 cm',
    ],
    careTips: [
      {
        label: 'Kapalı Nem Döngüsü',
        text: 'Kendi kendini besleyen kapalı sistemdir; doğru dolaylı ışıkta sulama gerektirmeden 1 yıl ve üzeri canlılığını korur.',
      },
      {
        label: 'Işık & Sıcaklık',
        text: 'Doğrudan güneş almayan aydınlık bir köşede, 18°C – 24°C oda sıcaklığında muhafaza edin.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'Aura Gold · USB-C', price: 2150 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & kart zarfı', price: 2390 },
      { code: 'vip', label: 'VIP', detail: 'Özel kutu & bakım spreyi', price: 2690 },
    ],
  },
  {
    id: 'avatar-terrarium',
    slug: 'avatar-terrarium',
    name: 'Mahal Zen — Asılı Kokedama Teraryum',
    subtitle: 'Havada Süzülen Japon Kokedama · 17×35 cm',
    category: 'teraryumlar',
    shortDescription:
      'Geleneksel Japon kokedama (yosun topu) sanatını modern cam fanusla buluşturan, kalın mantar kapağa ince zincirle asılı ödüllü tasarım.',
    badge: 'Ödüllü Tasarım',
    image: '/products/avatar-terrarium/photo-1.jpg',
    images: photoList('avatar-terrarium', 5),
    video: '/products/avatar-terrarium/video.mp4',
    imageAlt: 'Avatar Terrarium havada asılı kokedama yosun toplu cam teraryum',
    sameDayAvailable: true,
    features: [
      'Havada süzülen yosun küresi: bitki, üstteki kalın mantar kapağa ince bir zincirle asılı kokedama topuna ekilidir.',
      'Merkezde zarif eğrelti otu (fern) veya minyatür salon bitkisi; alt tabanda doğal yosun ve çakıl taşları.',
      'Doğal mantar kapaklı, kapalı mikro-klima yapılı ikonik büyük boy cam fanus.',
    ],
    dimensions: [
      'Cam Fanus Çapı: 17 cm',
      'Toplam Yükseklik: 35 cm (Standart Büyük Boy)',
    ],
    careTips: [
      {
        label: 'Konum & Işık',
        text: 'Aydınlık ancak doğrudan yakıcı güneş ışığı almayan yarı gölge veya dolaylı ışıklı bir alanda tutun.',
      },
      {
        label: 'Yosun Topu Sulama',
        text: 'Yosun topu havada asılı olduğu için kuruduğunu fark ettiğinizde kapağı açıp sprey şişesiyle doğrudan yosun topuna klorsuz su sıkın.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '17×35 cm · Kokedama fanus', price: 2490 },
      { code: 'buyuk', label: 'Büyük', detail: 'Sprey şişesi & hediye paketi', price: 2890 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe sunum & özel kart', price: 3290 },
    ],
  },
  {
    id: 'cam-orman-1-two-case',
    slug: 'cam-orman-1-two-case',
    name: 'The Secret Forest — Ahşap Tabanlı Orman Teraryumu',
    subtitle: '20×15×25 cm · Masif Ahşap Kaide & Kemerli Cam Sera',
    category: 'teraryumlar',
    shortDescription:
      'İçi yalıtımlı masif ahşap kasa ve siyah metal lehimli kemer detaylı cam sera içinde Maranta/Calathea, Fittonia ve canlı top yosunu.',
    badge: 'Kompakt Sera',
    image: '/products/cam-orman-1-two-case/photo-1.jpg',
    images: photoList('cam-orman-1-two-case', 6),
    imageAlt: 'Cam Orman 1 Two Case cam sera teraryum',
    sameDayAvailable: true,
    features: [
      'İçindeki bitkiler: Maranta/Calathea (ana bitki), pembe-kırmızı damarlı Fittonia ve canlı top yosunu.',
      'Sudan etkilenmeyen yalıtımlı masif ahşap kasa ve siyah metal lehimli şeffaf cam paneller.',
      'Hafif hava sirkülasyonu sağlayan açılabilir kapak yapısı aşırı buğulanma ve küfü engeller.',
    ],
    dimensions: [
      'Genişlik (Taban): 20 cm · Derinlik: 14 – 16 cm',
      'Toplam Yükseklik: 24 – 25 cm · Hacim: ~3,5 Litre',
    ],
    careTips: [
      {
        label: 'Sulama',
        text: 'Toprak üstü kurudukça (genellikle 2–3 haftada bir) yalnızca kök diplerine az miktarda oda sıcaklığında içme suyu verin.',
      },
      {
        label: 'Nem & Havalandırma',
        text: 'Sabah hafif buğu normaldir; tüm gün yoğun damlacık oluşursa kapağı birkaç saat aralayıp havalandırın.',
      },
      {
        label: 'Işık & Sıcaklık',
        text: 'Doğrudan öğle güneşinden korunan aydınlık pencere yakını ve 18°C – 24°C oda sıcaklığı idealdir.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '20×15×25 cm · 3,5 L sera', price: 1950 },
      { code: 'buyuk', label: 'Büyük', detail: 'Bakım spreyi & hediye kutusu', price: 2350 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe paket & bakım kiti', price: 2750 },
    ],
  },
  {
    id: 'cam-orman-2-case-one',
    slug: 'cam-orman-2-case-one',
    name: 'The Secret Garden — Cam Ev Teraryum',
    subtitle: '21×21×32 cm · Üçgen Beşik Çatı Ev Formu Sera',
    category: 'teraryumlar',
    shortDescription:
      'Sivri üçgen beşik çatı (ev formu) mimarisine ve 32 cm dikey yüksekliğe sahip kare ahşap tabanlı cam sera içinde Ficus Ginseng ve tropikal orman bitkileri.',
    badge: 'Ev Formu Sera',
    image: '/products/cam-orman-2-case-one/photo-1.jpg',
    images: photoList('cam-orman-2-case-one', 6),
    imageAlt: 'Cam Orman 2 Case One üçgen çatılı cam sera teraryum',
    sameDayAvailable: true,
    features: [
      'Klasik üçgen beşik çatı (gabled roof), tepe tutamak detayı ve su sızdırmaz iç astarlı kare masif ahşap kasa.',
      'Zengin bitki içeriği: Merkezde Ficus Ginseng, Fittonia, Eğrelti Otu, Maranta/Calathea ve canlı top yosunu.',
      'Yüksek nem tutan yarı kapalı sera yapısı sayesinde 2–4 haftada bir çok az sulama gerektirir.',
    ],
    dimensions: [
      'Kare Taban (Genişlik × Derinlik): 21 × 21 cm',
      'Toplam Yükseklik (Çatı Dahil): 32 cm',
    ],
    careTips: [
      {
        label: 'Işık',
        text: 'Bol gün ışığı alan aydınlık bir odada, doğrudan yakıcı güneş ışığından uzak konumlandırın.',
      },
      {
        label: 'Sulama',
        text: 'Toprağın üst yüzeyi kurudukça (ortalama 2–4 haftada bir) bitki köklerine çok az miktarda içme suyu verin.',
      },
      {
        label: 'Nem & Sıcaklık',
        text: 'Yoğun damlacık birikirse kapağı birkaç saat aralayın; 18°C – 24°C sabit oda sıcaklığında tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '21×21×32 cm · Case One', price: 2290 },
      { code: 'buyuk', label: 'Büyük', detail: 'Bakım spreyi & hediye kutusu', price: 2690 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe sunum & bakım kiti', price: 3150 },
    ],
  },
  {
    id: 'kirmizi-mini-antoryum',
    slug: 'kirmizi-mini-antoryum',
    name: 'La Petite Flamme — Kubbe Antoryum',
    subtitle: 'Flamingo Çiçeği · Füme Cam Kubbeli Fanus',
    category: 'teraryumlar',
    shortDescription:
      'Koyu füme cam taban haznesi ve havalandırma delikli şeffaf cam kubbe içinde kalp formlu parlak kırmızı Mini Antoryum ve canlı top yosun.',
    image: '/products/kirmizi-mini-antoryum/photo-1.jpg',
    images: photoList('kirmizi-mini-antoryum', 6),
    imageAlt: 'Kırmızı Mini Antoryum füme cam kubbeli teraryum',
    sameDayAvailable: true,
    features: [
      'İki parçalı cam tasarım: koyu füme alt cam kase ve çıkarılabilir şeffaf cam kubbe (cloche).',
      'Merkezde parlak kırmızı çiçekli Mini Antoryum (Flamingo Çiçeği) ve zeminde canlı top yosun.',
      'Üst kubbedeki havalandırma deliği sayesinde küf oluşumunu önleyen dengeli hava dolaşımı.',
    ],
    dimensions: [
      'Toplam Yükseklik: 25 – 30 cm',
      'Taban / Gövde Çapı: 16 – 19 cm · Alt Hazne: 7 – 8 cm',
    ],
    careTips: [
      {
        label: 'Işık',
        text: 'Bol aydınlık ancak doğrudan yakıcı güneş ışığı almayan bir alana koyun.',
      },
      {
        label: 'Sulama',
        text: '2–3 haftada bir toprak hafif kuruduğunda yarım çay bardağı kadar dinlendirilmiş içme suyu verin.',
      },
      {
        label: 'Nem & Sıcaklık',
        text: 'Yoğun buğuda kubbeyi 1–2 saat kaldırıp havalandırın; 18°C – 25°C oda sıcaklığında tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '25–30 cm cam kubbe', price: 1790 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & kart zarfı', price: 2190 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe sunum & bakım spreyi', price: 2590 },
    ],
  },
  {
    id: 'pembe-mini-antoryum',
    slug: 'pembe-mini-antoryum',
    name: 'Flora — Pembe Antoryum Cam Fanus',
    subtitle: 'Canlı Top Yosunlu · Füme Cam Kubbe',
    category: 'teraryumlar',
    shortDescription:
      'Açık pembe ve yeşil geçişli çiçekleriyle Mini Antoryum ve canlı yastık yosunun füme cam tabanlı havalandırmalı fanustaki zarif buluşması.',
    image: '/products/pembe-mini-antoryum/photo-1.jpg',
    images: photoList('pembe-mini-antoryum', 5),
    imageAlt: 'Pembe Mini Antoryum canlı top yosunlu cam teraryum',
    sameDayAvailable: true,
    features: [
      'Havalandırma delikli şeffaf cam kubbe ile dengeli nem ve küf önleyici hava sirkülasyonu.',
      'Toprağı ve drenaj katmanını estetik şekilde gizleyen yuvarlak koyu füme cam alt hazne.',
      'Açık pembe-yeşil geçişli Mini Antoryum ve nemi hapseden canlı top yosun zemini.',
    ],
    dimensions: [
      'Toplam Yükseklik: 25 – 30 cm',
      'Gövde / Taban Çapı: 16 – 19 cm · Alt Hazne: 7 – 8 cm',
    ],
    careTips: [
      {
        label: 'Işık',
        text: 'Bol aydınlık, doğrudan yakıcı güneş almayan bir ortamda konumlandırın.',
      },
      {
        label: 'Sulama',
        text: '2–3 haftada bir toprak hafif kuruduğunda üst kubbeyi kaldırıp kök diplerine az miktarda su verin.',
      },
      {
        label: 'Nem & Sıcaklık',
        text: 'Yoğun buğuda 1–2 saat havalandırın; 18°C – 25°C oda sıcaklığında muhafaza edin.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '25–30 cm cam kubbe', price: 1790 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & kart zarfı', price: 2190 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe sunum & bakım spreyi', price: 2590 },
    ],
  },

  // =========================================================================
  // 3. IŞIKLI TASARIM & PERİ MAHAL (5 Ürün)
  // =========================================================================
  {
    id: 'los-mahal-masa-lambasi',
    slug: 'los-mahal-masa-lambasi',
    name: 'Bloom & Glow — Canlı Bitkili Dekoratif Abajur',
    subtitle: 'Pilea Depressa · 3 Işık Modlu & USB-C Şarjlı',
    category: 'isikli-peri-mahal',
    shortDescription:
      'Küçük ayaklı yuvarlak seramik saksıdan sarkan canlı Pilea depressa bitkisini 3 farklı ışık ayarlı, USB-C şarjlı abajurla buluşturan masa lambası.',
    badge: '3 Işık Modu',
    image: '/products/los-mahal-masa-lambasi/photo-1.jpg',
    images: photoList('los-mahal-masa-lambasi', 8),
    imageAlt: 'Loş Mahal abajurlu bitkili masa lambası',
    sameDayAvailable: true,
    features: [
      'Sıcak beyaz, soğuk beyaz ve nötr beyaz olmak üzere 3 farklı aydınlatma ayarı.',
      'USB-C üzerinden şarj edilebilir kablosuz kullanım (USB – USB-C kablosu kutuya dahildir).',
      'Yuvarlak ayaklı seramik saksıda canlı Pilea depressa bitkisi ile kullanıma hazır teslim.',
    ],
    dimensions: ['Yükseklik: 26,5 cm', 'Çap: 11 cm'],
    careTips: [
      {
        label: 'Sulama',
        text: 'Pilea depressa sürekli hafif nemli toprağı sever; üst tabakanın tamamen kurumasına izin vermeyin.',
      },
      {
        label: 'Işık',
        text: 'Doğrudan güçlü güneşten koruyun; kuzey veya doğu cepheli pencere yakını dolaylı ışık idealdir.',
      },
      {
        label: 'Sıcaklık & Nem',
        text: '18°C – 24°C oda sıcaklığında tutun; ara sıra yapraklarına su püskürtün ve cereyandan koruyun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '26,5 cm · USB-C dahil', price: 2290 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & bitki besini', price: 2690 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe hediye paketi & zarf', price: 3150 },
    ],
  },
  {
    id: 'peri-mahal-1',
    slug: 'peri-mahal-1',
    name: 'Momo Pearl — Işıklı Beyaz Gül & Peperomia',
    subtitle: 'Beyaz Saksı Peperomia & Kalp LED Beyaz Gül',
    category: 'isikli-peri-mahal',
    shortDescription:
      'Masif ahşap ikili standda; solda beyaz saksıda canlı Peperomia bitkisi, sağda sıcak gün ışığı kalp LED aydınlatmalı cam fanusta solmayan beyaz gül.',
    badge: 'Pilli · Kablosuz',
    image: '/products/peri-mahal/photo-1.jpg',
    images: photoList('peri-mahal', 5),
    imageAlt: 'Peri Mahal 1 sevgililer çiçeği ahşap standlı ışıklı gül ve canlı bitki',
    sameDayAvailable: true,
    features: [
      'Sol bölme: Mat beyaz silindirik saksıda canlı Peperomia rotundifolia (kedi ve köpekler için güvenli).',
      'Sağ bölme: Şeffaf cam kubbe içinde doğal yosun zeminli solmayan beyaz gül ve sıcak kalp LED ışık.',
      'Doğal masif ahşap oval stand ve gizli pil haznesi sayesinde priz/kablo gerektirmeden kullanım.',
    ],
    dimensions: [
      'Toplam Yükseklik: 20 – 22 cm',
      'Ahşap Taban: 22 – 24 cm × 11 – 12 cm · Saksı Çapı: 9 – 10,5 cm',
    ],
    careTips: [
      {
        label: 'Canlı Bitki (Peperomia)',
        text: 'Bol dolaylı ışıkta tutun; toprak üstü kurudukça (yazın haftada 1, kışın 10–14 günde bir) saksıyı standdan çıkarıp sulayın.',
      },
      {
        label: 'Solmayan Beyaz Gül',
        text: 'Kesinlikle sulanmaz; sararmaması için doğrudan güneş ışığından uzak tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'İkili set · Piller dahil', price: 1650 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & özel kart', price: 1990 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe kutu & yedek pil', price: 2390 },
    ],
  },
  {
    id: 'peri-mahal-2',
    slug: 'peri-mahal-2',
    name: 'Momo Pearl II — Işıklı Beyaz Gül & Kurdele Çiçeği',
    subtitle: 'Beyaz Saksı Kurdele Çiçeği & Kalp LED Beyaz Gül',
    category: 'isikli-peri-mahal',
    shortDescription:
      'Doğal ahşap stand üzerinde beyaz saksıda hava temizleyen Alacalı Kurdele Çiçeği ile sıcak kalp LED ışıklı cam fanusta solmayan beyaz gül seti.',
    image: '/products/peri-mahal/photo-2.jpg',
    images: [
      '/products/peri-mahal/photo-2.jpg',
      '/products/peri-mahal/photo-1.jpg',
      '/products/peri-mahal/photo-3.jpg',
      '/products/peri-mahal/photo-4.jpg',
      '/products/peri-mahal/photo-5.jpg',
    ],
    imageAlt: 'Peri Mahal 2 beyaz saksı kurdele çiçeği ve kalp LED beyaz gül',
    sameDayAvailable: true,
    features: [
      'Sol bölme: Mat beyaz silindirik saksıda canlı Alacalı Kurdele Çiçeği (Chlorophytum) / Dracaena.',
      'Sağ bölme: Şeffaf cam kubbe içinde yosun zeminli solmayan beyaz gül ve kablosuz kalp LED ışık.',
      'Köşeleri yuvarlatılmış, kaydırmaz ayaklı doğal çam/masif ahşap masaüstü stand.',
    ],
    dimensions: [
      'Toplam Yükseklik: 20 – 23 cm',
      'Ahşap Taban: 22 – 24 cm × 11 – 12 cm · Saksı Çapı: 9 – 10,5 cm',
    ],
    careTips: [
      {
        label: 'Canlı Bitki (Kurdele Çiçeği)',
        text: 'Dolaylı ışık ve yarı gölgeye uyumludur. Toprağın üst 2–3 cm’i kurudukça saksıyı standdan çıkararak sulayın.',
      },
      {
        label: 'Solmayan Beyaz Gül',
        text: 'Su ve bakım gerektirmez; doğrudan güneş ışığından koruyun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'İkili set · Piller dahil', price: 1650 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & özel kart', price: 1990 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe kutu & yedek pil', price: 2390 },
    ],
  },
  {
    id: 'peri-mahal-3',
    slug: 'peri-mahal-3',
    name: 'Momo Peach — Pembe LED Gül & Bordo Peperomia',
    subtitle: 'Bordo Saksı Peperomia & Pembe Kalp LED Beyaz Gül',
    category: 'isikli-peri-mahal',
    shortDescription:
      'Oval ahşap standda yarı mat bordo saksılı canlı Peperomia orba ile pembe kalp LED + mini tepe ışıklı cam fanusta solmayan beyaz gül.',
    image: '/products/peri-mahal/photo-3.jpg',
    images: [
      '/products/peri-mahal/photo-3.jpg',
      '/products/peri-mahal/photo-4.jpg',
      '/products/peri-mahal/photo-1.jpg',
      '/products/peri-mahal/photo-2.jpg',
      '/products/peri-mahal/photo-5.jpg',
    ],
    imageAlt: 'Peri Mahal 3 bordo saksılı Peperomia ve pembe LED beyaz gül',
    sameDayAvailable: true,
    features: [
      'Sol bölme: Yarı mat bordo/kırmızı saksıda canlı Peperomia orba (kedi/köpek dostu, toksik değil).',
      'Sağ bölme: Pembe ışık veren kalp LED + mini tepe ışıklı cam kubbe içinde solmayan beyaz gül.',
      'Alt kısımdaki gizli pil yuvası sayesinde tamamen kablosuz romantik gece/masa lambası.',
    ],
    dimensions: [
      'Toplam Yükseklik: 20 – 22 cm',
      'Ahşap Taban: 22 – 24 cm × 11 – 12 cm · Saksı Çapı: 9 – 10,5 cm',
    ],
    careTips: [
      {
        label: 'Canlı Bitki (Peperomia orba)',
        text: 'Yarı sukulent yapıdadır; toprağın üst 2–3 cm’i tamamen kurudukça (yazın haftada 1) standdan çıkarıp sulayın.',
      },
      {
        label: 'Solmayan Beyaz Gül',
        text: 'Sulanmaz; direkt güneş ışığından uzak tutulmalıdır.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'Bordo saksı · Pembe LED', price: 1690 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & özel kart', price: 2050 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe kutu & yedek pil', price: 2450 },
    ],
  },
  {
    id: 'peri-mahal-4',
    slug: 'peri-mahal-4',
    name: 'Momo Blush — Kalp LED Pembe Gül & Kurdele Çiçeği',
    subtitle: 'Bordo Saksı Kurdele Çiçeği & Kalp LED Pembe Gül',
    category: 'isikli-peri-mahal',
    shortDescription:
      'Masif ahşap standda bordo saksılı Alacalı Kurdele Çiçeği ile kırmızı/pembe kalp LED ışıklı cam kubbe içinde solmayan pudra pembe gül.',
    badge: 'Romantik Hediye',
    image: '/products/peri-mahal/photo-4.jpg',
    images: [
      '/products/peri-mahal/photo-4.jpg',
      '/products/peri-mahal/photo-5.jpg',
      '/products/peri-mahal/photo-1.jpg',
      '/products/peri-mahal/photo-2.jpg',
      '/products/peri-mahal/photo-3.jpg',
    ],
    imageAlt: 'Peri Mahal 4 bordo saksılı kurdele çiçeği ve pembe solmayan gül',
    sameDayAvailable: true,
    features: [
      'Sol bölme: Yarı mat bordo/kırmızı saksıda hava temizleyen, evcil hayvan dostu Alacalı Kurdele Çiçeği.',
      'Sağ bölme: Doğal yosun zeminli solmayan pudra/pembe gül, pembe kalp LED ve mini tepe ışığı.',
      'Kaydırmaz ayaklı masif ahşap stand ve priz gerektirmeyen kablosuz pil haznesi.',
    ],
    dimensions: [
      'Toplam Yükseklik: 20 – 22 cm',
      'Ahşap Taban: 22 – 24 cm × 11 – 12 cm · Saksı Çapı: 9 – 10,5 cm',
    ],
    careTips: [
      {
        label: 'Canlı Bitki (Kurdele Çiçeği)',
        text: 'Bol dolaylı ışıkta çizgileri canlı kalır. Toprak üstü 2–3 cm kurudukça standdan çıkarıp sulayın.',
      },
      {
        label: 'Solmayan Pembe Gül',
        text: 'Kesinlikle sulanmaz; renginin solmaması için direkt güneşten koruyun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: 'Bordo saksı · Pembe gül', price: 1690 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & özel kart', price: 2050 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe kutu & yedek pil', price: 2450 },
    ],
  },

  // =========================================================================
  // 1 (DEVAM). BONSAİ & MİNYATÜR AĞAÇLAR (Ginseng, Zeytin, Limon)
  // =========================================================================
  {
    id: 'ginseng-bonsai-yesil',
    slug: 'ginseng-bonsai-yesil',
    name: 'Giacometti — Ginseng Ficus Bonsai',
    subtitle: 'Altın Pirinç Simli Koyu Yeşil Kare Seramik Saksı',
    category: 'bonsai-agaclar',
    shortDescription:
      'Altın/pirinç simli koyu yeşil kare seramik saksı ve kil bilyeleri (leca) içinde sunulan, bolluk ve sabır sembolü canlı Ficus Microcarpa Ginseng.',
    badge: 'Feng Shui',
    image: '/products/ginseng-bonsai-yesil/photo-1.jpg',
    images: photoList('ginseng-bonsai-yesil', 5),
    imageAlt: 'Altın pirinç simli koyu yeşil kare saksıda Ficus Ginseng Bonsai',
    sameDayAvailable: true,
    features: [
      'Altın/pirinç simli koyu yeşil kare seramik saksı ve nem dengeleyici kil bilyeleri (leca).',
      'Kalın, kıvrımlı Ginseng kök gövdesi ve her dem yeşil parlak yaprak tacı.',
      'Yeni iş tebriği, ev hediyesi ve yeni başlangıçlar için köklü ve anlamlı hediye.',
    ],
    dimensions: [
      'Toplam Yükseklik (Saksı + Bitki): 25 – 30 cm',
      'Kare Saksı: 10 × 10 cm (Yükseklik 9 – 10 cm)',
      'Bitki Gövde + Taç Yüksekliği: 16 – 20 cm',
    ],
    story:
      'Adını Çin’de binlerce yıldır şifa ve yaşam enerjisi kaynağı kabul edilen Ginseng (Renshen – İnsan Kökü) kökünden alır. Feng Shui öğretisine göre bulunduğu ortama huzur, denge, bereket ve pozitif enerji çeker.',
    careTips: [
      {
        label: 'Sulama',
        text: 'Kil bilyelerini aralayıp kontrol edin; üst 2–3 cm kurudukça (yazın haftada 1–2, kışın 7–10 günde bir) dinlendirilmiş su verin.',
      },
      {
        label: 'Işık & Yer Sabitliği',
        text: 'Bol dolaylı gün ışığı alan aydınlık bir noktaya koyun; yerini sık değiştirmeyin.',
      },
      {
        label: 'Nem & Sıcaklık',
        text: '18°C – 25°C oda sıcaklığında tutun; kuru havalarda yapraklarına haftada 1–2 kez su püskürtün.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '25–30 cm · Yeşil kare saksı', price: 1690 },
      { code: 'buyuk', label: 'Büyük', detail: 'Sıvı bonsai besini dahil', price: 2090 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe kutu & bakım seti', price: 2590 },
    ],
  },
  {
    id: 'ginseng-bonsai-antrasit',
    slug: 'ginseng-bonsai-antrasit',
    name: 'Rodin — Heykelsi Ginseng Bonsai',
    subtitle: 'Altın Bronz Eskitme Siyah-Antrasit Kare Saksı · Kemerli Gövde',
    category: 'bonsai-agaclar',
    shortDescription:
      'Yatay ve kemerli heykelsi kök kıvrımıyla "rüzgara direnen kadim ağaç" formunu taşıyan, altın/bronz eskitme antrasit kare saksılı Ficus Ginseng Bonsai.',
    badge: 'Kemerli Gövde',
    image: '/products/ginseng-bonsai-antrasit/photo-1.jpg',
    images: photoList('ginseng-bonsai-antrasit', 5),
    imageAlt: 'Altın bronz eskitme antrasit saksıda kemerli Ficus Ginseng Bonsai',
    sameDayAvailable: true,
    features: [
      'Yatay ve kemerli kıvrımlı heykelsi gövde: her bir ağacın kök kıvrımı parmak izi gibi benzersizdir.',
      'Siyah-antrasit zemin üzerine altın/bronz eskitme geçişli kare seramik saksı.',
      'Üst yüzeydeki kahverengi kil bilyeleri (leca) nemi dengeler ve sineklenmeyi önler.',
    ],
    dimensions: [
      'Toplam Yükseklik (Saksı + Bitki): 22 – 26 cm',
      'Kare Saksı: 10 × 10 cm (Yükseklik 9 – 10 cm)',
    ],
    story:
      'Bonsai sanatında kemerli gövdeli ağaçlar fırtınalara göğüs gererek ayakta kalan kadim ağaçları temsil eder; esnekliği, zorluklar karşısında kırılmamayı ve kalıcı başarıyı simgeler.',
    careTips: [
      {
        label: 'Işık',
        text: 'Bol dolaylı gün ışığı alan aydınlık bir noktaya koyun; yerini sık sık değiştirmeyin.',
      },
      {
        label: 'Sulama',
        text: 'Toprağın üst 2–3 cm’lik kısmı kurudukça (yazın haftada 1–2, kışın 7–10 günde bir) dinlendirilmiş su verin.',
      },
      {
        label: 'Sıcaklık & Nem',
        text: '18°C – 25°C oda sıcaklığında tutun; kuru ortamlarda haftada 1–2 kez yapraklarına su püskürtün.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '22–26 cm · Antrasit saksı', price: 1790 },
      { code: 'buyuk', label: 'Büyük', detail: 'Sıvı bonsai besini dahil', price: 2190 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe kutu & bakım seti', price: 2690 },
    ],
  },
  {
    id: 'minyatur-zeytin-agaci',
    slug: 'minyatur-zeytin-agaci',
    name: 'Olea — Dekoratif Saksıda Zeytin Ağacı',
    subtitle: 'Olea europaea · Benekli Silindir Saksı',
    category: 'bonsai-agaclar',
    shortDescription:
      'Siyah-beyaz benekli silindir saksıda, barışın, bilgeliğin ve bereketin "ölümsüz ağaç" simgesi canlı Minyatür Zeytin Ağacı.',
    badge: 'Ölümsüz Ağaç',
    image: '/products/minyatur-zeytin-agaci/photo-1.jpg',
    images: photoList('minyatur-zeytin-agaci', 4),
    imageAlt: 'Benekli silindir saksıda Minyatür Zeytin Ağacı',
    sameDayAvailable: true,
    features: [
      'Siyah-beyaz benekli şık silindir saksı ve nem koruyucu kil bilyeleri (leca) ile sunulur.',
      'Akdeniz’in kadim ağacı Olea europaea; yeni ev, yeni iş ve evlilik tebrikleri için en anlamlı hediye.',
      'Bahar ve yaz aylarında balkon veya terasta açık havada da keyifle yetiştirilebilir.',
    ],
    dimensions: ['Toplam Yükseklik: 35 – 42 cm', 'Saksı Çapı: 11 – 12 cm'],
    story:
      'Mitolojiden kutsal metinlere kadar "Ölümsüz Ağaç" olarak anılan zeytin; barışı, Athena’nın bilgeliğini, bereketi ve yeniden doğuşu simgeler. "Kök salmanız ve bereketiniz daim olsun" dileğinin en zarif ifadesidir.',
    careTips: [
      {
        label: 'Işık',
        text: 'Günde en az 4–6 saat doğrudan güneş ışığı alan en aydınlık pencere önüne yerleştirin.',
      },
      {
        label: 'Sulama',
        text: 'Toprağın üst 2–3 cm’i kurudukça (yazın haftada 1–2, kışın 10–14 günde bir) su verin; tabanda su biriktirmeyin.',
      },
      {
        label: 'Sıcaklık & Hava',
        text: '15°C – 25°C arası havadar ortamları sever; petek ve klima önünden uzak tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '35–42 cm · Benekli saksı', price: 1590 },
      { code: 'buyuk', label: 'Büyük', detail: 'Bitki besini & hediye kutusu', price: 1990 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe sunum & özel kart', price: 2490 },
    ],
  },
  {
    id: 'bodur-limon-agaci',
    slug: 'bodur-limon-agaci',
    name: 'Capri — Minyatür Limon Ağacı',
    subtitle: 'Citrus limon · Kafes Destekli & Gerçek Meyveli',
    category: 'bonsai-agaclar',
    shortDescription:
      'Sarı saksısında yeşil kafes desteğe (espalier) sardırılmış, üzerinde olgunlaşmış gerçek limon meyveleri bulunan yediveren bodur limon ağacı.',
    badge: 'Gerçek Meyveli',
    image: '/products/bodur-limon-agaci/photo-1.jpg',
    images: photoList('bodur-limon-agaci', 7),
    imageAlt: 'Sarı saksıda kafes destekli gerçek meyveli bodur limon ağacı',
    sameDayAvailable: true,
    features: [
      'İç mekan ve balkona uygun, yediveren Citrus limon (Meyer / Lunario) cinsi canlı fidan.',
      'Dalları ve ağır limon meyvelerini güvenle taşıyan koyu yeşil kafes destek sistemi (espalier).',
      'Meyveleriyle uyumlu drenajlı canlı sarı saksı; yaprakları ferah narenciye kokusu yayar.',
    ],
    dimensions: [
      'Toplam Yükseklik (Saksı + Kafes/Bitki): 45 – 55 cm',
      'Saksı Çapı: 14 – 16 cm · Saksı Yüksekliği: 13 – 15 cm',
    ],
    story:
      'Akdeniz kültürlerinde ferahlığın, bolluğun ve yaşam enerjisinin sembolüdür. Aynı dalda hem beyaz çiçek hem sarı meyve verebilmesiyle "kesintisiz bereket ve neşe" anlamına gelir.',
    careTips: [
      {
        label: 'Işık',
        text: 'Güneşi çok sever; günde en az 4–6 saat doğrudan gün ışığı alan pencere önüne veya balkona koyun.',
      },
      {
        label: 'Sulama',
        text: 'Toprağın üst 2–3 cm’i kurudukça (yazın haftada 2, kışın haftada 1) dinlendirilmiş su verin.',
      },
      {
        label: 'Sıcaklık & Nem',
        text: '15°C – 25°C idealdir; sert donlardan ve klima/petek önünden koruyun. Kuru havalarda yapraklara su püskürtün.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '45–55 cm · Kafesli fidan', price: 1890 },
      { code: 'buyuk', label: 'Büyük', detail: 'Narenciye besini dahil', price: 2290 },
      { code: 'vip', label: 'VIP', detail: 'Seramik dış saksı & kurdele', price: 2890 },
    ],
  },

  // =========================================================================
  // 4. CAM VAZO & ÖZEL BİTKİLER (4 Ürün)
  // =========================================================================
  {
    id: 'mor-vanda-orkide',
    slug: 'mor-vanda-orkide',
    name: 'İstanbul — Mor Vanda Orkide',
    subtitle: 'Vanda Champagne Blue · Ayaklı Konik Cam Vazo',
    category: 'cam-vazo-ozel-bitkiler',
    shortDescription:
      'Ayaklı konik (kadeh formunda) şeffaf cam vazo içinde topraksız olarak sergilenen, kadifemsi mavi-mor mozaik desenli nadir Vanda orkide.',
    badge: 'Nadir Tür',
    image: '/products/mor-vanda-orkide/photo-1.jpg',
    images: photoList('mor-vanda-orkide', 7),
    imageAlt: 'Ayaklı cam vazoda topraksız Mor Vanda Orkide',
    sameDayAvailable: true,
    features: [
      'Topraksız epifit (hava köklü) yapı: kalın ve kıvrımlı hava kökleri şeffaf vazo içinde doğal biçimde sergilenir.',
      'Üzerinde ince koyu mor damar (mozaik) desenleri bulunan gösterişli mavi-mor büyük çiçekler.',
      '50–60 cm yüksekliğinde ayaklı konik cam vazo, kökler etrafında nemli mikro iklim oluşturur.',
      'Doğru bakımda çiçekleri 6–10 hafta tazeliğini korur ve yılda 2–3 kez yeniden çiçek açabilir.',
    ],
    dimensions: [
      'Toplam Yükseklik (Vazo + Bitki): 55 – 65 cm',
      'Cam Vazo Yüksekliği: 50 – 60 cm · Gövde Çapı: 18 – 20 cm',
    ],
    careTips: [
      {
        label: 'Sulama (Kritik)',
        text: 'Kökler gümüşi-beyaza döndüğünde (yazın haftada 2, kışın 1) yalnızca kökleri kaplayacak kadar su doldurup 20–30 dk bekletin, ardından tüm suyu tamamen boşaltın.',
      },
      {
        label: 'Işık',
        text: 'Bol gün ışığı sever; sabah/akşam güneşi alabilir, yazın yakıcı öğle güneşinden tül perdeyle koruyun.',
      },
      {
        label: 'Sıcaklık & Nem',
        text: '18°C – 28°C idealdir (gece 15°C altına düşmemeli). Kuru günlerde sadece köklerine su püskürtebilirsiniz.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '55–65 cm · Konik cam vazo', price: 3250 },
      { code: 'buyuk', label: 'Büyük', detail: 'Orkide besini & bakım kartı', price: 3750 },
      { code: 'vip', label: 'VIP', detail: 'Çift dallı seçkin & VIP teslim', price: 4650 },
    ],
  },
  {
    id: 'ates-kirazi-mercan-meyvesi',
    slug: 'ates-kirazi-mercan-meyvesi',
    name: 'Morello — Kırmızı Meyveli Ardisia',
    subtitle: 'Ardisia crenata · Bordo Seramik Saksı',
    category: 'cam-vazo-ozel-bitkiler',
    shortDescription:
      'Parlak bordo/kırmızı konik seramik saksıda, üzerinde 6–8 ay boyunca dökülmeden kalan gerçek kırmızı meyve salkımlarıyla canlı Ardisia crenata.',
    badge: 'Şans & Bereket',
    image: '/products/ates-kirazi-mercan-meyvesi/photo-1.jpg',
    images: photoList('ates-kirazi-mercan-meyvesi', 4),
    imageAlt: 'Bordo seramik saksıda kırmızı meyveli Ateş Kirazı Ardisia crenata',
    sameDayAvailable: true,
    features: [
      'Uzak Doğu kökenli, yaprak dökmeyen dayanıklı iç mekan bitkisi (saksılı canlı Kokina alternatifi).',
      'Alt dallarda salkımlar halinde dizili gerçek parlak kırmızı meyveler 6–8 ay boyunca canlılığını korur.',
      'Meyvelerle birebir uyumlu parlak sırlı bordo/kırmızı konik seramik saksıda sunulur.',
    ],
    dimensions: [
      'Toplam Yükseklik (Saksı + Bitki): 35 – 45 cm',
      'Saksı Çapı: 14 – 15 cm · Saksı Yüksekliği: 13 – 14 cm',
    ],
    story:
      'Uzak Doğu ve Feng Shui kültüründe parlak kırmızı meyveleri ve hiç solmayan yeşil yapraklarıyla bereket, şans, zenginlik ve neşe getirdiğine inanılır; yılbaşı, yeni iş ve ev hediyesi olarak çok tercih edilir.',
    careTips: [
      {
        label: 'Işık',
        text: 'Bol aydınlık, dolaylı gün ışığı alan bir noktaya koyun; yakıcı öğle güneşinden koruyun.',
      },
      {
        label: 'Sulama',
        text: 'Toprağın üst 2 cm’lik kısmı kurudukça (haftada 1–2 kez) dinlendirilmiş su verin; tabanda su biriktirmeyin.',
      },
      {
        label: 'Sıcaklık',
        text: 'Serin ve ılık ortamları sever (15°C – 22°C); kalorifer peteği ve klima önünden uzak tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '35–45 cm · Bordo seramik', price: 1550 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hediye kutusu & bitki besini', price: 1950 },
      { code: 'vip', label: 'VIP', detail: 'Deluxe sunum & özel kart', price: 2450 },
    ],
  },
  {
    id: 'cam-vazoda-kirmizi-antoryum',
    slug: 'cam-vazoda-kirmizi-antoryum',
    name: 'La Flamme — Cam Vazoda Kırmızı Antoryum',
    subtitle: 'Su Kültürü / Aqua Anthurium · Silindir Cam Vazo',
    category: 'cam-vazo-ozel-bitkiler',
    shortDescription:
      'Yüksek silindirik şeffaf cam vazo içinde, kökleri topraktan arındırılarak su kültürüyle (hidroponik) sergilenen canlı kırmızı Antoryum.',
    badge: 'Aqua Anthurium',
    image: '/products/cam-vazoda-kirmizi-antoryum/photo-1.jpg',
    images: photoList('cam-vazoda-kirmizi-antoryum', 7),
    imageAlt: 'Silindirik cam vazoda su kültürü Kırmızı Antoryum',
    sameDayAvailable: true,
    features: [
      'Su kültürü (hidroponik): beyaz/krem doğal kök sistemi kalın şeffaf cam vazoda sanatsal bir detay olarak sergilenir.',
      'Toprak barındırmadığı için sineklenme yapmaz; temiz, modern ve hijyenik kullanım sunar.',
      'Parlak kalp formlu kırmızı çiçekleri uygun koşullarda yıl boyunca çiçekli kalabilir.',
    ],
    dimensions: [
      'Toplam Yükseklik (Vazo Dahil): 45 – 55 cm',
      'Vazo Çapı: 15 – 18 cm · Bitki Yüksekliği: 35 – 45 cm',
    ],
    story:
      'Kalp şeklindeki canlı kırmızı çiçekleriyle tutkuyu, aşkı, sıcaklığı ve misafirperverliği simgeler; modern ofisler, yeni iş tebriği ve yıldönümleri için prestijli bir hediyedir.',
    careTips: [
      {
        label: 'Su Seviyesi & Değişim',
        text: 'Yalnızca köklerin alt uç kısmının (2–3 cm) suyla temas etmesi yeterlidir. Suyu 10–14 günde bir dinlendirilmiş içme suyuyla yenileyin.',
      },
      {
        label: 'Işık',
        text: 'Bol dolaylı ışıkta konumlandırın; direkt öğle güneşinden koruyun.',
      },
      {
        label: 'Sıcaklık',
        text: '18°C – 24°C oda sıcaklığı idealdir; petek ve klima önünden uzak tutun.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '45–55 cm · Silindir vazo', price: 1950 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hidroponik besin & kart zarfı', price: 2350 },
      { code: 'vip', label: 'VIP', detail: 'XL dolgun form & deluxe sunum', price: 2890 },
    ],
  },
  {
    id: 'cam-vazoda-pembe-antoryum',
    slug: 'cam-vazoda-pembe-antoryum',
    name: 'La Flamme Rose — Eğik Cam Vazoda Pembe Antoryum',
    subtitle: 'Su Kültürü / Aqua Anthurium · Asimetrik Cam Vazo',
    category: 'cam-vazo-ozel-bitkiler',
    shortDescription:
      'Üst ağzı eğik (asimetrik) kesimli yüksek şeffaf cam vazo içinde topraksız su kültürüyle sergilenen soft pembe/mercan tonlu zarif Antoryum.',
    badge: 'Aqua Anthurium',
    image: '/products/cam-vazoda-pembe-antoryum/photo-1.jpg',
    images: photoList('cam-vazoda-pembe-antoryum', 1),
    imageAlt: 'Eğik kesim cam vazoda su kültürü Pembe Antoryum',
    sameDayAvailable: true,
    features: [
      'Üst kısmı eğik (asimetrik) kesimli modern şeffaf cam vazo ve topraksız hijyenik su kültürü sistemi.',
      'Koyu yeşil kalp yaprakların arasından yükselen soft pembe/mercan tonlarında zarif çiçekler.',
      'Uygun ışık ve bakım koşullarında yıl boyunca çiçekli kalabilen uzun ömürlü tasarım.',
    ],
    dimensions: [
      'Toplam Yükseklik (Vazo Dahil): 45 – 55 cm',
      'Vazo Çapı: 15 – 18 cm · Bitki Yüksekliği: 35 – 45 cm',
    ],
    story:
      'Pembe tonlarındaki kalp şekilli çiçekleriyle zarafeti, şefkati, romantizmi ve huzuru simgeler; doğum günü, anneler günü, yeni iş ve yıldönümü için kalıcı bir hediyedir.',
    careTips: [
      {
        label: 'Su Seviyesi & Değişim',
        text: 'Yalnızca köklerin alt uçları (2–3 cm) suya değmelidir. 10–14 günde bir oda sıcaklığında dinlendirilmiş içme suyuyla yenileyin.',
      },
      {
        label: 'Işık',
        text: 'Bol aydınlık ancak doğrudan yakıcı öğle güneşi almayan dolaylı ışıklı bir yere koyun.',
      },
      {
        label: 'Sıcaklık',
        text: '18°C – 24°C ılık ve nemli oda ortamında ideal gelişim gösterir.',
      },
    ],
    variants: [
      { code: 'standart', label: 'Standart', detail: '45–55 cm · Eğik kesim vazo', price: 1990 },
      { code: 'buyuk', label: 'Büyük', detail: 'Hidroponik besin & kart zarfı', price: 2390 },
      { code: 'vip', label: 'VIP', detail: 'XL dolgun form & deluxe sunum', price: 2950 },
    ],
  },
];
