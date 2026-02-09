const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const db = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { generateInvoicePDF } = require('./utils/invoiceGenerator');

const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

// Configure Email Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Helper: Email Template
const createOrderEmail = (order, items) => {
    const itemsList = items.map(item =>
        `<li>${item.name} - ₹${item.price} (Qty: 1)</li>`
    ).join('');

    return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <h2 style="color: #D4AF37; text-align: center;">New Order Received!</h2>
            <p><strong>Order ID:</strong> #${order.id}</p>
            <p><strong>Customer:</strong> ${order.full_name}</p>
            <p><strong>Email:</strong> ${order.email}</p>
            <p><strong>Phone:</strong> ${order.phone}</p>
            <p><strong>Address:</strong> ${order.address}, ${order.city} - ${order.zip_code}</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <h3>Order Details</h3>
            <ul>${itemsList}</ul>
            <p style="font-size: 1.2em; text-align: right;"><strong>Total: ₹${order.total_amount}</strong></p>
            <p><strong>Payment Method:</strong> ${order.source}</p>
            <p><strong>Payment ID:</strong> ${order.payment_id || 'N/A'}</p>
        </div>
    `;
};

// Helper: Shipping Email Template
const createShippingEmail = (order, tracking_number, courier_name) => {
    return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <h2 style="color: #D4AF37; text-align: center;">Your Order Has Shipped!</h2>
            <p>Dear ${order.full_name},</p>
            <p>Great news! Your order has left our store and is on its way to you.</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <p><strong>Order ID:</strong> #${order.id}</p>
                <p><strong>Courier:</strong> ${courier_name}</p>
                <p><strong>Tracking Number:</strong> ${tracking_number}</p>
            </div>
            <p>You can track your shipment using the tracking number above.</p>
            <p>Thank you for shopping with OUD HUB PERFUMES.</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 0.9em; color: #777; text-align: center;">Need help? Reply to this email.</p>
        </div>
    `;
};

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('Oud Hub Perfumes API is running');
});

// Register User
app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Please provide all required fields' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }

    try {
        // Check if user already exists
        const [existingUsers] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const [result] = await db.execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ error: 'Failed to register user' });
    }
});

// Login User
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Please provide email and password' });
    }

    try {
        // Check if user exists
        const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        const user = users[0];

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        // Generate JWT
        const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'secret_key', {
            expiresIn: '1h'
        });

        res.json({ message: 'Login successful', token, user: { id: user.id, username: user.username, email: user.email } });
    } catch (error) {
        console.error('Error logging in:', error);
        res.status(500).json({ error: 'Failed to login' });
    }
});

// Create a new order
app.post('/api/orders', async (req, res) => {
    const { full_name, email, phone, address, city, zip_code, total_amount, items, source, payment_id } = req.body;

    // For In-Store orders, some fields might be optional or default
    const orderSource = source || 'Online';
    const customerName = full_name || 'Walk-in Customer';
    const customerEmail = email || 'N/A';
    const customerPhone = phone || 'N/A';
    const customerAddress = address || 'In-Store';
    const customerCity = city || 'N/A';
    const customerZip = zip_code || 'N/A';

    if (!total_amount) {
        return res.status(400).json({ error: 'Please provide total amount' });
    }

    try {
        const [result] = await db.execute(
            'INSERT INTO orders (full_name, email, phone, address, city, zip_code, total_amount, items, source, status, is_viewed, payment_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [customerName, customerEmail, customerPhone, customerAddress, customerCity, customerZip, total_amount, JSON.stringify(items), orderSource, 'Pending', false, payment_id || null]
        );

        res.status(201).json({ message: 'Order placed successfully', orderId: result.insertId });

        // Send Email Notification to Admin
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {

            // 1. Send Email to Admin
            if (process.env.ADMIN_EMAIL) {
                const adminMailOptions = {
                    from: process.env.EMAIL_USER,
                    to: process.env.ADMIN_EMAIL,
                    subject: `New Order #${result.insertId} from ${customerName}`,
                    html: createOrderEmail(
                        { id: result.insertId, full_name: customerName, email: customerEmail, phone: customerPhone, address: customerAddress, city: customerCity, zip_code: customerZip, total_amount, source: orderSource, payment_id: payment_id },
                        items
                    )
                };
                transporter.sendMail(adminMailOptions, (err, info) => {
                    if (err) console.error('Error sending admin email:', err);
                    else console.log('Admin notification email sent');
                });
            }

            // Customer email is now sent when status is updated to 'Processing'

        } else {
            console.log('Skipping email notification: Missing email credentials in .env');
        }
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Failed to place order' });
    }
});

// Mark order as viewed
app.put('/api/orders/:id/viewed', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE orders SET is_viewed = TRUE WHERE id = ?', [id]);
        res.json({ message: 'Order marked as viewed' });
    } catch (error) {
        console.error('Error marking order as viewed:', error);
        res.status(500).json({ error: 'Failed to mark order as viewed' });
    }
});

// Get all orders (for Admin Dashboard)
app.get('/api/orders', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// Get orders for a specific user
app.get('/api/orders/user/:email', async (req, res) => {
    const { email } = req.params;
    console.log(`Fetching orders for email: '${email}'`); // Debug log
    try {
        const [rows] = await db.query('SELECT * FROM orders WHERE email = ? ORDER BY created_at DESC', [email]);
        console.log(`Found ${rows.length} orders for ${email}`); // Debug log
        res.json(rows);
    } catch (error) {
        console.error('Error fetching user orders:', error);
        res.status(500).json({ error: 'Failed to fetch user orders' });
    }
});

// Update order status and send shipping email
app.put('/api/orders/:id/status', async (req, res) => {
    const { status, tracking_number, courier_name } = req.body;
    const { id } = req.params;

    try {
        // Fetch current status to check for transitions
        const [currentOrders] = await db.query('SELECT status FROM orders WHERE id = ?', [id]);
        if (currentOrders.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }
        const oldStatus = currentOrders[0].status;

        // 1. Update the status
        let query = 'UPDATE orders SET status = ?';
        let params = [status];

        if (status === 'Shipped' && tracking_number && courier_name) {
            query += ', tracking_number = ?, courier_name = ?';
            params.push(tracking_number, courier_name);
        }

        query += ' WHERE id = ?';
        params.push(id);

        await db.query(query, params);

        // 2. Send Shipping Confirmation Email if status is 'Shipped'
        if (status === 'Shipped' && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            // Fetch order details to get customer email
            const [orders] = await db.query('SELECT * FROM orders WHERE id = ?', [id]);

            if (orders.length > 0) {
                const order = orders[0];
                if (order.email && order.email !== 'N/A' && order.email.includes('@')) {
                    const mailOptions = {
                        from: process.env.EMAIL_USER,
                        to: order.email,
                        subject: `Your Order #${id} has Shipped!`,
                        html: createShippingEmail(order, tracking_number || 'N/A', courier_name || 'N/A')
                    };

                    transporter.sendMail(mailOptions, (err, info) => {
                        if (err) console.error('Error sending shipping email:', err);
                        else console.log(`Shipping email sent to ${order.email}`);
                    });
                }
            }
        }

        // 3. Send Order Confirmation Email if status changes from 'Pending' to 'Processing'
        if (oldStatus === 'Pending' && status === 'Processing' && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            const [orders] = await db.query('SELECT * FROM orders WHERE id = ?', [id]);

            if (orders.length > 0) {
                const order = orders[0];
                if (order.email && order.email !== 'N/A' && order.email.includes('@')) {
                    // Re-construct items array (stored as JSON string in DB)
                    let items = [];
                    try {
                        items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
                    } catch (e) {
                        console.error('Error parsing order items for email:', e);
                    }

                    // Generate PDF Invoice
                    let pdfBuffer;
                    try {
                        pdfBuffer = await generateInvoicePDF(
                            { ...order, status: 'Processing' }, // Ensure status is passed as Processing
                            items
                        );
                    } catch (pdfErr) {
                        console.error('Error generating PDF invoice:', pdfErr);
                    }

                    const customerMailOptions = {
                        from: process.env.EMAIL_USER,
                        to: order.email,
                        subject: `Order Confirmation - Order #${order.id}`,
                        html: createOrderEmail(order, items),
                        attachments: pdfBuffer ? [
                            {
                                filename: `invoice_${order.id}.pdf`,
                                content: pdfBuffer,
                                contentType: 'application/pdf'
                            }
                        ] : []
                    };
                    transporter.sendMail(customerMailOptions, (err, info) => {
                        if (err) console.error('Error sending customer confirmation email:', err);
                        else console.log('Customer confirmation email sent to:', order.email);
                    });
                }
            }
        }

        res.json({ message: 'Order status updated successfully' });
    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({ error: 'Failed to update status' });
    }
});

const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder'
});

// Create Razorpay Order
app.post('/api/payment/create-order', async (req, res) => {
    const { amount, currency = 'INR' } = req.body;

    const options = {
        amount: Math.round(amount * 100), // Amount in paise
        currency,
        receipt: `receipt_${Date.now()}`
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error('Error creating Razorpay order:', error);
        res.status(500).json({ error: 'Failed to create payment order' });
    }
});

// Verify Payment
app.post('/api/payment/verify', async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder')
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        res.json({ status: 'success', message: 'Payment verified' });
    } else {
        res.status(400).json({ error: 'Invalid signature' });
    }
});

// --- Product Routes ---

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products');
        const products = rows.map(product => ({
            ...product,
            accords: typeof product.accords === 'string' ? JSON.parse(product.accords) : product.accords,
            in_stock: Boolean(product.in_stock)
        }));
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Update product stock status
app.put('/api/products/:id/stock', async (req, res) => {
    const { id } = req.params;
    const { in_stock } = req.body;

    try {
        await db.query('UPDATE products SET in_stock = ? WHERE id = ?', [in_stock, id]);
        res.json({ message: 'Product stock updated successfully' });
    } catch (error) {
        console.error('Error updating product stock:', error);
        res.status(500).json({ error: 'Failed to update stock' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
