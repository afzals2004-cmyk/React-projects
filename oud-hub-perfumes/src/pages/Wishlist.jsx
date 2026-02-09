import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Trash2, ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import ThreeBackground from '../components/ThreeBackground';
import ThreeText from '../components/ThreeText';
import TiltCard from '../components/TiltCard';
import '../Checkout.css'; // Reusing checkout styles for consistency

const Wishlist = ({ wishlistItems, removeFromWishlist, addToCart }) => {
    return (
        <div className="checkout-page">
            <Helmet>
                <title>My Wishlist | OUD HUB PERFUMES</title>
            </Helmet>
            <div className="container section">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="checkout-header"
                >
                    <ThreeBackground />
                    <ThreeText text="My Wishlist" />
                    <p style={{ color: 'var(--color-gray)' }}>
                        {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
                    </p>
                </motion.div>

                <div className="cart-items-container" style={{ maxHeight: 'none' }}>
                    {wishlistItems && wishlistItems.length > 0 ? (
                        wishlistItems.map((item, index) => (
                            <TiltCard
                                key={`${item.id}-${index}`}
                                className="checkout-item"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                layout
                            >
                                <div className="item-image">
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p className="item-category">{item.category}</p>
                                    <span className="item-price">₹{item.price}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <button
                                        className="btn btn-primary"
                                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                                        onClick={() => {
                                            addToCart(item);
                                            removeFromWishlist(item.id);
                                        }}
                                    >
                                        <ShoppingCart size={16} style={{ marginRight: '0.5rem' }} /> Move to Cart
                                    </button>
                                    <button
                                        className="remove-btn"
                                        aria-label="Remove item"
                                        onClick={() => removeFromWishlist(item.id)}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </TiltCard>
                        ))
                    ) : (
                        <div className="empty-cart-message" style={{ textAlign: 'center', padding: '4rem 0' }}>
                            <Heart size={48} style={{ color: 'var(--color-gray)', marginBottom: '1rem', opacity: 0.5 }} />
                            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Your wishlist is empty.</p>
                            <Link to="/#shop" className="btn btn-primary">Explore Collection</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
