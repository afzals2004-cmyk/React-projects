import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Search, User, LogOut, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ cartCount = 0, wishlistCount = 0, onSearchClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        };

        checkUser();
        window.addEventListener('storage', checkUser);

        // Also listen for a custom event for same-tab updates
        window.addEventListener('auth-change', checkUser);

        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setIsScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('storage', checkUser);
            window.removeEventListener('auth-change', checkUser);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        window.dispatchEvent(new Event('auth-change'));
        navigate('/');
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <div className="logo">
                    <Link to="/">OUD HUB PERFUMES</Link>
                </div>

                <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    <Link to="/" onClick={() => {
                        window.scrollTo(0, 0);
                        setIsMobileMenuOpen(false);
                    }}>Home</Link>
                    <a href="/#shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</a>
                    <a href="/#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                    <Link to="/checkout" onClick={() => setIsMobileMenuOpen(false)}>Checkout</Link>
                </div>

                <div className="nav-actions">
                    <div className="nav-search-bar" onClick={onSearchClick}>
                        <Search size={18} />
                        <span>Search...</span>
                    </div>

                    {user ? (
                        <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span className="user-greeting" style={{ color: 'var(--color-gold)', fontSize: '0.9rem' }}>
                                Hi, {user.username}
                            </span>
                            <Link to="/my-orders" className="nav-link" style={{ fontSize: '0.9rem', color: 'var(--color-white)' }}>My Orders</Link>
                            <button onClick={handleLogout} className="cart-btn" aria-label="Logout" title="Logout">
                                <LogOut size={24} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="cart-btn" aria-label="Login" title="Login">
                            <User size={24} />
                        </Link>
                    )}

                    <Link to="/wishlist" className="cart-btn" aria-label="Wishlist">
                        <Heart size={24} />
                        {wishlistCount > 0 && <span className="cart-count">{wishlistCount}</span>}
                    </Link>

                    <Link to="/checkout" className="cart-btn" aria-label="Cart">
                        <ShoppingCart size={24} />
                        <span className="cart-count">{cartCount}</span>
                    </Link>
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
