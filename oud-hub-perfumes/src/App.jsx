import { useState, useCallback, useEffect, useMemo, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

// Lazy load Route components
const Checkout = lazy(() => import('./Checkout'));
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const MyOrders = lazy(() => import('./pages/MyOrders'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
import ThreeBackground from './components/ThreeBackground';
import './index.css';

import ProductDetailModal from './components/ProductDetailModal';
import SearchOverlay from './components/SearchOverlay';
import ToastNotification from './components/ToastNotification';
import VideoCard from './components/VideoCard';
// Removed static import
// import { allProducts } from './data/products';

// Home Component (The main page content)
const Home = ({ products, addToCart, onProductClick, addToWishlist, wishlistItems }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(12); // Initial load count

  // Reset visible count when category changes
  useEffect(() => {
    setVisibleCount(12);
  }, [selectedCategory]);

  // Use the passed products prop instead of static allProducts
  const filteredProducts = useMemo(() => {
    return selectedCategory === 'All'
      ? products
      : products.filter(product => product.category === selectedCategory);
  }, [products, selectedCategory]);

  const trendingProducts = useMemo(() => {
    return products.filter(p => [1203, 1204, 1205].includes(p.id));
  }, [products]);

  return (
    <>
      <Helmet>
        <title>OUD HUB PERFUMES | Luxury Fragrances & Oud</title>
        <meta name="description" content="Discover the finest collection of French, Italian, Middle Eastern, and Indian perfumes. Shop luxury oud, floral, and woody fragrances at OUD HUB PERFUMES." />
        <meta name="keywords" content="perfume, oud, luxury fragrance, cologne, scent, buy perfume online" />
      </Helmet>
      <Hero />

      <main>
        {/* Campaigns / Video Advertisements Section - MOVED UP */}
        <section className="section container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Cinematic Campaigns</h2>
            <p className="text-gray">Experience the essence of OUD HUB PERFUMES in motion.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            justifyItems: 'center'
          }}>
            <VideoCard src="/Perfume_Advertisement_Generation.mp4" title="New Collection Launch" />
            <VideoCard src="/Perfume_Dark_rebel.mp4" title="Dark Rebel" />
            <VideoCard src="/Akoya_gissa.mp4" title="Akoya Gissa" />
          </div>
        </section>

        {/* Special Offer Highlight Section - Luxury Redesign */}
        <section className="section" style={{ backgroundColor: 'var(--color-black)', padding: '6rem 0', position: 'relative' }}>
          {/* Background Ambient Light */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at 50% 50%, rgba(30, 30, 30, 1) 0%, rgba(0, 0, 0, 1) 100%)',
            zIndex: 0
          }}></div>

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="luxury-offer-card">
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                alignItems: 'center',
                gap: '3rem'
              }}>
                {/* Image Side */}
                <div style={{ position: 'relative', textAlign: 'center' }}>
                  <div className="glow-effect"></div>
                  <img
                    src="/offer_bottles.png"
                    alt="Luxury Perfume Bundle"
                    style={{
                      width: '100%',
                      maxWidth: '450px',
                      display: 'block',
                      margin: '0 auto',
                      filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6)) contrast(1.1)'
                    }}
                  />
                </div>

                {/* Content Side */}
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ color: 'var(--color-gold)', letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    Exclusive Offer
                  </h4>
                  <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', fontFamily: 'serif', lineHeight: '1' }} className="gold-text-gradient">
                    The Royal Collection
                  </h2>
                  <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem', lineHeight: '1.6', maxWidth: '500px' }}>
                    Curate your personal olfactory signature. Select any three masterpieces from our collection for a single, privileged price.
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                    <div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--color-gray)', marginBottom: '0.5rem' }}>BUNDLE PRICE</p>
                      <p style={{ fontSize: '2.5rem', color: 'var(--color-white)', fontWeight: '300' }}>
                        ₹1190 <span style={{ fontSize: '1rem', opacity: 0.5 }}>/ 3 items</span>
                      </p>
                    </div>
                    <div style={{ width: '1px', height: '50px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--color-gray)', marginBottom: '0.5rem' }}>USE CODE</p>
                      <div className="coupon-box-minimal">
                        PERFUME3
                      </div>
                    </div>
                  </div>

                  <a href="#shop" className="btn btn-primary" style={{
                    padding: '1.2rem 3.5rem',
                    fontSize: '1rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    backgroundColor: 'transparent',
                    border: '1px solid var(--color-gold)',
                    color: 'var(--color-gold)'
                  }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-gold)';
                      e.currentTarget.style.color = 'black';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--color-gold)';
                    }}
                  >
                    Shop The Collection
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trending / Popular Perfumes Section - NEW */}
        <section className="section container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="fade-in text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)', letterSpacing: '2px' }}>Most Selling</h2>
            <p className="text-gray slide-up" style={{ animationDelay: '0.2s', fontSize: '1.2rem', fontStyle: 'italic', letterSpacing: '1px' }}>Curated masterpieces. The definitive choice of our most distinguished clientele.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '2rem',
            justifyContent: 'center'
          }}>
            {/* Selecting specific popular items: 501, 502 */}
            {trendingProducts.map((product, index) => (
              <div
                key={product.id}
                onClick={() => onProductClick(product)}
                className="slide-up"
                style={{
                  animationDelay: `${0.2 + (index * 0.1)}s`,
                  cursor: 'pointer'
                }}
              >
                <ProductCard
                  product={product}
                  onAddToCart={addToCart}
                  addToWishlist={addToWishlist}
                  wishlistItems={wishlistItems}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Perfume Types Section - MOVED DOWN */}
        <section className="section" style={{ backgroundColor: 'var(--color-black-soft)' }}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Global Fragrance Journey</h2>
              <p className="text-gray">Select a region to explore its signature scents.</p>
            </div>
            <div style={{
              display: 'flex',
              flexWrap: 'nowrap',
              overflowX: 'auto',
              justifyContent: 'flex-start',
              gap: '1rem',
              textAlign: 'center',
              paddingBottom: '0.5rem'
            }}>
              {['All', 'French Perfumes', 'Middle Eastern Perfumes', 'Arabic Perfumes', 'French Attar', 'Middle Eastern Attar', 'Arabic Attar'].map((type) => (
                <div key={type} style={{
                  padding: '2rem',
                  backgroundColor: selectedCategory === type ? 'rgba(226, 169, 149, 0.1)' : 'transparent',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                  className="perfume-type-card"
                  onClick={() => setSelectedCategory(type)}
                >
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--color-gold)' }}>
                    {type === 'All' ? 'Show All' : type}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured / Filtered Collection Section */}
        <section className="section container" id="shop">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
              {selectedCategory === 'All' ? 'Featured Collection' : selectedCategory}
            </h2>
            <p className="text-gray" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-gray)' }}>
              {selectedCategory === 'All'
                ? 'Explore our most exclusive scents, hand-picked for their unique character.'
                : `Discover the finest ${selectedCategory} curated just for you.`}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {filteredProducts.slice(0, visibleCount).map(product => (
              <div key={product.id} onClick={() => onProductClick(product)}>
                <ProductCard
                  product={product}
                  onAddToCart={addToCart}
                  addToWishlist={addToWishlist}
                  wishlistItems={wishlistItems}
                />
              </div>
            ))}
          </div>

          {visibleCount < filteredProducts.length && (
            <div className="text-center" style={{ marginTop: '3rem' }}>
              <button
                className="btn btn-outline"
                onClick={() => setVisibleCount(prev => prev + 12)}
                style={{ minWidth: '200px' }}
              >
                Load More
              </button>
            </div>
          )}
        </section>


        {/* Product Spotlight: Imperial Valley Gissah */}
        <section className="section container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
            backgroundColor: 'rgba(255,255,255,0.02)',
            padding: '3rem',
            borderRadius: '12px'
          }}>
            <div>
              <img
                src="/imperial_valley_perfume.png"
                alt="Imperial Valley Gissah"
                style={{ width: '100%', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
              />
            </div>
            <div>
              <span style={{ color: 'var(--color-gold)', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.9rem' }}>New Arrival</span>
              <h2 style={{ fontSize: '3rem', margin: '0.5rem 0', lineHeight: '1.1' }}>Imperial Valley</h2>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--color-gray)', marginBottom: '1.5rem', fontWeight: '400' }}>by Gissah</h3>

              <p style={{ color: 'var(--color-white)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                For Women and Men. An exquisite blend that captures the essence of luxury.
              </p>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-gold)', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.9rem' }}>Main Accords</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {['Oud', 'Aromatic', 'Leather', 'Fresh Spicy', 'Animalic', 'Amber', 'Musky', 'Citrus', 'Woody', 'Powdery'].map(accord => (
                    <span key={accord} style={{
                      padding: '0.4rem 1rem',
                      backgroundColor: 'rgba(212, 175, 55, 0.1)',
                      border: '1px solid var(--color-gold-dark)',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      color: 'var(--color-gold-light)'
                    }}>
                      {accord}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-white)' }}>₹600.00</span>
                <button
                  className="btn btn-primary"
                  onClick={() => addToCart({
                    id: 'imperial-valley',
                    name: 'Imperial Valley Gissah',
                    price: 600,
                    image: '/imperial_valley_perfume.png'
                  })}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </section>


        {/* About / Story Section Snippet */}
        <section className="section" style={{ backgroundColor: 'var(--color-black-soft)' }} id="about">
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '3rem',
              alignItems: 'center'
            }}>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop"
                  alt="Perfume making"
                  style={{ width: '100%', borderRadius: '8px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                />
              </div>
              <div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>The Art of <span className="text-gold">Oud</span></h2>
                <p style={{ color: 'var(--color-gray)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                  At Oud Hub, we believe that perfume is more than just a scent—it's a journey.
                  Our master perfumers blend traditional Middle Eastern methods with modern sophistication
                  to create fragrances that tell a story.
                </p>
                <p style={{ color: 'var(--color-gray)', marginBottom: '2rem', lineHeight: '1.8' }}>
                  Sourced from the finest agarwood trees, our oud is aged to perfection, ensuring
                  a rich, complex aroma that lingers and evolves throughout the day.
                </p>
                <a href="#about" className="btn btn-primary">Read Our Story</a>
              </div>
            </div>
          </div>
        </section>
      </main >
    </>
  );
};

function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Fetch Products Effect
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          console.error('Failed to fetch products');
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const addToCart = useCallback((product) => {
    if (product.in_stock === false) {
      showToast('Sorry, this item is out of stock.', 'error');
      return;
    }
    setCartItems(prev => {
      const newCart = [...prev, product];
      localStorage.setItem('cartItems', JSON.stringify(newCart));
      return newCart;
    });
    showToast(`${product.name} added to cart!`, 'success');
  }, [showToast]);

  const removeFromCart = useCallback((indexToRemove) => {
    setCartItems(prev => {
      const newCart = prev.filter((_, index) => index !== indexToRemove);
      localStorage.setItem('cartItems', JSON.stringify(newCart));
      return newCart;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  }, []);

  const addToWishlist = useCallback((product) => {
    if (wishlistItems.some(item => item.id === product.id)) {
      setWishlistItems(prev => prev.filter(item => item.id !== product.id));
      showToast(`${product.name} removed from wishlist.`, 'info');
    } else {
      setWishlistItems(prev => [...prev, product]);
      showToast(`${product.name} added to wishlist!`, 'success');
    }
  }, [wishlistItems, showToast]);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  const handleProductClick = useCallback((product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  }, []);

  return (
    <div className="app">
      {!isAdminRoute && (
        <Navbar
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          onSearchClick={() => setIsSearchOpen(true)}
        />
      )}

      {/* Global Premium Background */}
      {!isAdminRoute && <ThreeBackground />}

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onAddToCart={addToCart}
        onProductClick={handleProductClick}
        addToWishlist={addToWishlist}
        wishlistItems={wishlistItems}
      />

      <ProductDetailModal
        key={`${selectedProduct ? selectedProduct.id : 'empty'}-${isModalOpen}`}
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={addToCart}
        onAddToWishlist={addToWishlist}
        wishlistItems={wishlistItems}
      />

      <ToastNotification toasts={toasts} removeToast={removeToast} />

      <Suspense fallback={
        <div style={{
          height: '100vh',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'var(--color-black)'
        }}>
          <div style={{ color: 'var(--color-gold)' }}>Loading...</div>
        </div>
      }>
        <Routes>
          <Route path="/" element={<Home products={products} addToCart={addToCart} onProductClick={handleProductClick} addToWishlist={addToWishlist} wishlistItems={wishlistItems} />} />
          <Route path="/checkout" element={<Checkout cartItems={cartItems} removeFromCart={removeFromCart} showToast={showToast} clearCart={clearCart} />} />
          <Route path="/wishlist" element={<Wishlist wishlistItems={wishlistItems} removeFromWishlist={removeFromWishlist} addToCart={addToCart} />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </Suspense>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
