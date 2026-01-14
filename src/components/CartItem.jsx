import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { updateQuantity, deleteItem } from '../redux/CartSlice';
import '../App.css';

function CartItem() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector(state => state.cart.items);
    const totalQuantity = useSelector(state => state.cart.totalQuantity);

    // Calculate total cart amount
    const totalAmount = cartItems.reduce((total, item) => total + item.totalPrice, 0);

    const handleIncreaseQuantity = (id) => {
        dispatch(updateQuantity({ id, type: 'increase' }));
    };

    const handleDecreaseQuantity = (id) => {
        dispatch(updateQuantity({ id, type: 'decrease' }));
    };

    const handleDeleteItem = (id) => {
        dispatch(deleteItem(id));
    };

    const handleCheckout = () => {
        alert('Coming Soon! Checkout functionality will be available in the next update. 🚀');
    };

    const handleContinueShopping = () => {
        navigate('/products');
    };

    return (
        <div className="cart-page">
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="navbar-container">
                    <Link to="/" className="navbar-logo">🌿 Paradise Nursery</Link>
                    <ul className="navbar-links">
                        <li><Link to="/" className="navbar-link">Home</Link></li>
                        <li><Link to="/products" className="navbar-link">Plants</Link></li>
                        <li><Link to="/about" className="navbar-link">About</Link></li>
                        <li>
                            <Link to="/cart" className="cart-icon-container">
                                <span className="cart-icon">🛒</span>
                                {totalQuantity > 0 && (
                                    <span className="cart-badge">{totalQuantity}</span>
                                )}
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* Cart Content */}
            <div className="cart-container">
                <h1 className="page-title">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">🛒</div>
                        <h2>Your cart is empty</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--spacing-xl)' }}>
                            Start adding some beautiful plants to your collection!
                        </p>
                        <Link to="/products" className="btn btn-primary">
                            Browse Plants
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Cart Items */}
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="cart-item-image"
                                        onError={(e) => {
                                            e.target.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
                                            e.target.alt = '';
                                        }}
                                    />
                                    <div className="cart-item-details">
                                        <h3 className="cart-item-name">{item.name}</h3>
                                        <p className="cart-item-price">Unit Price: ${item.price}</p>
                                        <div className="cart-item-controls">
                                            <div className="quantity-controls">
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => handleDecreaseQuantity(item.id)}
                                                    disabled={item.quantity === 1}
                                                >
                                                    -
                                                </button>
                                                <span className="quantity-display">{item.quantity}</span>
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => handleIncreaseQuantity(item.id)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDeleteItem(item.id)}
                                            >
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </div>
                                    <div className="cart-item-total">
                                        ${item.totalPrice.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div className="cart-summary">
                            <div className="cart-total">
                                <span className="cart-total-label">Total Amount:</span>
                                <span className="cart-total-amount">${totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="cart-actions">
                                <button
                                    className="continue-shopping-btn"
                                    onClick={handleContinueShopping}
                                >
                                    ← Continue Shopping
                                </button>
                                <button
                                    className="checkout-btn"
                                    onClick={handleCheckout}
                                >
                                    Checkout →
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default CartItem;
