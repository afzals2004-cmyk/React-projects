import { memo } from 'react';
import { Clock } from 'lucide-react';
import '../pages/MyOrders.css'; // Share styles

const OrderCard = memo(({ order }) => {
    return (
        <div className="order-card-optimized">
            <div className="order-header">
                <div className="order-date">
                    <Clock size={16} />
                    <span>{new Date(order.created_at).toLocaleDateString()}</span>
                </div>
                <div className={`order-status status-${order.status?.toLowerCase() || 'pending'}`}>
                    {order.status || 'Pending'}
                </div>
            </div>

            <div className="order-details-grid">
                <div className="order-items-list">
                    {order.items.map((item, i) => (
                        <div key={i} className="order-item-row">
                            <div className="item-image-small">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    loading="lazy"
                                    decoding="async"
                                    width="60"
                                    height="60"
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className="item-info">
                                <h4>{item.name}</h4>
                                <p className="item-meta">{item.size || '50ml'} • ₹{item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="order-meta-info">
                    <div className="meta-group">
                        <span className="label">Shipping To</span>
                        <p className="value address">{order.address}, {order.city} - {order.zip_code}</p>
                    </div>
                    <div className="meta-group total-group">
                        <span className="label">Total Amount</span>
                        <p className="value amount">₹{order.total_amount}</p>
                    </div>
                    {order.tracking_number && (
                        <div className="meta-group tracking-group">
                            <span className="label">Tracking Info</span>
                            <p className="value tracking">
                                <span className="courier">{order.courier_name}</span>
                                <span className="tracking-id">#{order.tracking_number}</span>
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .order-card-optimized {
                    background: rgba(20, 20, 20, 0.95); /* Solid for performance */
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                    will-change: transform; /* Hint for compositing */
                    contain: content; /* CSS Containment for perf */
                }
            `}</style>
        </div>
    );
});

export default OrderCard;
