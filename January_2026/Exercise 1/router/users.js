const express = require('express');
const router = express.Router();
const bookstoreDB = require('../src/bookstore.db.js');
const { handleError, handleSuccess, validateFields, findById, findIndexById } = require('../utils/helpers.js');

// Login endpoint
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;
    const error = validateFields({ username, password }, ['username', 'password']);
    if (error) return handleError(res, 400, error);

    const user = bookstoreDB.users.find(u => u.username === username && u.password === password);
    if (!user) return handleError(res, 401, 'Invalid username or password');

    handleSuccess(res, { 
      user: { id: user.id, Fullname: user.Fullname, email: user.email, username: user.username } 
    }, 'Login successful');
  } catch (error) {
    handleError(res, 500, 'Server error during login', error);
  }
});

// Get all users
router.get('/', (req, res) => {
  try {
    handleSuccess(res, { users: bookstoreDB.users }, 'Users retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

// Get user profile
router.get('/profile/:userId', (req, res) => {
  try {
    const user = findById(bookstoreDB.users, req.params.userId);
    if (!user) return handleError(res, 404, 'User not found');
    handleSuccess(res, { 
      user: { id: user.id, Fullname: user.Fullname, email: user.email, username: user.username } 
    }, 'Profile retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

// Get user's payments
router.get('/payments/:userId', (req, res) => {
  try {
    const payments = bookstoreDB.Payment.filter(p => p.userId === parseInt(req.params.userId));
    handleSuccess(res, { payments }, 'Payments retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

// Add new user
router.post('/add', (req, res) => {
  try {
    const { Fullname, email, username, password } = req.body;
    const error = validateFields(req.body, ['Fullname', 'email', 'username', 'password']);
    if (error) return handleError(res, 400, error);

    if (bookstoreDB.users.find(u => u.username === username)) 
      return handleError(res, 400, 'Username already exists');
    if (bookstoreDB.users.find(u => u.email === email)) 
      return handleError(res, 400, 'Email already exists');

    const newUser = { id: bookstoreDB.users.length + 1, Fullname, email, username, password };
    bookstoreDB.users.push(newUser);
    handleSuccess(res, { user: newUser }, 'User added successfully', 201);
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

// Edit user
router.put('/edit/:userId', (req, res) => {
  try {
    const user = findById(bookstoreDB.users, req.params.userId);
    if (!user) return handleError(res, 404, 'User not found');

    const { Fullname, email, username, password } = req.body;
    
    if (username && username !== user.username && bookstoreDB.users.find(u => u.username === username))
      return handleError(res, 400, 'Username already exists');
    if (email && email !== user.email && bookstoreDB.users.find(u => u.email === email))
      return handleError(res, 400, 'Email already exists');

    if (Fullname) user.Fullname = Fullname;
    if (email) user.email = email;
    if (username) user.username = username;
    if (password) user.password = password;

    handleSuccess(res, { user }, 'User updated successfully');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

// Delete user
router.delete('/delete/:userId', (req, res) => {
  try {
    const index = findIndexById(bookstoreDB.users, req.params.userId);
    if (index === -1) return handleError(res, 404, 'User not found');

    const deletedUser = bookstoreDB.users.splice(index, 1);
    handleSuccess(res, { user: deletedUser[0] }, 'User deleted successfully');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

// Payment endpoint
router.post('/payment', (req, res) => {
  try {
    const { userId, amount, bookId, paymentMethod } = req.body;
    const error = validateFields(req.body, ['userId', 'amount', 'bookId', 'paymentMethod']);
    if (error) return handleError(res, 400, error);
    if (amount <= 0) return handleError(res, 400, 'Amount must be greater than 0');

    const user = findById(bookstoreDB.users, userId);
    if (!user) return handleError(res, 404, 'User not found');

    const book = findById(bookstoreDB.books, bookId);
    if (!book) return handleError(res, 404, 'Book not found');
    if (book.Quantity_in_stock <= 0) return handleError(res, 400, 'Book is out of stock');

    const payment = {
      id: bookstoreDB.Payment.length + 1,
      userId, bookId, amount, paymentMethod,
      status: 'completed',
      timestamp: new Date(),
      userName: user.Fullname,
      bookName: book.Bookname
    };

    bookstoreDB.Payment.push(payment);
    book.Quantity_in_stock -= 1;
    handleSuccess(res, { payment }, 'Payment successful');
  } catch (error) {
    handleError(res, 500, 'Server error during payment', error);
  }
});

module.exports = router;
