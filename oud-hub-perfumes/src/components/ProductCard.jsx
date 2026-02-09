import { memo } from 'react';
import { Plus, Heart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = memo(({ product, onAddToCart, addToWishlist, wishlistItems }) => {
    const handleAddToCart = (e) => {
        e.stopPropagation(); // Prevent parent click event (modal open)
        if (onAddToCart) {
            // Default to 50ml when adding from card
            onAddToCart({
                ...product,
                size: '50ml',
                name: `${product.name} (50ml)`,
                originalId: product.id,
                id: `${product.id}-50ml`
            });
        }
    };

    const handleAddToWishlist = (e) => {
        e.stopPropagation();
        if (addToWishlist) {
            addToWishlist(product);
        }
    };

    const isInWishlist = wishlistItems?.some(item => item.id === product.id);

    return (
        <div className={`product-card ${product.in_stock === false ? 'out-of-stock' : ''}`}>
            <div className="product-image-container">
                <img
                    src={product.image}
                    alt={`${product.name} - ${product.category}`}
                    loading="lazy"
                    width="300"
                    height="300"
                    className="product-image"
                    style={{
                        opacity: product.in_stock === false ? 0.6 : 1,
                        aspectRatio: '1/1',
                        objectFit: 'cover'
                    }}
                />

                {product.in_stock === false && (
                    <div className="out-of-stock-badge">OUT OF STOCK</div>
                )}

                <button
                    className="wishlist-btn"
                    onClick={handleAddToWishlist}
                    aria-label="Add to Wishlist"
                    style={{ color: isInWishlist ? 'red' : 'white' }}
                >
                    <Heart size={20} fill={isInWishlist ? 'red' : 'none'} />
                </button>

                <button
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                    aria-label="Add to Cart"
                    disabled={product.in_stock === false}
                    style={{
                        opacity: product.in_stock === false ? 0.5 : 1,
                        cursor: product.in_stock === false ? 'not-allowed' : 'pointer',
                        background: product.in_stock === false ? '#333' : undefined
                    }}
                >
                    {product.in_stock === false ? 'Out of Stock' : <><Plus size={20} /> Add to Cart</>}
                </button>
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <div className="product-price">₹{product.price}</div>
            </div>

            <style>{`
                .out-of-stock-badge {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(0, 0, 0, 0.7);
                    color: white;
                    padding: 0.5rem 1rem;
                    border: 1px solid white;
                    font-weight: bold;
                    z-index: 10;
                    white-space: nowrap;
                }
            `}</style>
        </div>
    );
});

export default ProductCard;
