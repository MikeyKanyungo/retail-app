// server.js
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'yourpassword',
    database: process.env.DB_NAME || 'RetailInventory',
    waitForConnections: true,
    connectionLimit: 10,
});

// ---------- Supplier endpoints ----------
app.get('/api/suppliers', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Supplier');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/suppliers', async (req, res) => {
    const { SupplierName, ContactPerson, Phone, Email, Address } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO Supplier (SupplierName, ContactPerson, Phone, Email, Address) VALUES (?, ?, ?, ?, ?)',
            [SupplierName, ContactPerson, Phone, Email, Address]
        );
        res.status(201).json({ SupplierID: result.insertId, ...req.body });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/suppliers/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { SupplierName, ContactPerson, Phone, Email, Address } = req.body;
    try {
        await pool.query(
            'UPDATE Supplier SET SupplierName=?, ContactPerson=?, Phone=?, Email=?, Address=? WHERE SupplierID=?',
            [SupplierName, ContactPerson, Phone, Email, Address, id]
        );
        res.json({ SupplierID: id, ...req.body });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/suppliers/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        await pool.query('DELETE FROM Supplier WHERE SupplierID=?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------- Product endpoints (with stock) ----------
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT p.*, s.SupplierName, st.QuantityOnHand, st.LastUpdated 
            FROM Product p
            LEFT JOIN Supplier s ON p.SupplierID = s.SupplierID
            LEFT JOIN Stock st ON p.ProductID = st.ProductID
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/products', async (req, res) => {
    const { ProductName, Category, UnitPrice, ReorderLevel, SupplierID, _initStock = 0 } = req.body;
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        const [prodResult] = await connection.query(
            'INSERT INTO Product (ProductName, Category, UnitPrice, ReorderLevel, SupplierID) VALUES (?, ?, ?, ?, ?)',
            [ProductName, Category, UnitPrice, ReorderLevel, SupplierID || null]
        );
        const newProductId = prodResult.insertId;
        await connection.query(
            'INSERT INTO Stock (ProductID, QuantityOnHand) VALUES (?, ?)',
            [newProductId, _initStock]
        );
        await connection.commit();
        res.status(201).json({ ProductID: newProductId });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

app.put('/api/products/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { ProductName, Category, UnitPrice, ReorderLevel, SupplierID } = req.body;
    try {
        await pool.query(
            'UPDATE Product SET ProductName=?, Category=?, UnitPrice=?, ReorderLevel=?, SupplierID=? WHERE ProductID=?',
            [ProductName, Category, UnitPrice, ReorderLevel, SupplierID || null, id]
        );
        res.json({ ProductID: id, ...req.body });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/products/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        // Stock will be deleted automatically due to ON DELETE CASCADE
        await pool.query('DELETE FROM Product WHERE ProductID=?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------- Stock update (restock) ----------
app.put('/api/stock/:productId', async (req, res) => {
    const productId = parseInt(req.params.productId);
    const { QuantityOnHand } = req.body;
    try {
        await pool.query(
            'UPDATE Stock SET QuantityOnHand = ? WHERE ProductID = ?',
            [QuantityOnHand, productId]
        );
        res.json({ ProductID: productId, QuantityOnHand });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------- Customer endpoints ----------
app.get('/api/customers', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Customer');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/customers', async (req, res) => {
    const { CustomerName, Phone, Email, Address } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO Customer (CustomerName, Phone, Email, Address) VALUES (?, ?, ?, ?)',
            [CustomerName, Phone, Email, Address]
        );
        res.status(201).json({ CustomerID: result.insertId, ...req.body });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/customers/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { CustomerName, Phone, Email, Address } = req.body;
    try {
        await pool.query(
            'UPDATE Customer SET CustomerName=?, Phone=?, Email=?, Address=? WHERE CustomerID=?',
            [CustomerName, Phone, Email, Address, id]
        );
        res.json({ CustomerID: id, ...req.body });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/customers/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        await pool.query('DELETE FROM Customer WHERE CustomerID=?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------- Sale endpoints (with stock deduction) ----------
app.get('/api/sales', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT s.*, c.CustomerName, p.ProductName 
            FROM Sale s
            LEFT JOIN Customer c ON s.CustomerID = c.CustomerID
            LEFT JOIN Product p ON s.ProductID = p.ProductID
            ORDER BY s.SaleDate DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/sales', async (req, res) => {
    const { CustomerID, ProductID, Quantity, PaymentMethod } = req.body;
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        // Get product price
        const [prodRows] = await connection.query(
            'SELECT UnitPrice FROM Product WHERE ProductID = ?',
            [ProductID]
        );
        if (prodRows.length === 0) throw new Error('Product not found');
        const unitPrice = prodRows[0].UnitPrice;
        const totalAmount = unitPrice * Quantity;

        // Check current stock
        const [stockRows] = await connection.query(
            'SELECT QuantityOnHand FROM Stock WHERE ProductID = ?',
            [ProductID]
        );
        const currentStock = stockRows[0]?.QuantityOnHand || 0;
        if (currentStock < Quantity) {
            throw new Error('Insufficient stock');
        }

        // Insert sale
        const [saleResult] = await connection.query(
            `INSERT INTO Sale (CustomerID, ProductID, Quantity, TotalAmount, PaymentMethod) 
             VALUES (?, ?, ?, ?, ?)`,
            [CustomerID || null, ProductID, Quantity, totalAmount, PaymentMethod || 'Cash']
        );

        // Deduct stock
        await connection.query(
            'UPDATE Stock SET QuantityOnHand = QuantityOnHand - ? WHERE ProductID = ?',
            [Quantity, ProductID]
        );

        await connection.commit();
        res.status(201).json({ SaleID: saleResult.insertId });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

app.delete('/api/sales/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        await pool.query('DELETE FROM Sale WHERE SaleID=?', [id]);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------- Start server ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});