import { useState, useEffect, useRef, useMemo, useDeferredValue } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchProductRow from './SearchProductRow';
import './SearchOverlay.css';

const SearchOverlay = ({ isOpen, onClose, products, onProductClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    // React 19 / Concurrent Mode optimization:
    // deferredTerm updates at lower priority than the input, keeping typing smooth
    const deferredTerm = useDeferredValue(searchTerm);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            // Immediate focus for better ux
            requestAnimationFrame(() => inputRef.current.focus());
        }
    }, [isOpen]);

    const searchResults = useMemo(() => {
        if (!deferredTerm || deferredTerm.trim() === '') return [];

        const lowerTerm = deferredTerm.toLowerCase();
        // Limit to top 20 immediately to prevent massive array processing
        return products.filter(product =>
            product.name.toLowerCase().includes(lowerTerm) ||
            product.category.toLowerCase().includes(lowerTerm) ||
            (product.accords && product.accords.some(accord => accord.toLowerCase().includes(lowerTerm)))
        ).slice(0, 20);
    }, [deferredTerm, products]);

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="search-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }} // Faster transition
                >
                    <div className="search-header container">
                        <div className="search-input-wrapper">
                            <Search className="search-icon-large" size={32} />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                                spellCheck={false}
                            />
                        </div>
                        <button className="close-search-btn" onClick={onClose}>
                            <X size={32} />
                        </button>
                    </div>

                    <div className="search-results container">
                        <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '2rem' }}>
                            {searchResults.length > 0 ? (
                                searchResults.map(product => (
                                    <div key={product.id} onClick={() => {
                                        onProductClick(product);
                                        onClose();
                                    }}>
                                        <SearchProductRow product={product} />
                                    </div>
                                ))
                            ) : (
                                deferredTerm && (
                                    <div className="no-results">
                                        <p>No results for "{deferredTerm}"</p>
                                    </div>
                                )
                            )}

                            {!deferredTerm && (
                                <div className="search-suggestions">
                                    <h3>Quick Searches</h3>
                                    <div className="tags">
                                        {['Oud', 'Fresh', 'Musk', 'Floral'].map(tag => (
                                            <button key={tag} onClick={() => setSearchTerm(tag)}>
                                                {tag} <ArrowRight size={14} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SearchOverlay;
