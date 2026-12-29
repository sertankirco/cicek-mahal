import type { Product, StoreSettings } from '../types/store';

export interface VitrinKopru {
  products: Product[];
  settings: StoreSettings;
  /** giriş animasyonu oynasın mı */
  giris: boolean;
  onGirisBitti: () => void;
  onAddToCart: (product: Product, variantCode: Product['variants'][number]['code']) => void;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
}

export interface VitrinDenetim {
  sepetYaz: (adet: number) => void;
  kapat: () => void;
}

export function vitrinBaslat(kok: HTMLElement, kopru: VitrinKopru): VitrinDenetim;
