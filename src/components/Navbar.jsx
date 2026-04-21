import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart, useWishlist } from '../context/CartContext';

export default function Navbar({ searchQuery, setSearchQuery, onCartOpen, darkMode, toggleDarkMode, products }) {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [localQuery, setLocalQuery] = useState(searchQuery || '');
  const searchRef = useRef(null);
  const debounceRef = useRef(null);
  const navigate = useNavigate();

  // Debounced search
  const handleSearch = (value) => {
    setLocalQuery(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearchQuery(value);
    }, 300);

    if (value.trim().length > 0) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Filter suggestions
  const suggestions = products
    ? products
        .filter(p => p.name.toLowerCase().includes(localQuery.toLowerCase()))
        .slice(0, 6)
    : [];

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Highlight matching text
  const highlightMatch = (text, query) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? <mark key={i}>{part}</mark> : part
    );
  };

  const handleSuggestionClick = (product) => {
    setShowSuggestions(false);
    setLocalQuery('');
    setSearchQuery('');
    navigate(`/product/${product.id}`);
  };

  const clearSearch = () => {
    setLocalQuery('');
    setSearchQuery('');
    setShowSuggestions(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">🛒</div>
          <span>LuxeCart</span>
        </Link>

        <div className="navbar-search" ref={searchRef}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search products, brands, categories..."
            value={localQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => localQuery.trim() && setShowSuggestions(true)}
          />
          {localQuery && (
            <button className="clear-btn" onClick={clearSearch}>✕</button>
          )}

          {showSuggestions && suggestions.length > 0 && (
            <div className="search-suggestions">
              {suggestions.map(product => (
                <div
                  key={product.id}
                  className="search-suggestion-item"
                  onClick={() => handleSuggestionClick(product)}
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className="suggestion-info">
                    <div className="suggestion-name">
                      {highlightMatch(product.name, localQuery)}
                    </div>
                    <div className="suggestion-price">₹{product.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showSuggestions && localQuery.trim() && suggestions.length === 0 && (
            <div className="search-suggestions">
              <div className="empty-state" style={{ padding: '24px' }}>
                <p style={{ margin: 0 }}>No products found for "{localQuery}"</p>
              </div>
            </div>
          )}
        </div>

        <div className="navbar-actions">
          <button
            className="nav-icon-btn theme-toggle"
            onClick={toggleDarkMode}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <Link
            to="/"
            className={`nav-icon-btn ${wishlist.length > 0 ? 'wishlist-active' : ''}`}
            title="Wishlist"
          >
            {wishlist.length > 0 ? '❤️' : '🤍'}
            {wishlist.length > 0 && (
              <span className="badge">{wishlist.length}</span>
            )}
          </Link>

          <button className="nav-icon-btn" onClick={onCartOpen} title="Cart">
            🛒
            {cartCount > 0 && (
              <span className="badge">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
