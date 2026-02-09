import { Facebook, Instagram, Twitter, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-column">
                    <h3 className="footer-logo">OUD HUB PERFUMES</h3>
                    <p className="footer-text">
                        Crafting memories through the art of perfumery.
                        Discover the finest oud collections.
                    </p>
                    <p className="footer-address" style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-gray)' }}>
                        Shop no 1, building, hiranandani road,<br />
                        opp. Gundecha Hills, MHADA Colony 20,<br />
                        Powai, Mumbai, Maharashtra 400072
                    </p>
                    <a
                        href="https://www.google.com/maps/dir/?api=1&destination=Shop+no+1%2C+building%2C+hiranandani+road%2C+opp.+Gundecha+Hills%2C+MHADA+Colony+20%2C+Powai%2C+Mumbai%2C+Maharashtra+400072"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        style={{
                            marginTop: '1rem',
                            marginBottom: '1.5rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            fontSize: '0.9rem'
                        }}
                    >
                        <MapPin size={16} /> Get Directions
                    </a>
                    <div className="social-icons">
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="https://www.instagram.com/oudhubperfume?igsh=eWYza3YwZ3V6bmhw" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <ul className="footer-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#shop">Shop</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Newsletter</h4>
                    <p className="footer-text">Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email" required />
                        <button type="submit"><Mail size={18} /></button>
                    </form>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} OUD HUB PERFUMES. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
