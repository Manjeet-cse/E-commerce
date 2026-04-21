export default function Filters({ categories, selectedCategories, onCategoryChange, priceRange, setPriceRange, minPrice, maxPrice, ratingFilter, setRatingFilter }) {
  const toggleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const handlePriceChange = (e) => {
    setPriceRange(parseInt(e.target.value));
  };

  return (
    <aside className="filters-sidebar">
      <div className="filters-header">
        <h3>Filters</h3>
        {(selectedCategories.length > 0 || priceRange < maxPrice || ratingFilter > 0) && (
          <button 
            className="clear-filters-btn"
            onClick={() => {
              onCategoryChange([]);
              setPriceRange(maxPrice);
              setRatingFilter(0);
            }}
          >
            Clear All
          </button>
        )}
      </div>

      <div className="filter-section">
        <h4 className="filter-label">Categories</h4>
        {categories.map(category => (
          <div key={category} className="filter-option" onClick={() => toggleCategory(category)}>
            <div className={`filter-checkbox ${selectedCategories.includes(category) ? 'checked' : ''}`}>
              {selectedCategories.includes(category) && '✓'}
            </div>
            <span className="filter-option-text">{category}</span>
          </div>
        ))}
      </div>

      <div className="filter-section">
        <h4 className="filter-label">Price Range</h4>
        <div className="price-range">
          <input 
            type="range" 
            min={minPrice} 
            max={maxPrice} 
            value={priceRange} 
            onChange={handlePriceChange}
            step="1000"
          />
          <div className="price-display">
            <span>₹{minPrice.toLocaleString()}</span>
            <span>Up to ₹{priceRange.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-label">Rating</h4>
        {[4, 3, 2, 1].map(rating => (
          <div 
            key={rating}
            className={`rating-option ${ratingFilter === rating ? 'active' : ''}`}
            onClick={() => setRatingFilter(ratingFilter === rating ? 0 : rating)}
          >
            <div className="rating-stars">
              {Array(5).fill(0).map((_, i) => (
                <span key={i} className={i < rating ? '' : 'empty'}>★</span>
              ))}
            </div>
            <span className="rating-text">& up</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
