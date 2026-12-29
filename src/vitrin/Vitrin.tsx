import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import type { Product, VariantCode } from '../types/store';
import { vitrinBaslat, type VitrinDenetim } from './motor';
import './vitrin.css';

interface VitrinProps {
  onAddToCart: (product: Product, variantCode: VariantCode) => void;
  onOpenAdmin: () => void;
}

/** Giriş animasyonu sayfa başına bir kez oynar; yönetim panelinden dönünce tekrarlanmaz. */
let girisOynadi = false;

/**
 * Salıncak raflı vitrin. Sahne (raflar, ışık, ses, fanus) React dışında, motor.js içinde çalışır;
 * ürünler, ayarlar ve sepet mağazanın kendi verisinden gelir.
 */
export function Vitrin({ onAddToCart, onOpenAdmin }: VitrinProps) {
  const kokRef = useRef<HTMLDivElement | null>(null);
  const denetimRef = useRef<VitrinDenetim | null>(null);
  const { products, settings } = useStoreData();
  const { totalQuantity, openDrawer } = useCart();

  const adetRef = useRef(totalQuantity);
  adetRef.current = totalQuantity;
  const islemRef = useRef({ onAddToCart, onOpenAdmin, openDrawer });
  islemRef.current = { onAddToCart, onOpenAdmin, openDrawer };

  useEffect(() => {
    if (!kokRef.current) return;
    const denetim = vitrinBaslat(kokRef.current, {
      products,
      settings,
      giris: !girisOynadi,
      onGirisBitti: () => {
        girisOynadi = true;
      },
      onAddToCart: (product, code) => islemRef.current.onAddToCart(product, code),
      onOpenCart: () => islemRef.current.openDrawer(),
      onOpenAdmin: () => islemRef.current.onOpenAdmin(),
    });
    denetimRef.current = denetim;
    denetim.sepetYaz(adetRef.current);
    return () => {
      denetimRef.current = null;
      denetim.kapat();
    };
  }, [products, settings]);

  useEffect(() => {
    denetimRef.current?.sepetYaz(totalQuantity);
  }, [totalQuantity]);

  return <div ref={kokRef} className="vitrin" />;
}
