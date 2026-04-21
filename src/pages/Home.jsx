import { useState, useEffect, useMemo } from 'react';
import ProductGrid from '../components/ProductGrid';
import Filters from '../components/Filters';
import SortDropdown from '../components/SortDropdown';
import Loader from '../components/Loader';

export default function Home({ products, searchQuery }) {
  const [loading, setLoading] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState(300000); // Max possible
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortValue, setSortValue] = useState('featured');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Extract min/max prices and categories from data
  const { maxPrice, categories } = useMemo(() => {
    let max = 0;
    const cats = new Set();
    
    if (products.length > 0) {
      products.forEach(p => {
        if (p.price > max) max = p.price;
        cats.add(p.category);
      });
      // Round up max for slider buffer
      max = Math.ceil(max / 10000) * 10000;
    }
    
    return { maxPrice: max || 300000, categories: Array.from(cats) };
  }, [products]);

  // Initial load simulation
  useEffect(() => {
    setPriceRange(maxPrice);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [maxPrice]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    // Price filter
    result = result.filter(p => p.price <= priceRange);

    // Rating filter
    if (ratingFilter > 0) {
      result = result.filter(p => p.rating >= ratingFilter);
    }

    // Sorting
    switch (sortValue) {
      case 'newest':
        // Sort by dateAdded reversed (newest first)
        result.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        break;
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating_desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        // Prioritize specific badges for 'featured'
        const badgePriority = { 'Best Seller': 1, 'Trending': 2, 'New': 3, 'Hot Deal': 4 };
        result.sort((a, b) => {
          const aPriority = badgePriority[a.badge] || 99;
          const bPriority = badgePriority[b.badge] || 99;
          if (aPriority !== bPriority) return aPriority - bPriority;
          // Fallback to rating
          return b.rating - a.rating;
        });
        break;
    }

    return result;
  }, [products, searchQuery, selectedCategories, priceRange, ratingFilter, sortValue]);

  // Hero section quick filter
  const handleCategoryChip = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([cat]);
    }
  };

  return (
    <div className="page-container">
      {!searchQuery && (
        <div className="hero-banner">
          {/* 🛠️ Hero Banner ka Badge (chota text upar) yahan se change karein */}
          <div className="hero-badge">✨ New Collection 2026</div>
          
          {/* 🛠️ Hero Banner ki Main Heading yahan se change karein */}
          <h1 className="hero-title">Discover Premium<br/>Tech & Lifestyle.</h1>
          
          {/* 🛠️ Hero Banner ka lamba Sub-text yahan se change karein */}
          <p className="hero-subtitle">Elevate your everyday with our curated selection of top-tier products, featuring the latest innovations.</p>
          
          <button className="hero-btn" onClick={() => window.scrollTo(0, 400)}>
            Shop Now
          </button>
        </div>
      )}

      {!searchQuery && (
        <div className="category-bar">
          <button 
            className={`category-chip ${selectedCategories.length === 0 ? 'active' : ''}`}
            onClick={() => setSelectedCategories([])}
          >
            All Products
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              className={`category-chip ${selectedCategories.includes(cat) && selectedCategories.length === 1 ? 'active' : ''}`}
              onClick={() => handleCategoryChip(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {searchQuery && (
        <h2 style={{ marginBottom: '24px' }}>
          Search results for: "{searchQuery}"
        </h2>
      )}

      <div className="toolbar">
        <div className="toolbar-left">
          <button 
            className={`filter-toggle-btn ${showFiltersMobile ? 'active' : ''}`}
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            style={{ display: window.innerWidth <= 1024 ? 'flex' : 'none' }}
          >
            <span>Filters</span>
            {(selectedCategories.length > 0 || priceRange < maxPrice || ratingFilter > 0) && (
              <span className="filter-count">
                {(selectedCategories.length > 0 ? 1 : 0) + (priceRange < maxPrice ? 1 : 0) + (ratingFilter > 0 ? 1 : 0)}
              </span>
            )}
          </button>
          
          <div className="product-count">
            Showing <span>{filteredAndSortedProducts.length}</span> products
          </div>
        </div>

        <div className="toolbar-right">
          <SortDropdown sortValue={sortValue} setSortValue={setSortValue} />
        </div>
      </div>

      <div className="main-layout">
        {(window.innerWidth > 1024 || showFiltersMobile) && (
          <Filters 
            categories={categories}
            selectedCategories={selectedCategories}
            onCategoryChange={setSelectedCategories}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            minPrice={0}
            maxPrice={maxPrice}
            ratingFilter={ratingFilter}
            setRatingFilter={setRatingFilter}
          />
        )}
        
        {loading ? (
          <div style={{ flex: 1 }}><Loader /></div>
        ) : (
          <ProductGrid products={filteredAndSortedProducts} />
        )}
      </div>
    </div>
  );
}
