import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { formatPrice } from '../data/cart.js';

export { formatPrice };

const STORAGE_KEY = 'bakerys-cart-v1';
const CartContext = createContext(null);

function readSavedCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => item && typeof item.id === 'string' && typeof item.name === 'string' && Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Le panier reste utilisable pendant cette visite même si le stockage est bloqué.
    }
  }, [items]);

  const value = useMemo(() => {
    const addItem = (product) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);
        if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item);
        return [...current, { id: product.id, name: product.name, price: product.price, image: product.image || '', quantity: 1 }];
      });
    };
    const setQuantity = (id, quantity) => {
      if (quantity < 1) {
        setItems((current) => current.filter((item) => item.id !== id));
        return;
      }
      setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.min(99, quantity) } : item));
    };
    const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
    return { items, addItem, setQuantity, removeItem, count: items.reduce((sum, item) => sum + item.quantity, 0), total: items.reduce((sum, item) => sum + item.price * item.quantity, 0) };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart doit être utilisé dans CartProvider.');
  return cart;
}
