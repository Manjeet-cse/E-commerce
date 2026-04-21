import { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();
const WishlistContext = createContext();
const ToastContext = createContext();

// ─── Cart Reducer ────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.find(item => item.id === action.payload.id);
      if (existing) {
        return state.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE_FROM_CART':
      return state.filter(item => item.id !== action.payload);
    case 'INCREMENT': {
      return state.map(item =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    case 'DECREMENT': {
      return state.map(item =>
        item.id === action.payload
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      );
    }
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
}

// ─── Load from localStorage ──────────────────────────────
function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

// ─── Provider ────────────────────────────────────────────
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], () => loadFromStorage('ecom_cart', []));
  const [wishlist, setWishlist] = useState(() => loadFromStorage('ecom_wishlist', []));
  const [toasts, setToasts] = useState([]);

  // Persist cart
  useEffect(() => {
    localStorage.setItem('ecom_cart', JSON.stringify(cart));
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    localStorage.setItem('ecom_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // ─── Cart actions ──────────────────────
  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    showToast(`${product.name.slice(0, 30)}… added to cart`);
  };

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const increment = (id) => dispatch({ type: 'INCREMENT', payload: id });
  const decrement = (id) => dispatch({ type: 'DECREMENT', payload: id });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal > 50000 ? subtotal * 0.1 : subtotal > 20000 ? subtotal * 0.05 : 0;
  const total = subtotal - discount;

  // ─── Wishlist actions ──────────────────
  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        showToast(`Removed from wishlist`);
        return prev.filter(item => item.id !== product.id);
      }
      showToast(`Added to wishlist ❤️`);
      return [...prev, product];
    });
  };

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  // ─── Toast system ─────────────────────
  const showToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 2500);
  };

  return (
    <ToastContext.Provider value={{ toasts, showToast }}>
      <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
        <CartContext.Provider
          value={{
            cart, addToCart, removeFromCart, increment, decrement,
            clearCart, cartCount, subtotal, discount, total
          }}
        >
          {children}
        </CartContext.Provider>
      </WishlistContext.Provider>
    </ToastContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
export const useWishlist = () => useContext(WishlistContext);
export const useToast = () => useContext(ToastContext);
