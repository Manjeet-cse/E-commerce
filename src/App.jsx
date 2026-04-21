import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import productsData from './data/products';
import { CartProvider } from './context/CartContext';

// Components
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import ToastContainer from './components/Toast';

// Pages
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Theme logic
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('ecom_theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('ecom_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <Router>
      <CartProvider>
        <div className="app-container">
          <Navbar 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onCartOpen={() => setIsCartOpen(true)}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            products={productsData}
          />

          <CartDrawer 
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
          />

          <Routes>
            <Route 
              path="/" 
              element={<Home products={productsData} searchQuery={searchQuery} />} 
            />
            <Route 
              path="/product/:id" 
              element={<ProductDetails products={productsData} />} 
            />
            <Route 
              path="/cart" 
              element={<CartPage />} 
            />
          </Routes>

          <ToastContainer />
        </div>
      </CartProvider>
    </Router>
  );
}
