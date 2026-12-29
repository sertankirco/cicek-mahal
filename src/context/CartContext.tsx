import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Product, ProductVariant } from '../types/store';

const STORAGE_KEY = 'vera-botanik-cart-v3';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; variant: ProductVariant } }
  | { type: 'INCREMENT'; payload: { key: string } }
  | { type: 'DECREMENT'; payload: { key: string } }
  | { type: 'REMOVE'; payload: { key: string } }
  | { type: 'CLEAR' };

function loadInitialItems(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, variant } = action.payload;
      const key = `${product.id}::${variant.code}`;
      const existing = state.items.find((item) => item.key === key);

      if (existing) {
        return {
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }

      const newItem: CartItem = {
        key,
        productId: product.id,
        productName: product.name,
        image: product.image,
        variantCode: variant.code,
        variantLabel: product.variants.length > 1 ? variant.label : '',
        unitPrice: variant.price,
        quantity: 1,
      };

      return { items: [...state.items, newItem] };
    }

    case 'INCREMENT':
      return {
        items: state.items.map((item) =>
          item.key === action.payload.key
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };

    case 'DECREMENT':
      return {
        items: state.items
          .map((item) =>
            item.key === action.payload.key
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case 'REMOVE':
      return {
        items: state.items.filter((item) => item.key !== action.payload.key),
      };

    case 'CLEAR':
      return { items: [] };

    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variant: ProductVariant) => void;
  incrementItem: (key: string) => void;
  decrementItem: (key: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, () => ({
    items: loadInitialItems(),
  }));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota errors
    }
  }, [state.items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((product: Product, variant: ProductVariant) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, variant } });
  }, []);

  const incrementItem = useCallback((key: string) => {
    dispatch({ type: 'INCREMENT', payload: { key } });
  }, []);

  const decrementItem = useCallback((key: string) => {
    dispatch({ type: 'DECREMENT', payload: { key } });
  }, []);

  const removeItem = useCallback((key: string) => {
    dispatch({ type: 'REMOVE', payload: { key } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    return {
      items: state.items,
      totalQuantity,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    };
  }, [
    state.items,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
