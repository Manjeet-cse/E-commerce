import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, increment, decrement, cartCount, subtotal, discount, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="page-container empty-state" style={{ minHeight: '60vh' }}>
        <div className="empty-state-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/">
          <button className="shop-btn">Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="cart-page-header">
        <h1>Shopping Cart ({cartCount} Items)</h1>
      </div>

      <div className="cart-page">
        <div className="cart-page-items">
          {cart.map(item => (
            <div key={item.id} className="cart-page-item">
              <div className="cart-page-item-image">
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name} />
                </Link>
              </div>

              <div className="cart-page-item-info">
                <Link to={`/product/${item.id}`}>
                  <h3 className="item-name">{item.name}</h3>
                </Link>
                <span className="item-category">{item.category}</span>
                <div className="item-price">₹{item.price.toLocaleString()}</div>
              </div>

              <div className="cart-page-item-actions">
                <div className="cart-page-qty">
                  <button onClick={() => decrement(item.id)}>-</button>
                  <span className="qty-num">{item.quantity}</span>
                  <button onClick={() => increment(item.id)}>+</button>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          
          <div className="summary-row">
            <span className="label">Subtotal</span>
            <span className="value">₹{subtotal.toLocaleString()}</span>
          </div>
          
          <div className="summary-row">
            <span className="label">Shipping Estimate</span>
            <span className="value">Free</span>
          </div>
          
          <div className="summary-row">
            <span className="label">Tax Estimate</span>
            <span className="value">₹{(subtotal * 0.18).toLocaleString()}</span>
          </div>
          
          {discount > 0 && (
            <div className="summary-row discount">
              <span className="label">Discount Applied</span>
              <span className="value">-₹{discount.toLocaleString()}</span>
            </div>
          )}
          
          <div className="summary-row total">
            <span className="label">Total Amount</span>
            <span className="value">₹{(total + (subtotal * 0.18)).toLocaleString()}</span>
          </div>

          <button 
            className="checkout-btn"
            onClick={() => alert("Checkout flow would begin here!")}
          >
            Proceed to Checkout
          </button>

          {discount > 0 && (
            <div className="savings-banner">
              You saved ₹{discount.toLocaleString()} on this order! 🎉
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
