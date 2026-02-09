import { useState, useEffect } from 'react';
import { X, Plus, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './ProductDetailModal.css';

const ProductDetailModal = ({ product, isOpen, onClose, onAddToCart, onAddToWishlist, wishlistItems }) => {
    const [selectedSize, setSelectedSize] = useState('50ml');

    // Update selectedSize when product changes
    useEffect(() => {
        if (product) {
            const isAttar = product.category && product.category.toLowerCase().includes('attar');
            setSelectedSize(isAttar ? '12ml' : '50ml');
        }
    }, [product]);

    if (!isOpen || !product) return null;

    const isAttar = product.category && product.category.toLowerCase().includes('attar');
    const sizes = isAttar ? ['6ml', '12ml'] : ['50ml', '100ml'];

    // Price Multipliers
    // Price Logic using DB columns if available, else multiplier
    const getPrice = (basePrice, size) => {
        if (isAttar) {
            if (size === '12ml') return basePrice;
            if (size === '6ml') {
                return product.price_6ml ? parseFloat(product.price_6ml) : Math.round(basePrice * 0.6);
            }
        } else {
            if (size === '50ml') return basePrice;
            if (size === '100ml') {
                return product.price_100ml ? parseFloat(product.price_100ml) : Math.round(basePrice * 1.8);
            }
        }
        return basePrice;
    };

    const price = getPrice(product.price, selectedSize);

    const handleAddToCart = () => {
        const itemToAdd = {
            ...product,
            price: price,
            size: selectedSize,
            name: `${product.name} (${selectedSize})`,
            originalId: product.id,
            id: `${product.id}-${selectedSize}` // Unique ID for cart
        };
        onAddToCart(itemToAdd);
        onClose();
    };

    return (
        <AnimatePresence>
            <div className="modal-overlay" onClick={onClose}>
                <motion.div
                    className="modal-content"
                    key={product.id} // Reset animation/state on product change
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>

                    <div className="modal-grid">
                        <div className="modal-image-container">
                            <img src={product.image} alt={product.name} className="modal-image" />
                        </div>

                        <div className="modal-info">
                            <span className="modal-category">{product.category}</span>
                            <h2 className="modal-title">{product.name}</h2>
                            <p className="modal-price">₹{price}</p>

                            <p className="modal-description">
                                {product.description || "A luxurious fragrance crafted for the discerning individual. Experience the essence of elegance with every spray."}
                            </p>

                            {/* Size Selector */}
                            <div className="size-selector-container">
                                <h4 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem' }}>Select Size</h4>
                                <div className="size-options">
                                    {sizes.map(size => (
                                        <button
                                            key={size}
                                            className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="modal-accords">
                                <h4>Main Accords</h4>
                                <div className="accords-list">
                                    {product.accords && product.accords.length > 0 ? (
                                        product.accords.map((accord, index) => (
                                            <span key={index} className="accord-tag">{accord}</span>
                                        ))
                                    ) : (
                                        // Default accords if none provided
                                        <>
                                            <span className="accord-tag">Woody</span>
                                            <span className="accord-tag">Amber</span>
                                            <span className="accord-tag">Spicy</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    className="btn btn-primary modal-add-btn"
                                    onClick={handleAddToCart}
                                    style={{
                                        flex: 1,
                                        opacity: product.in_stock === false ? 0.5 : 1,
                                        cursor: product.in_stock === false ? 'not-allowed' : 'pointer',
                                        background: product.in_stock === false ? '#333' : undefined
                                    }}
                                    disabled={product.in_stock === false}
                                >
                                    {product.in_stock === false ? 'Out of Stock' : <><Plus size={20} /> Add to Cart</>}
                                </button>
                                <button
                                    className="btn btn-outline"
                                    onClick={() => onAddToWishlist && onAddToWishlist(product)}
                                    title="Save for Later"
                                    style={{ padding: '0 1rem' }}
                                >
                                    <Heart size={24} fill={wishlistItems?.some(item => item.id === product.id) ? 'var(--color-gold)' : 'none'} />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ProductDetailModal;
