const express = require('express');
const mysql = require('mysql2');

const app = express();
const PORT = process.env.PORT || 3000;

// Use a pool instead of a single connection for concurrent requests
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'dev_user',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecommerce_db',
  waitForConnections: true,
  connectionLimit: 10
});




app.use(express.json());
app.use(express.static(__dirname));

// List orders (read collection)
app.get('/api/orders', (req, res) => {
  db.query('SELECT id, total_amount, created_at FROM orders ORDER BY id DESC', (err, rows) => {
    if (err) {
      console.error('Database read error:', err);
      return res.status(500).json({ error: 'Failed to fetch orders' });
    }
    res.json({ data: rows });
  });
});





// Get a single order (read one)
app.get('/api/orders/:id', (req, res) => {
  const orderId = Number(req.params.id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return res.status(400).json({ error: 'Invalid order id' });
  }

  db.query('SELECT id, total_amount, items_json FROM orders WHERE id = ?', [orderId], (err, rows) => {
    if (err) {
      console.error('Database read error:', err);
      return res.status(500).json({ error: 'Failed to fetch order' });
    }
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ data: rows[0] });
  });
});




// Create an order (RESTful resource endpoint)
app.post('/api/orders', (req, res) => {
  const { cartItems, totalAmount } = req.body;

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return res.status(400).json({ error: 'cartItems must be a non-empty array' });
  }
  if (typeof totalAmount !== 'number' || Number.isNaN(totalAmount) || totalAmount <= 0) {
    return res.status(400).json({ error: 'totalAmount must be a positive number' });
  }

  const sql = 'INSERT INTO orders (total_amount, items_json) VALUES (?, ?)';
  db.query(sql, [totalAmount, JSON.stringify(cartItems)], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: 'Database save failed' });
    }

    const orderId = result.insertId;
    const createdOrder = {
      id: orderId,
      totalAmount,
      cartItems
    };

    if (process.env.EMAIL_API_KEY && process.env.OWNER_EMAIL) {
      const itemsText = cartItems
        .map((item) => `- ${item.title || item.name || 'Item'}: $${Number(item.price || 0).toFixed(2)}`)
        .join('\n');

      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.EMAIL_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
          to: process.env.OWNER_EMAIL,
          subject: `New Order #${orderId} — $${Number(totalAmount).toFixed(2)}`,
          text: `A new order was saved.\n\nOrder ID: ${orderId}\nTotal: $${Number(totalAmount).toFixed(2)}\n\nItems:\n${itemsText}`,
        }),
      })
        .then(async (emailRes) => {
          if (!emailRes.ok) {
            const errBody = await emailRes.text();
            console.error('Resend API error:', emailRes.status, errBody);
          }
        })
        .catch((emailErr) => console.error('Email request failed:', emailErr));
    }

    res.status(201)
      .location(`/api/orders/${orderId}`)
      .json({ data: createdOrder });
  });
});







// Optional: keep /api/checkout pointing to the same handler so old frontend calls don't break
app.post('/api/checkout', (req, res) => {
  req.url = '/api/orders';
  app._router.handle(req, res, () => {});
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});