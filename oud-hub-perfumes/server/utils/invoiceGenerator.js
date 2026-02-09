const PDFDocument = require('pdfkit');

/**
 * Generates a PDF invoice for an order.
 * @param {Object} order - The order object.
 * @param {Array} items - The list of items in the order.
 * @returns {Promise<Buffer>} - Resolves with the PDF buffer.
 */
const generateInvoicePDF = (order, items) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50 });
            let buffers = [];

            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => {
                let pdfData = Buffer.concat(buffers);
                resolve(pdfData);
            });

            // --- Header ---
            doc
                .fillColor('#444444')
                .fontSize(20)
                .text('INVOICE', 50, 57)
                .fontSize(10)
                .text('Oud Hub Perfumes', 200, 50, { align: 'right' })
                .text('Your Address Line 1', 200, 65, { align: 'right' }) // Replace with actual business address if available
                .text('City, State, Zip', 200, 80, { align: 'right' })
                .moveDown();

            // --- Customer & Order Details ---
            doc
                .fillColor('#444444')
                .fontSize(20)
                .text('Bill To:', 50, 130);

            doc
                .fontSize(10)
                .text(order.full_name, 50, 160)
                .text(order.address, 50, 175)
                .text(`${order.city}, ${order.zip_code}`, 50, 190)
                .text(order.email, 50, 205)
                .moveDown();

            doc
                .fontSize(10)
                .text(`Invoice Number: #${order.id}`, 400, 160, { align: 'right' })
                .text(`Date: ${new Date().toLocaleDateString()}`, 400, 175, { align: 'right' })
                .text(`Order Status: ${order.status || 'Processed'}`, 400, 190, { align: 'right' })
                .text(`Payment: ${order.source}`, 400, 205, { align: 'right' })
                .moveDown();

            // --- Table Header ---
            const tableTop = 250;
            doc.font('Helvetica-Bold');
            generateTableRow(doc, tableTop, 'Item', 'Quantity', 'Unit Price', 'Total');
            generateHr(doc, tableTop + 20);
            doc.font('Helvetica');

            // --- Table Rows ---
            let i = 0;
            const itemsList = typeof items === 'string' ? JSON.parse(items) : items; // Handle if items is stringified

            itemsList.forEach((item, index) => {
                const position = tableTop + (index + 1) * 30;
                generateTableRow(
                    doc,
                    position,
                    item.name,
                    1, // Assuming qty 1 per item obj based on current data structure, adjust if qty is tracked
                    `Rs. ${item.price}`,
                    `Rs. ${item.price}`
                );
                generateHr(doc, position + 20);
                i = index + 1;
            });

            // --- Footer ---
            const subtotalPosition = tableTop + (i + 1) * 30;
            doc.font('Helvetica-Bold');
            generateTableRow(
                doc,
                subtotalPosition,
                '',
                '',
                'Total',
                `Rs. ${order.total_amount}`
            );

            doc
                .fontSize(10)
                .text(
                    'Thank you for your business. For any questions, please contact us at support@oudhub.com.',
                    50,
                    700,
                    { align: 'center', width: 500 }
                );

            doc.end();
        } catch (err) {
            reject(err);
        }
    });
};

function generateTableRow(doc, y, item, quantity, unitCost, lineTotal) {
    doc
        .fontSize(10)
        .text(item, 50, y)
        .text(quantity, 280, y, { width: 90, align: 'right' })
        .text(unitCost, 370, y, { width: 90, align: 'right' })
        .text(lineTotal, 0, y, { align: 'right' });
}

function generateHr(doc, y) {
    doc
        .strokeColor('#aaaaaa')
        .lineWidth(1)
        .moveTo(50, y)
        .lineTo(550, y)
        .stroke();
}

module.exports = { generateInvoicePDF };
