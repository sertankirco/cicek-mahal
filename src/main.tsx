import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CartProvider } from './context/CartContext';
import { StoreDataProvider } from './context/StoreDataContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreDataProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </StoreDataProvider>
  </StrictMode>,
);
