import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, increment, decrement, total, cartCount, subtotal, discount } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-drawer-header">
          <h2>
            Shopping Cart
            <span className="item-count">{cartCount}</span>
          </h2>
          <button className="close-drawer-btn" onClick={onClose}>✕</button>
        </div>

        <div className="cart-drawer-items">
          {cart.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything yet.</p>
              <button className="shop-btn" onClick={onClose}>Start Shopping</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">₹{item.price.toLocaleString()}</div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => decrement(item.id)}>-</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => increment(item.id)}>+</button>
                  </div>
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-row">
              <span className="label">Subtotal</span>
              <span className="value">₹{subtotal.toLocaleString()}</span>
            </div>
            {discount > 0 && (
              <div className="cart-summary-row discount">
                <span className="label">Discount Applied</span>
                <span className="value">-₹{discount.toLocaleString()}</span>
              </div>
            )}
            <div className="cart-summary-row total">
              <span className="label">Total</span>
              <span className="value">₹{total.toLocaleString()}</span>
            </div>
            
            <Link to="/cart" onClick={onClose}>
              <button className="checkout-btn">
                Proceed to Checkout
              </button>
            </Link>
            <Link to="/cart" className="view-cart-link" onClick={onClose}>
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
