import { Link } from 'react-router-dom';
import { useCart, useWishlist } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= Math.round(rating) ? '' : 'empty'}>★</span>
      );
    }
    return stars;
  };

  const getBadgeClass = (badge) => {
    if (!badge) return '';
    return badge.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <div className="product-card">
      <div className="product-card-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        {product.badge && (
          <span className={`product-badge ${getBadgeClass(product.badge)}`}>
            {product.badge}
          </span>
        )}

        <div className="product-card-actions">
          <button
            className={`card-action-btn ${wishlisted ? 'wishlisted' : ''}`}
            onClick={() => toggleWishlist(product)}
            title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {wishlisted ? '❤️' : '🤍'}
          </button>
        </div>

        <button
          className="quick-add-btn"
          onClick={() => addToCart(product)}
        >
          🛒 Quick Add
        </button>
      </div>

      <div className="product-card-body">
        <span className="product-category">{product.category}</span>

        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>

        <div className="product-rating">
          <div className="stars">{renderStars(product.rating)}</div>
          <span className="rating-value">{product.rating}</span>
          <span className="review-count">({product.reviews?.toLocaleString()})</span>
        </div>

        <div className="product-price">
          <span className="current-price">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <>
              <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
              <span className="discount-percent">{discountPercent}% off</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
