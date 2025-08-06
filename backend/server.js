const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json({ limit: '50mb' })); 

const config = {
  user: 'Hammi',
  password: 'StrongPassword123!',
  server: 'DESKTOP-L859JDJ',
  database: 'Ecomerce',
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

sql.connect(config)
  .then(() => console.log('Connected to SQL Server'))
  .catch(err => console.error('Connection error:', err));

app.get('/api/categories', async (req, res) => {
  try {
    const result = await sql.query`SELECT * FROM Categories`;
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send('Error fetching categories');
  }
});


app.get('/api/products', async (req, res) => {
  try {
    const result = await sql.query`SELECT * FROM Products`;
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send('Error fetching products');
  }
});

app.get('/api/products/category/:categoryId', async (req, res) => {
  try {
    const { categoryId } = req.params;
    const result = await sql.query`
      SELECT * FROM Products WHERE CategoryID = ${categoryId}
    `;
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send('Error fetching category products');
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { Name, Description, Price, Stock, ImageURL, CategoryID } = req.body;
    await sql.query`
      INSERT INTO Products (Name, Description, Price, Stock, ImageURL, CategoryID)
      VALUES (${Name}, ${Description}, ${Price}, ${Stock}, ${ImageURL}, ${CategoryID})
    `;
    res.send('Product added');
  } catch (err) {
    res.status(500).send('Error adding product');
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { Name, Description, Price, Stock, ImageURL, CategoryID } = req.body;
    await sql.query`
      UPDATE Products
      SET Name = ${Name}, Description = ${Description}, Price = ${Price},
          Stock = ${Stock}, ImageURL = ${ImageURL}, CategoryID = ${CategoryID}
      WHERE ProductID = ${id}
    `;
    res.send('Product updated');
  } catch (err) {
    res.status(500).send('Error updating product');
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await sql.query`
      DELETE FROM Products WHERE ProductID = ${id}
    `;
    res.send('Product deleted');
  } catch (err) {
    res.status(500).send('Error deleting product');
  }
});


app.post('/api/cart/add', async (req, res) => {
  const { customerId, productId, quantity } = req.body;

  try {
    const cartRes = await sql.query`
      SELECT CartID FROM Carts WHERE CustomerID = ${customerId}
    `;
    let cartId = cartRes.recordset[0]?.CartID;

    if (!cartId) {
      const newCart = await sql.query`
        INSERT INTO Carts (CustomerID) OUTPUT INSERTED.CartID VALUES (${customerId})
      `;
      cartId = newCart.recordset[0].CartID;
    }

    await sql.query`
      INSERT INTO CartItems (CartID, ProductID, Quantity)
      VALUES (${cartId}, ${productId}, ${quantity})
    `;

    res.send('Item added to cart');
  } catch (err) {
    res.status(500).send('Error adding to cart');
  }
});


app.delete('/api/cart/remove', async (req, res) => {
  const { customerId, productId } = req.body;

  try {
    const cartRes = await sql.query`
      SELECT CartID FROM Carts WHERE CustomerID = ${customerId}
    `;
    const cartId = cartRes.recordset[0]?.CartID;

    if (!cartId) return res.status(404).send('Cart not found');

    await sql.query`
      DELETE FROM CartItems
      WHERE CartID = ${cartId} AND ProductID = ${productId}
    `;

    res.send('Item removed from cart');
  } catch (err) {
    res.status(500).send('Error removing from cart');
  }
});

app.get('/api/cart/:customerId', async (req, res) => {
  const { customerId } = req.params;

  try {
    const result = await sql.query`
      SELECT p.ProductID, p.Name, p.Description, p.Price, p.ImageURL, ci.Quantity
      FROM Carts c
      JOIN CartItems ci ON c.CartID = ci.CartID
      JOIN Products p ON p.ProductID = ci.ProductID
      WHERE c.CustomerID = ${customerId}
    `;

    res.json(result.recordset);
  } catch (err) {
    res.status(500).send('Error fetching cart');
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
