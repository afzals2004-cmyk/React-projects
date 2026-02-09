import { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import OrderCard from '../components/OrderCard';
import ThreeBackground from '../components/ThreeBackground';
import ThreeText from '../components/ThreeText';
import './MyOrders.css';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Force scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const user = localStorage.getItem('user');
        if (!user) {
            navigate('/login');
            return;
        }

        const parsedUser = JSON.parse(user);
        const fetchOrders = async () => {
            try {
                console.log('Fetching orders for user:', parsedUser.email); // Debug log
                const response = await fetch(`http://localhost:5000/api/orders/user/${encodeURIComponent(parsedUser.email)}`);
                if (response.ok) {
                    const data = await response.json();
                    console.log('Orders received:', data); // Debug log

                    // Safely parse items if they are strings
                    const parsedOrders = data.map(order => ({
                        ...order,
                        items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items
                    }));

                    setOrders(parsedOrders);
                } else {
                    console.error('Failed to fetch orders, status:', response.status);
                }
            } catch (error) {
                console.error('Error fetching orders:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [navigate]);

    const [visibleCount, setVisibleCount] = useState(5);

    return (
        <div className="my-orders-page">
            <Helmet>
                <title>My Orders | OUD HUB PERFUMES</title>
            </Helmet>
            <div className="container section">
                <ThreeBackground />
                <div className="orders-header">
                    <ThreeText text="My Orders" />
                    <p>Track and manage your purchase history</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="btn btn-outline"
                        style={{ marginTop: '1rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                    >
                        Refresh Orders
                    </button>
                    {/* Featured Section - Static Image/Text instead of 3D */}
                    <div style={{ margin: '2rem 0', display: 'flex', justifyContent: 'center' }}>
                        <div className="w-full max-w-lg bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                            <div style={{ width: '100%' }}>
                                <h3 className="text-xl font-bold text-amber-500 mb-2 text-center tracking-wider">PURE ESSENCE</h3>
                                <div className="h-48 flex items-center justify-center">
                                    <p className="text-4xl">✨</p>
                                </div>
                                <p className="text-white/60 text-sm text-center mt-2">Premium Collection</p>
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-state">Loading your orders...</div>
                ) : orders.length > 0 ? (
                    <div className="orders-list">
                        {orders.slice(0, visibleCount).map((order) => (
                            <div key={order.id} className="transition-transform hover:scale-[1.01] duration-300">
                                <OrderCard order={order} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-orders">
                        <ShoppingBag size={48} />
                        <h2>No orders yet</h2>
                        <p>Start exploring our collection to make your first purchase.</p>
                        <Link to="/" className="btn btn-primary">Start Shopping</Link>
                    </div>
                )}

                {/* Load More Button */}
                {!loading && orders.length > visibleCount && (
                    <div className="text-center" style={{ marginTop: '2rem' }}>
                        <button
                            className="btn btn-outline"
                            onClick={() => setVisibleCount(prev => prev + 5)}
                        >
                            Load More
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;
