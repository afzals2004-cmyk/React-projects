import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// ... imports
import { Package, DollarSign, Users, LogOut, TrendingUp, ShoppingBag, Search, Calendar, Filter, Box } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]); // New state for products
    const [loading, setLoading] = useState(true);
    const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'products'

    // ... existing states
    const [activeTab, setActiveTab] = useState('online');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMonth, setSelectedMonth] = useState('');
    const [showRecordSaleModal, setShowRecordSaleModal] = useState(false);
    const [newSale, setNewSale] = useState({
        customerName: '',
        items: []
    });
    const [currentItem, setCurrentItem] = useState({
        productName: '',
        price: '',
        quantity: 1
    });

    const [showShippingModal, setShowShippingModal] = useState(false);
    const [shippingData, setShippingData] = useState({
        orderId: null,
        trackingNumber: '',
        courierName: ''
    });

    const navigate = useNavigate();

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            navigate('/admin');
            return;
        }

        fetchOrders();
        fetchProducts(); // Fetch products on load
    }, [navigate]);

    const fetchOrders = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/orders');
            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    // New: Fetch Products
    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    // New: Toggle Stock Status
    const toggleStock = async (productId, currentStatus) => {
        try {
            const newStatus = !currentStatus;
            const response = await fetch(`http://localhost:5000/api/products/${productId}/stock`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ in_stock: newStatus })
            });

            if (response.ok) {
                setProducts(products.map(p =>
                    p.id === productId ? { ...p, in_stock: newStatus } : p
                ));
            } else {
                alert('Failed to update stock status');
            }
        } catch (error) {
            console.error('Error updating stock:', error);
            alert('Error updating stock');
        }
    };

    // ... existing functions (initiateStatusUpdate, handleStatusUpdate, etc.)
    const initiateStatusUpdate = (orderId, newStatus) => {
        if (newStatus === 'Shipped') {
            setShippingData({ ...shippingData, orderId, trackingNumber: '', courierName: '' });
            setShowShippingModal(true);
        } else {
            handleStatusUpdate(orderId, newStatus);
        }
    };

    const handleStatusUpdate = async (orderId, newStatus, trackingInfo = {}) => {
        try {
            const body = { status: newStatus, ...trackingInfo };

            const response = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (response.ok) {
                setOrders(orders.map(order =>
                    order.id === orderId ? { ...order, status: newStatus, ...trackingInfo } : order
                ));
                if (newStatus === 'Shipped') {
                    setShowShippingModal(false);
                }
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Error updating status');
        }
    };

    const submitShippingDetails = () => {
        if (!shippingData.trackingNumber || !shippingData.courierName) {
            alert('Please enter both Tracking Number and Courier Name');
            return;
        }
        handleStatusUpdate(shippingData.orderId, 'Shipped', {
            tracking_number: shippingData.trackingNumber,
            courier_name: shippingData.courierName
        });
    };

    const handleAddItem = (e) => {
        e.preventDefault();
        if (!currentItem.productName || !currentItem.price || !currentItem.quantity) {
            alert('Please fill in all product details');
            return;
        }

        setNewSale(prev => ({
            ...prev,
            items: [...prev.items, {
                name: currentItem.productName,
                price: parseFloat(currentItem.price),
                quantity: parseInt(currentItem.quantity)
            }]
        }));

        setCurrentItem({ productName: '', price: '', quantity: 1 });
    };

    const handleRemoveItem = (index) => {
        setNewSale(prev => ({
            ...prev,
            items: prev.items.filter((_, i) => i !== index)
        }));
    };

    const handleRecordSale = async () => {
        if (newSale.items.length === 0) {
            alert('Please add at least one item');
            return;
        }

        try {
            const totalAmount = newSale.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            const saleData = {
                full_name: newSale.customerName || 'Walk-in Customer',
                email: 'instore@oudhub.com',
                address: 'In-Store Pickup',
                city: 'Local',
                zip_code: '00000',
                total_amount: totalAmount,
                items: newSale.items,
                source: 'In-Store'
            };

            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(saleData)
            });

            if (response.ok) {
                alert('Sale recorded successfully!');
                setShowRecordSaleModal(false);
                setNewSale({ customerName: '', items: [] });
                setCurrentItem({ productName: '', price: '', quantity: 1 });
                fetchOrders(); // Refresh data
            } else {
                alert('Failed to record sale');
            }
        } catch (error) {
            console.error('Error recording sale:', error);
            alert('Error recording sale');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/admin');
    };

    const totalRevenue = orders.reduce((acc, order) => acc + parseFloat(order.total_amount), 0);
    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Calculate Sales Trend (Last 6 Months)
    const salesData = useMemo(() => {
        const months = {};
        const today = new Date();

        // Initialize last 6 months
        for (let i = 5; i >= 0; i--) {
            const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const monthName = d.toLocaleString('default', { month: 'short' });
            months[monthName] = 0;
        }

        orders.forEach(order => {
            const date = new Date(order.created_at);
            const monthName = date.toLocaleString('default', { month: 'short' });
            if (Object.prototype.hasOwnProperty.call(months, monthName)) {
                months[monthName] += parseFloat(order.total_amount);
            }
        });

        return Object.entries(months).map(([month, value]) => ({ month, value }));
    }, [orders]);

    // Calculate Top Products
    const topProducts = useMemo(() => {
        const productStats = {};

        orders.forEach(order => {
            let items = [];
            try {
                items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
            } catch {
                console.error('Error parsing items for order', order.id);
            }

            if (Array.isArray(items)) {
                items.forEach(item => {
                    if (!productStats[item.name]) {
                        productStats[item.name] = { name: item.name, sales: 0, revenue: 0 };
                    }
                    productStats[item.name].sales += 1; // Assuming quantity 1 per item object for now
                    productStats[item.name].revenue += parseFloat(item.price);
                });
            }
        });

        return Object.values(productStats)
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 5);
    }, [orders]);

    const maxSales = Math.max(...salesData.map(d => d.value), 100);

    const tableContainerRef = useRef(null);
    const topScrollRef = useRef(null);
    const [tableWidth, setTableWidth] = useState(0);

    useEffect(() => {
        const syncScroll = (source, target) => {
            if (target.current && source.current) {
                target.current.scrollLeft = source.current.scrollLeft;
            }
        };

        const handleTableScroll = () => syncScroll(tableContainerRef, topScrollRef);
        const handleTopScroll = () => syncScroll(topScrollRef, tableContainerRef);

        const tableContainer = tableContainerRef.current;
        const topScroll = topScrollRef.current;

        if (tableContainer) {
            tableContainer.addEventListener('scroll', handleTableScroll);
            // Update width for top scrollbar
            const updateWidth = () => {
                if (tableContainer.firstElementChild) {
                    setTableWidth(tableContainer.firstElementChild.scrollWidth);
                }
            };
            updateWidth();
            window.addEventListener('resize', updateWidth);
            // Also update when orders change
            return () => {
                tableContainer.removeEventListener('scroll', handleTableScroll);
                window.removeEventListener('resize', updateWidth);
            };
        }

        if (topScroll) {
            topScroll.addEventListener('scroll', handleTopScroll);
            return () => topScroll.removeEventListener('scroll', handleTopScroll);
        }
    }, [orders, products, currentView, activeTab]);


    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            // Filter by Source
            const sourceMatch = activeTab === 'online'
                ? (!order.source || order.source === 'Online')
                : order.source === 'In-Store';

            // Filter by Search Term (Product Name or Customer Name)
            let searchMatch = true;
            if (searchTerm) {
                const term = searchTerm.toLowerCase();
                const customerMatch = order.full_name?.toLowerCase().includes(term);

                let productMatch = false;
                try {
                    const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
                    if (Array.isArray(items)) {
                        productMatch = items.some(item => item.name.toLowerCase().includes(term));
                    }
                } catch {
                    // Ignore parsing errors
                }

                searchMatch = customerMatch || productMatch;
            }

            // Filter by Month
            let monthMatch = true;
            if (selectedMonth) {
                const orderDate = new Date(order.created_at);
                const orderMonth = orderDate.toISOString().slice(0, 7); // YYYY-MM
                monthMatch = orderMonth === selectedMonth;
            }

            return sourceMatch && searchMatch && monthMatch;
        });
    }, [orders, activeTab, searchTerm, selectedMonth]);

    // Re-attach listeners to sync scroll when filteredOrders changes
    useEffect(() => {
        const tableContainer = tableContainerRef.current;
        const topScroll = topScrollRef.current;

        const handleTableScroll = () => {
            if (topScroll) topScroll.scrollLeft = tableContainer.scrollLeft;
        };
        const handleTopScroll = () => {
            if (tableContainer) tableContainer.scrollLeft = topScroll.scrollLeft;
        };

        if (tableContainer) tableContainer.addEventListener('scroll', handleTableScroll);
        if (topScroll) topScroll.addEventListener('scroll', handleTopScroll);

        // Update width
        if (tableContainer && tableContainer.firstElementChild) {
            setTableWidth(tableContainer.firstElementChild.scrollWidth);
        }

        return () => {
            if (tableContainer) tableContainer.removeEventListener('scroll', handleTableScroll);
            if (topScroll) topScroll.removeEventListener('scroll', handleTopScroll);
        };
    }, [filteredOrders, currentView]);

    const markAsViewed = async (orderId) => {
        try {
            await fetch(`http://localhost:5000/api/orders/${orderId}/viewed`, { method: 'PUT' });
            setOrders(orders.map(order =>
                order.id === orderId ? { ...order, is_viewed: 1 } : order
            ));
        } catch (error) {
            console.error('Error marking as viewed:', error);
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="admin-sidebar">
                <div className="sidebar-header">
                    <h2>Oud Hub Admin</h2>
                </div>
                <nav className="admin-nav">
                    <button
                        className={`sidebar-btn ${currentView === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        <TrendingUp size={20} /> Dashboard
                    </button>
                    <button
                        className={`sidebar-btn ${currentView === 'products' ? 'active' : ''}`}
                        onClick={() => setCurrentView('products')}
                    >
                        <Box size={20} /> Products
                    </button>

                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '1rem 0' }}></div>

                    <button
                        className="sidebar-btn"
                        onClick={() => setShowRecordSaleModal(true)}
                        style={{ color: 'var(--color-gold)' }}
                    >
                        <ShoppingBag size={20} /> Record Sale
                    </button>
                </nav>
                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={20} /> Logout
                </button>
            </div>

            <div className="admin-content">
                <header className="dashboard-header">
                    <h1>{currentView === 'dashboard' ? 'Dashboard Overview' : 'Product Management'}</h1>
                    <p className="dashboard-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </header>

                {currentView === 'dashboard' ? (
                    <>
                        <div className="stats-grid">
                            <motion.div className="stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                                <div className="stat-icon"><DollarSign size={24} /></div>
                                <div className="stat-info">
                                    <h3>Total Revenue</h3>
                                    <p>₹{totalRevenue.toFixed(2)}</p>
                                </div>
                            </motion.div>
                            <motion.div className="stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                                <div className="stat-icon"><Package size={24} /></div>
                                <div className="stat-info">
                                    <h3>Total Orders</h3>
                                    <p>{totalOrders}</p>
                                </div>
                            </motion.div>
                            <motion.div className="stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                                <div className="stat-icon"><TrendingUp size={24} /></div>
                                <div className="stat-info">
                                    <h3>Avg. Order Value</h3>
                                    <p>₹{averageOrderValue.toFixed(2)}</p>
                                </div>
                            </motion.div>
                        </div>

                        <div className="charts-section">
                            <motion.div className="chart-container" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                                <div className="section-header">
                                    <h2>Revenue Trend</h2>
                                </div>
                                <div className="sales-chart">
                                    {salesData.map((data, index) => (
                                        <div
                                            key={index}
                                            className="chart-bar"
                                            style={{ height: `${(data.value / maxSales) * 100}%` }}
                                        >
                                            <span>{data.month}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div className="top-products-container" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                                <div className="section-header">
                                    <h2>Top Products</h2>
                                </div>
                                <div className="top-products-list">
                                    {topProducts.map((product, index) => (
                                        <div key={index} className="top-product-item">
                                            <span className="product-rank">#{index + 1}</span>
                                            <div className="product-info-mini">
                                                <h4>{product.name}</h4>
                                                <span>{product.sales} sold</span>
                                            </div>
                                            <span className="product-sales">₹{product.revenue.toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        <div className="orders-section">
                            <div className="section-header">
                                <h2>Recent Orders</h2>
                                <div className="filter-container">
                                    <div className="input-wrapper">
                                        <Search size={18} />
                                        <input
                                            type="text"
                                            placeholder="Search product or customer..."
                                            className="search-input"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                    <div className="input-wrapper">
                                        <Calendar size={18} />
                                        <input
                                            type="month"
                                            className="month-input"
                                            value={selectedMonth}
                                            onChange={(e) => setSelectedMonth(e.target.value)}
                                        />
                                    </div>
                                    <div className="input-wrapper">
                                        <Filter size={18} />
                                        <select
                                            className="filter-dropdown"
                                            value={activeTab}
                                            onChange={(e) => setActiveTab(e.target.value)}
                                        >
                                            <option value="online">Online Orders</option>
                                            <option value="instore">In-Store Sales</option>
                                        </select>
                                    </div>
                                    {(searchTerm || selectedMonth) && (
                                        <button
                                            className="clear-filters-btn"
                                            onClick={() => {
                                                setSearchTerm('');
                                                setSelectedMonth('');
                                            }}
                                        >
                                            Clear Filters
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Top Scrollbar for Horizontal Scrolling */}
                            <div
                                className="top-scroll-container"
                                ref={topScrollRef}
                                style={{
                                    overflowX: 'auto',
                                    marginBottom: '5px',
                                    height: '20px',
                                    width: '100%'
                                }}
                            >
                                <div style={{ width: `${tableWidth}px`, height: '1px' }}></div>
                            </div>

                            <div className="table-container" ref={tableContainerRef}>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Payment ID</th>
                                            <th>Source</th>
                                            <th>Customer</th>
                                            <th>Shipping Address</th>
                                            <th>Items</th>
                                            <th>Date</th>
                                            <th>Total</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr><td colSpan="9" style={{ textAlign: 'center' }}>Loading...</td></tr>
                                        ) : filteredOrders.length === 0 ? (
                                            <tr><td colSpan="9" style={{ textAlign: 'center' }}>No {activeTab === 'online' ? 'online orders' : 'in-store sales'} found</td></tr>
                                        ) : (
                                            filteredOrders.map(order => (
                                                <tr
                                                    key={order.id}
                                                    className={!order.is_viewed ? 'order-row unread' : 'order-row'}
                                                    onClick={() => !order.is_viewed && markAsViewed(order.id)}
                                                >
                                                    <td>
                                                        #{order.id}
                                                        {!order.is_viewed && <span className="new-badge">NEW</span>}
                                                    </td>
                                                    <td>
                                                        <span style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: 'var(--color-gold)' }}>
                                                            {order.payment_id || '-'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className={`source-badge ${order.source === 'In-Store' ? 'instore' : 'online'}`}>
                                                            {order.source || 'Online'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="customer-cell">
                                                            <span className="customer-name">{order.full_name}</span>
                                                            <span className="customer-email">{order.email}</span>
                                                            {order.phone && <span className="customer-phone" style={{ fontSize: '0.8rem', color: 'var(--color-gray)', display: 'block' }}>{order.phone}</span>}
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="address-cell">
                                                            {order.source === 'In-Store' ? (
                                                                <span className="instore-label">In-Store Pickup</span>
                                                            ) : (
                                                                <>
                                                                    <span className="address-line">{order.address}</span>
                                                                    <span className="city-zip">{order.city}, {order.zip_code}</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="items-cell">
                                                            {(() => {
                                                                try {
                                                                    const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
                                                                    return (Array.isArray(items) ? items : []).map((item, idx) => (
                                                                        <div key={idx} className="order-item-row">
                                                                            <span>{item.name}</span>
                                                                            <span className="item-qty">x{item.quantity || 1}</span>
                                                                        </div>
                                                                    ));
                                                                } catch {
                                                                    return <span>Error loading items</span>;
                                                                }
                                                            })()}
                                                        </div>
                                                    </td>
                                                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                                                    <td>₹{parseFloat(order.total_amount).toFixed(2)}</td>
                                                    <td>
                                                        <select
                                                            className={`status-select ${order.status?.toLowerCase() || 'pending'}`}
                                                            value={order.status || 'Pending'}
                                                            onChange={(e) => initiateStatusUpdate(order.id, e.target.value)}
                                                        >
                                                            <option value="Pending">Pending</option>
                                                            <option value="Processing">Processing</option>
                                                            <option value="Shipped">Shipped</option>
                                                            <option value="Delivered">Delivered</option>
                                                            <option value="Cancelled">Cancelled</option>
                                                        </select>
                                                        {order.tracking_number && (
                                                            <div style={{ fontSize: '0.75rem', color: 'var(--color-gold)', marginTop: '0.2rem' }}>
                                                                {order.courier_name}: {order.tracking_number}
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="products-section">
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product.id}>
                                            <td>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                                                />
                                            </td>
                                            <td>{product.name}</td>
                                            <td>{product.category}</td>
                                            <td>₹{product.price}</td>
                                            <td>
                                                <label className="switch">
                                                    <input
                                                        type="checkbox"
                                                        checked={product.in_stock}
                                                        onChange={() => toggleStock(product.id, product.in_stock)}
                                                    />
                                                    <span className="slider"></span>
                                                </label>
                                                <span style={{ marginLeft: '10px', fontSize: '0.9rem', color: product.in_stock ? 'var(--color-gold)' : 'var(--color-gray)' }}>
                                                    {product.in_stock ? 'In Stock' : 'Out of Stock'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Record Sale Modal */}
            {showRecordSaleModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <div className="modal-header">
                            <h2>Record In-Store Sale</h2>
                            <button className="close-btn" onClick={() => setShowRecordSaleModal(false)}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label>Customer Name (Optional)</label>
                                <input
                                    type="text"
                                    value={newSale.customerName}
                                    onChange={(e) => setNewSale({ ...newSale, customerName: e.target.value })}
                                    placeholder="Walk-in Customer"
                                />
                            </div>

                            <div className="add-item-section" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--color-gold)' }}>Add Product</h3>
                                <div className="form-group">
                                    <label>Product Name</label>
                                    <input
                                        type="text"
                                        value={currentItem.productName}
                                        onChange={(e) => setCurrentItem({ ...currentItem, productName: e.target.value })}
                                        placeholder="e.g. Imperial Valley"
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Price (₹)</label>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={currentItem.price}
                                            onChange={(e) => setCurrentItem({ ...currentItem, price: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Quantity</label>
                                        <input
                                            type="number"
                                            min="1"
                                            value={currentItem.quantity}
                                            onChange={(e) => setCurrentItem({ ...currentItem, quantity: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <button type="button" onClick={handleAddItem} className="btn btn-outline" style={{ width: '100%', marginTop: '0.5rem' }}>
                                    + Add Item
                                </button>
                            </div>

                            {newSale.items.length > 0 && (
                                <div className="items-list" style={{ marginTop: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--color-white)' }}>Items in Cart</h3>
                                    <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                                        {newSale.items.map((item, index) => (
                                            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                                <div>
                                                    <span style={{ color: 'var(--color-white)', display: 'block' }}>{item.name}</span>
                                                    <span style={{ color: 'var(--color-gray)', fontSize: '0.8rem' }}>{item.quantity} x ₹{item.price.toFixed(2)}</span>
                                                </div>
                                                <button onClick={() => handleRemoveItem(index)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>×</button>
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ marginTop: '1rem', textAlign: 'right', fontWeight: 'bold', color: 'var(--color-gold)' }}>
                                        Total: ₹{newSale.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
                                    </div>
                                </div>
                            )}

                            <button onClick={handleRecordSale} className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                                Record Sale
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Shipping Details Modal */}
            {showShippingModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <div className="modal-header">
                            <h2>Enter Shipping Details</h2>
                            <button className="close-btn" onClick={() => setShowShippingModal(false)}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label>Courier Name</label>
                                <input
                                    type="text"
                                    value={shippingData.courierName}
                                    onChange={(e) => setShippingData({ ...shippingData, courierName: e.target.value })}
                                    placeholder="e.g. BlueDart, Delhivery"
                                />
                            </div>
                            <div className="form-group">
                                <label>Tracking Number</label>
                                <input
                                    type="text"
                                    value={shippingData.trackingNumber}
                                    onChange={(e) => setShippingData({ ...shippingData, trackingNumber: e.target.value })}
                                    placeholder="Enter tracking ID"
                                />
                            </div>
                            <button onClick={submitShippingDetails} className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                                Confirm Shipment
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


export default AdminDashboard;

// Force HMR update
