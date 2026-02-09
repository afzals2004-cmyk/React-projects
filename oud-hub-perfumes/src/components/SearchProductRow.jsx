import { memo } from 'react';
import { ArrowRight } from 'lucide-react';

const SearchProductRow = memo(({ product }) => {
    return (
        <div className="search-product-row" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--color-glass-border)',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
            marginBottom: '1rem'
        }}>
            <img
                src={product.image}
                alt={product.name}
                style={{
                    width: '60px',
                    height: '60px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    filter: 'brightness(0.9)'
                }}
            />

            <div style={{ flex: 1 }}>
                <h4 style={{
                    color: 'var(--color-white)',
                    fontSize: '1.1rem',
                    margin: 0,
                    fontWeight: 500,
                    fontFamily: 'var(--font-serif)'
                }}>
                    {product.name}
                </h4>
                <div style={{
                    display: 'flex',
                    gap: '0.8rem',
                    marginTop: '0.3rem',
                    fontSize: '0.8rem',
                    color: 'var(--color-gray)'
                }}>
                    <span style={{ color: 'var(--color-gold)' }}>{product.category}</span>
                    <span>•</span>
                    <span>₹{product.price}</span>
                </div>
            </div>

            <div style={{
                color: 'var(--color-gold)',
                opacity: 0.7
            }}>
                <ArrowRight size={20} />
            </div>

            <style>{`
                .search-product-row:hover {
                    background: rgba(255, 255, 255, 0.06) !important;
                }
            `}</style>
        </div>
    );
});

export default SearchProductRow;
