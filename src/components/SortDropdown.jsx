import { useState, useRef, useEffect } from 'react';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating_desc', label: 'Highest Rated' },
];

export default function SortDropdown({ sortValue, setSortValue }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const activeOption = sortOptions.find(opt => opt.value === sortValue) || sortOptions[0];

  return (
    <div className="sort-dropdown" ref={dropdownRef}>
      <button 
        className="sort-btn" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>Sort by: <strong>{activeOption.label}</strong></span>
        <span>▼</span>
      </button>

      {isOpen && (
        <div className="sort-menu">
          {sortOptions.map(option => (
            <button
              key={option.value}
              className={`sort-option ${sortValue === option.value ? 'active' : ''}`}
              onClick={() => {
                setSortValue(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
