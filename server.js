const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

// 1. Create the MySQL database connection pool
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'dev_user',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecommerce_db'
});

// Test the database connection
db.connect((err) => {
  if (err) {
    console.error('❌ Error connecting to MySQL database:', err);
    return;
  }
  console.log('✅ Connected to MySQL database successfully!');
});

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Checkout API route (now saves to MySQL!)
app.post('/api/checkout', (req, res) => {
  const { cartItems, totalAmount } = req.body;

  console.log('--- NEW ORDER RECEIVED ---');
  console.log('Total Amount:', totalAmount);

  // 2. Insert the order into the MySQL database
  const query = 'INSERT INTO orders (total_amount) VALUES (?)';
  
  db.query(query, [totalAmount], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ success: false, message: 'Database save failed.' });
    }

    console.log(`✅ Order saved to MySQL with ID: ${result.insertId}`);

    // Send a success message back to the frontend
    res.json({ 
      success: true, 
      message: 'Order successfully processed and saved to database!' 
    });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running smoothly at http://localhost:${PORT}`);
});