import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart, useWishlist } from '../context/CartContext';
import ProductGrid from '../components/ProductGrid';

export default function ProductDetails({ products }) {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Find product
    const p = products.find(p => p.id === parseInt(id));
    if (p) {
      setProduct(p);
      
      // Find related (same category, different ID)
      const related = products
        .filter(item => item.category === p.category && item.id !== p.id)
        .slice(0, 4);
      setRelatedProducts(related);
    } else {
      setProduct(null);
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="page-container empty-state">
        <div className="empty-state-icon">😕</div>
        <h3>Product Not Found</h3>
        <p>The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/">
          <button className="shop-btn">Back to Home</button>
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">
        ← Back to products
      </Link>

      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <div className="product-detail-category">{product.category}</div>
          <h1 className="product-detail-name">{product.name}</h1>
          
          <div className="product-detail-rating">
            <div className="stars">
              {Array(5).fill(0).map((_, i) => (
                <span key={i} className={i < Math.round(product.rating) ? '' : 'empty'}>★</span>
              ))}
            </div>
            <span className="rating-text">
              {product.rating} Rating ({product.reviews?.toLocaleString()} Reviews)
            </span>
          </div>

          <div className="product-detail-price">
            <span className="current">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="original">₹{product.originalPrice.toLocaleString()}</span>
                <span className="saving">{discountPercent}% OFF</span>
              </>
            )}
          </div>

          <p className="product-detail-desc">{product.description}</p>

          <div className="product-features" style={{ marginBottom: '28px' }}>
            <div className="feature-item">
              <span className="feature-icon">🚚</span>
              Delivery in 2-4 days
            </div>
            <div className="feature-item">
              <span className="feature-icon">🛡️</span>
              1 Year Warranty
            </div>
            <div className="feature-item">
              <span className="feature-icon">↩️</span>
              10 Days Return
            </div>
            <div className="feature-item">
              <span className="feature-icon">💳</span>
              Secure Payment
            </div>
          </div>

          <div className="product-detail-actions">
            <button 
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              🛒 Add to Cart
            </button>
            <button 
              className={`wishlist-btn-detail ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
              title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              {wishlisted ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-section">
          <h2>You might also like</h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}
