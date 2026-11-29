require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true });
// import express and mysql
const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
// to read json data from request body
app.use(express.json()); 

let pool;

// 1. Connect to MySQL and create database and tables
async function initDB() {
    // connect to mysql (default XAMPP settings)
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '' 
    });

    // create database if not exists
    const database = process.env.DB_NAME || 'store_db';
    try {
        await connection.query('CREATE DATABASE IF NOT EXISTS ??', [database]);
    } finally {
        await connection.end();
    }
    
    // connect to our new database
    pool = mysql.createPool({
        host: process.env.DB_HOST || '127.0.0.1',
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database
    });

    // create Suppliers table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS Suppliers (
            SupplierID INT AUTO_INCREMENT PRIMARY KEY,
            SupplierName TEXT,
            ContactNumber TEXT
        )
    `);

    // create Products table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS Products (
            ProductID INT AUTO_INCREMENT PRIMARY KEY,
            ProductName TEXT,
            Price DECIMAL(10, 2),
            StockQuantity INT,
            SupplierID INT,
            FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
        )
    `);

    // create Sales table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS Sales (
            SaleID INT AUTO_INCREMENT PRIMARY KEY,
            ProductID INT,
            QuantitySold INT,
            SaleDate DATE,
            FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
        )
    `);

    console.log("Database and tables are ready!");
}


// --- 2. Products CRUD Endpoints ---

// create a new product
app.post('/products', async (req, res) => {
    const { name, price, stock, supplierId } = req.body;
    await pool.query('INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)', [name, price, stock, supplierId]);
    res.json({ message: "Product created successfully" });
});

// get all products
app.get('/products', async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM Products');
    res.json(rows);
});

// get product by ID
app.get('/products/:id', async (req, res) => {
    const productId = req.params.id;
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductID = ?', [productId]);
    
    if (rows.length === 0) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(rows[0]);
});

// update product
app.put('/products/:id', async (req, res) => {
    const productId = req.params.id;
    const { name, price, stock, supplierId } = req.body;
    const [result] = await pool.query('UPDATE Products SET ProductName = COALESCE(?, ProductName), Price = COALESCE(?, Price), StockQuantity = COALESCE(?, StockQuantity), SupplierID = COALESCE(?, SupplierID) WHERE ProductID = ?', [name ?? null, price ?? null, stock ?? null, supplierId ?? null, productId]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: "Product updated successfully" });
});

// delete product
app.delete('/products/:id', async (req, res) => {
    const productId = req.params.id;
    const [result] = await pool.query('DELETE FROM Products WHERE ProductID = ?', [productId]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: "Product deleted successfully" });
});


// --- 3. Suppliers CRUD Endpoints ---

// create a new supplier
app.post('/suppliers', async (req, res) => {
    const { name, phone } = req.body;
    await pool.query('INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)', [name, phone]);
    res.json({ message: "Supplier created successfully" });
});

// get all suppliers
app.get('/suppliers', async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM Suppliers');
    res.json(rows);
});

// update supplier
app.put('/suppliers/:id', async (req, res) => {
    const supplierId = req.params.id;
    const { name, phone } = req.body;
    const [result] = await pool.query('UPDATE Suppliers SET SupplierName = COALESCE(?, SupplierName), ContactNumber = COALESCE(?, ContactNumber) WHERE SupplierID = ?', [name ?? null, phone ?? null, supplierId]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Supplier not found' });
    res.json({ message: "Supplier updated successfully" });
});

// delete supplier
app.delete('/suppliers/:id', async (req, res) => {
    const supplierId = req.params.id;
    const [result] = await pool.query('DELETE FROM Suppliers WHERE SupplierID = ?', [supplierId]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Supplier not found' });
    res.json({ message: "Supplier deleted successfully" });
});


// --- 4. Sales Endpoints ---

// record a new sale
app.post('/sales', async (req, res) => {
    const { productId, quantity, date } = req.body;
    await pool.query('INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)', [productId, quantity, date]);
    res.json({ message: "Sale recorded successfully" });
});

// get all sales
app.get('/sales', async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM Sales');
    res.json(rows);
});

// get sales for a specific product
app.get('/sales/product/:id', async (req, res) => {
    const productId = req.params.id;
    const [rows] = await pool.query('SELECT * FROM Sales WHERE ProductID = ?', [productId]);
    res.json(rows);
});


// --- 5. Database Modifications ---

// apply table modifications
app.post('/db-modify', async (req, res) => {
    await pool.query('ALTER TABLE Products ADD COLUMN Category TEXT');
    await pool.query('ALTER TABLE Products DROP COLUMN Category');
    await pool.query('ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)');
    await pool.query('ALTER TABLE Products MODIFY ProductName TEXT NOT NULL');
    res.json({ message: "Database modifications applied successfully" });
});


// Task 5: Run each change separately.
app.post('/db/products/category', async (req, res) => {
    await pool.query('ALTER TABLE Products ADD COLUMN Category TEXT');
    res.json({ message: 'Category added' });
});
app.delete('/db/products/category', async (req, res) => {
    await pool.query('ALTER TABLE Products DROP COLUMN Category');
    res.json({ message: 'Category removed' });
});
app.patch('/db/suppliers/contact-number', async (req, res) => {
    await pool.query('ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)');
    res.json({ message: 'ContactNumber changed' });
});
app.patch('/db/products/name-required', async (req, res) => {
    await pool.query('ALTER TABLE Products MODIFY ProductName TEXT NOT NULL');
    res.json({ message: 'ProductName is required' });
});

// --- 6, 7, 8. Insert Initial Data & Updates ---

// insert required data
app.post('/insert-data', async (req, res) => {
    // add supplier
    await pool.query("INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES ('FreshFoods', '01001234567')");
    
    // get the new supplier ID
    const [suppliers] = await pool.query("SELECT SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods'");
    const sid = suppliers[0].SupplierID;

    // insert products
    await pool.query("INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES ('Milk', 15.00, 50, ?)", [sid]);
    await pool.query("INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES ('Bread', 10.00, 30, ?)", [sid]);
    await pool.query("INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES ('Eggs', 20.00, 40, ?)", [sid]);

    // get milk ID for sale
    const [milk] = await pool.query("SELECT ProductID FROM Products WHERE ProductName = 'Milk'");
    
    // add sale record
    await pool.query("INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, 2, '2025-05-20')", [milk[0].ProductID]);

    res.json({ message: "Initial data inserted successfully" });
});

// update bread price
app.patch('/update-bread', async (req, res) => {
    await pool.query("UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'");
    res.json({ message: "Bread price updated to 25.00" });
});

// delete eggs
app.delete('/delete-eggs', async (req, res) => {
    await pool.query("DELETE FROM Products WHERE ProductName = 'Eggs'");
    res.json({ message: "Eggs product deleted" });
});


// --- 9 to 13. Reporting Endpoints ---

// 9. total quantity sold for each product
app.get('/reports/total-sold', async (req, res) => {
    const [rows] = await pool.query('SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalSold FROM Products p LEFT JOIN Sales s ON p.ProductID = s.ProductID GROUP BY p.ProductID, p.ProductName');
    res.json(rows);
});

// 10. product with highest stock
app.get('/reports/highest-stock', async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1');
    res.json(rows[0]);
});

// 11. suppliers starting with 'F'
app.get('/reports/suppliers-f', async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'");
    res.json(rows);
});

// 12. products never sold
app.get('/reports/never-sold', async (req, res) => {
    const [rows] = await pool.query('SELECT p.* FROM Products p WHERE NOT EXISTS (SELECT 1 FROM Sales s WHERE s.ProductID = p.ProductID)');
    res.json(rows);
});

// 13. get all sales with product name (JOIN)
app.get('/reports/sales-join', async (req, res) => {
    const [rows] = await pool.query(`
        SELECT p.ProductName, s.QuantitySold, s.SaleDate 
        FROM Sales s 
        JOIN Products p ON s.ProductID = p.ProductID
    `);
    res.json(rows);
});


// 14, 15, 16. The permissions queries are in permissions.sql.

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, req, res, next) => {
    const status = ['ER_ROW_IS_REFERENCED_2', 'ER_NO_REFERENCED_ROW_2', 'ER_DUP_ENTRY'].includes(error.code) ? 409 : 400;
    res.status(status).json({ message: error.sqlMessage || error.message });
});

async function start() {
    await initDB();
    const port = Number(process.env.PORT || 3004);
    return app.listen(port, () => console.log(`Server is running on port ${port}!`));
}
if (require.main === module) start().catch(error => { console.error(error.message); process.exit(1); });
module.exports = { app, start, closeDB: () => pool.end() };
