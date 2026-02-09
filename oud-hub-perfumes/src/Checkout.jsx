import { useState, useEffect, memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trash2, CreditCard, Lock, ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

// Memoized Order Summary Component to prevent re-renders on form input
const OrderSummary = memo(({ cartItems, subtotal, shipping, total, removeFromCart }) => (
    <motion.div
        className="checkout-column order-summary"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
    >
        <h2 className="column-title">Your Order</h2>
        <div className="cart-items-container">
            {cartItems && cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="checkout-item">
                        <div className="item-image">
                            <img src={item.image} alt={item.name} />
                        </div>
                        <div className="item-details">
                            <h3>{item.name}</h3>
                            <p className="item-category">{item.category}</p>
                            <span className="item-price">₹{item.price}</span>
                        </div>
                        <button
                            className="remove-btn"
                            aria-label="Remove item"
                            onClick={() => removeFromCart(index)}
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))
            ) : (
                <div className="empty-cart-message">
                    <p>Your cart is empty.</p>
                    <Link to="/#shop" className="btn btn-outline">Browse Perfumes</Link>
                </div>
            )}
        </div>

        {cartItems.length > 0 && (
            <div className="price-breakdown">
                <div className="price-row">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {/* Show discount if applied */}
                {(subtotal - (total - shipping)) > 0 && (
                    <div className="price-row" style={{ color: 'var(--color-gold)' }}>
                        <span>Coupon Discount</span>
                        <span>-₹{(subtotal - (total - shipping)).toFixed(2)}</span>
                    </div>
                )}
                <div className="price-row">
                    <span>Shipping</span>
                    <span>₹{shipping.toFixed(2)}</span>
                </div>
                <div className="price-row total-row">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
            </div>
        )}
    </motion.div>
));

const Checkout = ({ cartItems, removeFromCart, showToast, clearCart }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        phone: '',
        address: '',
        apartment: '',
        landmark: '',
        city: '',
        zip_code: '',
        transaction_id: ''
    });
    const [loading, setLoading] = useState(false);
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);

    // Redirect to login if not authenticated
    useEffect(() => {
        const user = localStorage.getItem('user');
        if (!user) {
            navigate('/login');
        } else {
            // Pre-fill data if available
            const parsedUser = JSON.parse(user);
            setFormData(prev => ({
                ...prev,
                email: parsedUser.email || '',
                full_name: parsedUser.username || ''
            }));
        }
    }, [navigate]);

    // Calculate total with coupon logic - Memoized to prevent lag on typing
    const discountedSubtotal = useMemo(() => {
        const subtotal = cartItems.reduce((acc, item) => acc + Number(item.price), 0);

        if (appliedCoupon === 'perfume3' && cartItems.length >= 3) {
            // Sort items by price descending
            const sortedItems = [...cartItems].sort((a, b) => Number(b.price) - Number(a.price));
            let bundleTotal = 0;
            let remainingItems = [];

            // Group into sets of 3
            for (let i = 0; i < sortedItems.length; i += 3) {
                const chunk = sortedItems.slice(i, i + 3);
                if (chunk.length === 3) {
                    bundleTotal += 1190;
                } else {
                    remainingItems = remainingItems.concat(chunk);
                }
            }

            const remainderSum = remainingItems.reduce((sum, item) => sum + Number(item.price), 0);
            return bundleTotal + remainderSum;
        }

        return subtotal;
    }, [cartItems, appliedCoupon]);

    const subtotal = useMemo(() => cartItems.reduce((acc, item) => acc + Number(item.price), 0), [cartItems]);
    const shipping = 15;
    const total = Number(discountedSubtotal) + shipping;

    const handleApplyCoupon = () => {
        if (couponCode.toLowerCase() === 'perfume3') {
            if (cartItems.length >= 3) {
                setAppliedCoupon('perfume3');
                showToast('Coupon applied successfully!', 'success');
            } else {
                showToast('This coupon requires a minimum of 3 items in your cart.', 'error');
            }
        } else {
            showToast('Invalid coupon code.', 'error');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Basic Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showToast('Please enter a valid email address.', 'error');
            setLoading(false);
            return;
        }

        if (formData.zip_code.length < 4) {
            showToast('Please enter a valid Zip Code.', 'error');
            setLoading(false);
            return;
        }

        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(formData.phone)) {
            showToast('Please enter a valid 10-digit phone number.', 'error');
            setLoading(false);
            return;
        }

        if (formData.transaction_id.length < 5) {
            showToast('Please enter a valid Payment Transaction ID.', 'error');
            setLoading(false);
            return;
        }

        if (!cartItems || cartItems.length === 0) {
            showToast('Your cart is empty. Please add items before checking out.', 'error');
            setLoading(false);
            return;
        }

        const fullAddress = `${formData.apartment ? formData.apartment + ', ' : ''}${formData.address}${formData.landmark ? ' (Landmark: ' + formData.landmark + ')' : ''}`;

        try {
            // Create Order in DB
            const finalOrderRes = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    email: formData.email.trim(),
                    phone: formData.phone.trim(),
                    address: fullAddress,
                    total_amount: total,
                    items: cartItems,
                    source: 'Online',
                    payment_id: formData.transaction_id // Use manual transaction ID
                }),
            });

            if (finalOrderRes.ok) {
                showToast('Order placed successfully! We will verify payment and ship soon.', 'success');
                if (clearCart) clearCart();
                navigate('/my-orders');
            } else {
                const errorData = await finalOrderRes.json();
                showToast(errorData.error || 'Failed to place order. Please contact support.', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
                showToast('Unable to connect to server. Please check your internet connection and try again.', 'error');
            } else {
                showToast('An error occurred. Please try again.', 'error');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <Helmet>
                <title>Secure Checkout | OUD HUB PERFUMES</title>
                <meta name="description" content="Complete your purchase securely at OUD HUB PERFUMES. Fast shipping and secure payment options available." />
            </Helmet>
            <div className="container section">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="checkout-header"
                >
                    <Link to="/" className="back-link"><ArrowLeft size={20} /> Continue Shopping</Link>
                    <h1 className="checkout-title">Secure Checkout</h1>
                </motion.div>

                <div className="checkout-grid">
                    {/* Order Summary Column - Memoized */}
                    <OrderSummary
                        cartItems={cartItems}
                        subtotal={subtotal}
                        shipping={shipping}
                        total={total}
                        removeFromCart={removeFromCart}
                    />

                    {/* Payment Details Column */}
                    <motion.div
                        className="checkout-column payment-details"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <h2 className="column-title">Shipping & Payment</h2>

                        {/* Coupon Section */}
                        <div className="coupon-section" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                            <input
                                type="text"
                                placeholder="Coupon Code"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value)}
                                style={{ flex: 1, padding: '0.8rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                            />
                            <button
                                onClick={handleApplyCoupon}
                                className="btn btn-outline"
                                style={{ padding: '0.8rem 1.5rem' }}
                            >
                                Apply
                            </button>
                        </div>

                        <form className="checkout-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="full_name"
                                    placeholder="John Doe"
                                    required
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="john@example.com"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="9876543210"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        maxLength="10"
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Street Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="123 Luxury Lane"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Apartment/Suite (Optional)</label>
                                    <input
                                        type="text"
                                        name="apartment"
                                        placeholder="Apt 4B"
                                        value={formData.apartment}
                                        onChange={handleChange}
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Landmark (Optional)</label>
                                    <input
                                        type="text"
                                        name="landmark"
                                        placeholder="Near City Park"
                                        value={formData.landmark}
                                        onChange={handleChange}
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="New York"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Zip Code</label>
                                    <input
                                        type="text"
                                        name="zip_code"
                                        placeholder="10001"
                                        required
                                        value={formData.zip_code}
                                        onChange={handleChange}
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                                    />
                                </div>
                            </div>

                            <div className="payment-divider" style={{ margin: '2rem 0', textAlign: 'center', opacity: 0.7 }}>
                                <span><Lock size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '5px' }} /> Secure Payment</span>
                            </div>

                            {/* Manual UPI Payment Section */}
                            <div className="upi-payment-section" style={{
                                background: 'rgba(212, 175, 55, 0.05)',
                                padding: '1.5rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(212, 175, 55, 0.2)',
                                marginBottom: '2rem',
                                textAlign: 'center'
                            }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-gold)' }}>Pay via UPI</h3>
                                <div className="qr-code-container" style={{ margin: '0 auto 1.5rem', width: '150px', height: '150px', background: 'white', padding: '10px', borderRadius: '4px' }}>
                                    <img
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=afzals2004@okicici%26pn=Oud%20Hub%20Perfumes%26am=${total}%26cu=INR`}
                                        alt="UPI QR Code"
                                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                    />
                                </div>
                                <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Scan QR or pay to UPI ID:</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold', fontFamily: 'monospace', color: 'white', marginBottom: '1.5rem', letterSpacing: '1px' }}>afzals2004@okicici</p>

                                <div className="form-group" style={{ textAlign: 'left' }}>
                                    <label style={{ fontSize: '0.9rem' }}>Transaction ID / Reference No.</label>
                                    <input
                                        type="text"
                                        name="transaction_id"
                                        placeholder="Enter Transaction ID (e.g. 123456789012)"
                                        required
                                        value={formData.transaction_id}
                                        onChange={handleChange}
                                        style={{ borderColor: 'rgba(212, 175, 55, 0.5)', background: 'rgba(0,0,0,0.2)' }}
                                    />
                                    <small style={{ display: 'block', marginTop: '5px', fontSize: '0.8rem', opacity: 0.6 }}>Please complete the payment and enter the Transaction ID above.</small>
                                </div>
                            </div>

                            <button
                                className="btn btn-primary checkout-btn"
                                disabled={loading || !cartItems || cartItems.length === 0}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    fontSize: '1.1rem',
                                    marginTop: '0.5rem',
                                    background: 'linear-gradient(45deg, var(--color-gold), #b38b1d)',
                                    border: 'none',
                                    fontWeight: 'bold'
                                }}
                            >
                                {loading ? 'Confirming Order...' : `Confirm Order (₹${total.toFixed(2)})`}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
