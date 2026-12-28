import type { DistrictOption, QuickCardNote, TimeSlotOption } from '../types/store';

/**
 * İlçe bazlı kurye ücretleri.
 * Yeni ilçe eklemek veya ücretleri güncellemek için yalnızca bu listeyi düzenleyin.
 */
export const DELIVERY_DISTRICTS: DistrictOption[] = [
  { id: 'sisli', name: 'Şişli', side: 'Avrupa', courierFee: 140, estimatedNote: 'Atölyeye yakın bölge' },
  { id: 'besiktas', name: 'Beşiktaş', side: 'Avrupa', courierFee: 150, estimatedNote: 'Aynı gün hızlı teslim' },
  { id: 'beyoglu', name: 'Beyoğlu', side: 'Avrupa', courierFee: 160 },
  { id: 'kagithane', name: 'Kağıthane', side: 'Avrupa', courierFee: 175 },
  { id: 'sariyer', name: 'Sarıyer', side: 'Avrupa', courierFee: 210 },
  { id: 'bakirkoy', name: 'Bakırköy', side: 'Avrupa', courierFee: 240 },
  { id: 'kadikoy', name: 'Kadıköy', side: 'Anadolu', courierFee: 220, estimatedNote: 'Anadolu Yakası merkez' },
  { id: 'uskudar', name: 'Üsküdar', side: 'Anadolu', courierFee: 200 },
  { id: 'atasehir', name: 'Ataşehir', side: 'Anadolu', courierFee: 240 },
  { id: 'maltepe', name: 'Maltepe', side: 'Anadolu', courierFee: 260 },
];

/**
 * Teslimat saat aralıkları.
 */
export const DELIVERY_TIME_SLOTS: TimeSlotOption[] = [
  { id: '09-11', label: '09:00 - 11:00', sublabel: 'Sabah teslimatı' },
  { id: '11-14', label: '11:00 - 14:00', sublabel: 'Öğle teslimatı' },
  { id: '14-17', label: '14:00 - 17:00', sublabel: 'Öğleden sonra' },
  { id: '17-20', label: '17:00 - 20:00', sublabel: 'Akşam teslimatı' },
];

/**
 * Kart notu için tek tıkla doldurulabilen hazır not şablonları.
 */
export const QUICK_CARD_NOTES: QuickCardNote[] = [
  {
    id: 'dogum-gunu',
    label: 'Doğum Günü',
    text: 'Yeni yaşın en az bu çiçekler kadar taze, huzurlu ve güzelliklerle dolu geçsin. İyi ki doğdun!',
  },
  {
    id: 'yildonumu',
    label: 'Yıldönümü',
    text: 'Birlikte geçen her günümüz için teşekkür ederim. Nice güzel yıllarımıza, seni çok seviyorum.',
  },
  {
    id: 'tesekkur',
    label: 'Teşekkür',
    text: 'İnceliğin ve desteğin için gönülden teşekkür ederim. Yüzünde küçük bir tebessüm olsun.',
  },
  {
    id: 'gecmis-olsun',
    label: 'Geçmiş Olsun',
    text: 'En kısa sürede sağlığına kavuşmanı dilerim. Şifa ve güzel enerjiler seninle olsun.',
  },
  {
    id: 'icimden-geldi',
    label: 'İçimden Geldi',
    text: 'Özel bir güne gerek yok; sadece seni düşündüğümü bil istedim. Harika bir gün geçir!',
  },
];
