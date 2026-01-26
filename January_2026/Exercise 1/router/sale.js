const express = require('express');
const router = express.Router();
const bookstoreDB = require('../src/bookstore.db.js');
const { handleError, handleSuccess, validateFields, findById } = require('../utils/helpers.js');


router.get('/all', (req, res) => {
  try {
    handleSuccess(res, { totalPayments: bookstoreDB.Payment.length, payments: bookstoreDB.Payment }, 'Payments retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.get('/user/:userId', (req, res) => {
  try {
    const user = findById(bookstoreDB.users, req.params.userId);
    if (!user) return handleError(res, 404, 'User not found');

    const userPayments = bookstoreDB.Payment.filter(p => p.userId === parseInt(req.params.userId));
    handleSuccess(res, { userName: user.Fullname, totalPurchases: userPayments.length, payments: userPayments }, 'User payments retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.get('/book/:bookId', (req, res) => {
  try {
    const book = findById(bookstoreDB.books, req.params.bookId);
    if (!book) return handleError(res, 404, 'Book not found');

    const bookPayments = bookstoreDB.Payment.filter(p => p.bookId === parseInt(req.params.bookId));
    const totalRevenue = bookPayments.reduce((sum, p) => sum + p.amount, 0);
    handleSuccess(res, { bookName: book.Bookname, totalSales: bookPayments.length, totalRevenue, payments: bookPayments }, 'Book payments retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.post('/buy', (req, res) => {
  try {
    const { userId, bookId, paymentMethod } = req.body;
    const error = validateFields(req.body, ['userId', 'bookId', 'paymentMethod']);
    if (error) return handleError(res, 400, error);

    const user = findById(bookstoreDB.users, userId);
    if (!user) return handleError(res, 404, 'User not found');

    const book = findById(bookstoreDB.books, bookId);
    if (!book) return handleError(res, 404, 'Book not found');
    if (book.Quantity_in_stock <= 0) return handleError(res, 400, 'Book is out of stock');

    const payment = {
      id: bookstoreDB.Payment.length + 1,
      userId: parseInt(userId),
      bookId: parseInt(bookId),
      amount: book.price,
      paymentMethod,
      status: 'completed',
      timestamp: new Date(),
      userName: user.Fullname,
      userEmail: user.email,
      bookName: book.Bookname,
      bookAuthor: book.Author
    };

    bookstoreDB.Payment.push(payment);
    book.Quantity_in_stock -= 1;

    handleSuccess(res, { payment }, 'Payment successful - Book purchased');
  } catch (error) {
    handleError(res, 500, 'Server error during payment', error);
  }
});


router.get('/:paymentId', (req, res) => {
  try {
    const payment = bookstoreDB.Payment.find(p => p.id === parseInt(req.params.paymentId));
    if (!payment) return handleError(res, 404, 'Payment not found');
    handleSuccess(res, { payment }, 'Payment retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

module.exports = router;
