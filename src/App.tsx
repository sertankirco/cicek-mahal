import { useEffect, useMemo, useState } from 'react';
import { AdminPanel } from './components/admin/AdminPanel';
import { CartDrawer } from './components/CartDrawer';
import { CategoryFilter } from './components/CategoryFilter';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileCartBar } from './components/MobileCartBar';
import { OrderSummaryModal } from './components/OrderSummaryModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid } from './components/ProductGrid';
import { TrustBand } from './components/TrustBand';
import { useCart } from './context/CartContext';
import { useStoreData } from './context/StoreDataContext';
import { PRODUCT_CATEGORIES } from './data/products';
import type { CategoryOption, ConfirmedOrder, Product, VariantCode } from './types/store';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(
    () => window.location.hash === '#admin',
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryOption['id']>('tumu');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const { products, recordOrderFromStorefront } = useStoreData();
  const { addItem, closeDrawer, clearCart } = useCart();

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminOpen(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAdmin = () => {
    setIsAdminOpen(true);
    window.history.replaceState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const exitAdmin = () => {
    setIsAdminOpen(false);
    window.history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryOption['id'], number> = {
      tumu: products.length,
      teraryumlar: 0,
      'bonsai-agaclar': 0,
      'isikli-peri-mahal': 0,
      'cam-vazo-ozel-bitkiler': 0,
    };
    for (const product of products) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'tumu' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        product.name,
        product.subtitle ?? '',
        product.shortDescription,
        product.badge ?? '',
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');

      return haystack.includes(normalizedQuery);
    });
  }, [products, selectedCategory, searchQuery]);

  const handleAddToCart = (product: Product, variantCode: VariantCode) => {
    const variant =
      product.variants.find((item) => item.code === variantCode) ?? product.variants[0];
    if (variant) {
      addItem(product, variant);
    }
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    recordOrderFromStorefront(order);
    closeDrawer();
    setConfirmedOrder(order);
  };

  const handleResetAndClose = () => {
    clearCart();
    setConfirmedOrder(null);
  };

  if (isAdminOpen) {
    return <AdminPanel onExitAdmin={exitAdmin} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F241F]">
      <Header onOpenAdmin={openAdmin} />

      <main>
        <Hero />

        <section
          id="koleksiyon"
          className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10"
        >
          <CategoryFilter
            categories={PRODUCT_CATEGORIES}
            categoryCounts={categoryCounts}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            totalResults={filteredProducts.length}
          />
          <ProductGrid
            products={filteredProducts}
            onAddToCart={handleAddToCart}
            onInspect={setInspectedProduct}
          />
        </section>

        <TrustBand />
      </main>

      <Footer onOpenAdmin={openAdmin} />

      <MobileCartBar />

      <CartDrawer onOrderConfirmed={handleOrderConfirmed} />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <OrderSummaryModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onResetAndClose={handleResetAndClose}
      />
    </div>
  );
}
