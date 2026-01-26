
require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 6000;

// Middleware - MUST come first
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routers with error handling
let usersRouter, bookRouter, saleRouter;

try {
  usersRouter = require('./router/users.js');
  console.log('✓ Users router loaded');
} catch (error) {
  console.error('✗ Error loading users router:', error.message);
  process.exit(1);
}

try {
  bookRouter = require('./router/book.js');
  console.log('✓ Book router loaded');
} catch (error) {
  console.error('✗ Error loading book router:', error.message);
  process.exit(1);
}

try {
  saleRouter = require('./router/sale.js');
  console.log('✓ Sale router loaded');
} catch (error) {
  console.error('✗ Error loading sale router:', error.message);
  process.exit(1);
}

// Routes
app.get('/', (req, res) => {
  res.send('Hello , Welcome!');
});

app.use('/api/users', usersRouter);

app.use('/api/books', bookRouter);

app.use('/api/sales', saleRouter);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}); 