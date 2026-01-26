const express = require('express');
const router = express.Router();
const bookstoreDB = require('../src/bookstore.db.js');
const { handleError, handleSuccess, validateFields, findById, findIndexById } = require('../utils/helpers.js');


router.get('/', (req, res) => {
  try {
    handleSuccess(res, { books: bookstoreDB.books }, 'Books retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.post('/add', (req, res) => {
  try {
    const { Bookname, Publishername, Publishing_date, price, Author, Quantity_in_stock, Genre, Bookcover } = req.body;
    const error = validateFields(req.body, ['Bookname', 'Publishername', 'price', 'Author', 'Genre']);
    if (error) return handleError(res, 400, error);

    const newBook = {
      id: bookstoreDB.books.length + 1,
      Bookname,
      Publishername,
      Bookcover: Bookcover || 'https://www.istockphoto.com/photo/cute-little-african-american-girl-looking-at-camera-gm1353379172-428495276',
      Publishing_date: Publishing_date || new Date().getFullYear(),
      price,
      Author,
      Quantity_in_stock: Quantity_in_stock || 1,
      Genre
    };

    bookstoreDB.books.push(newBook);
    handleSuccess(res, { book: newBook }, 'Book added successfully', 201);
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.get('/:bookId', (req, res) => {
  try {
    const book = findById(bookstoreDB.books, req.params.bookId);
    if (!book) return handleError(res, 404, 'Book not found');
    handleSuccess(res, { book }, 'Book retrieved');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.put('/edit/:bookId', (req, res) => {
  try {
    const book = findById(bookstoreDB.books, req.params.bookId);
    if (!book) return handleError(res, 404, 'Book not found');

    const { Bookname, Publishername, Publishing_date, price, Author, Quantity_in_stock, Genre, Bookcover } = req.body;
    
    if (Bookname) book.Bookname = Bookname;
    if (Publishername) book.Publishername = Publishername;
    if (Publishing_date) book.Publishing_date = Publishing_date;
    if (price) book.price = price;
    if (Author) book.Author = Author;
    if (Quantity_in_stock !== undefined) book.Quantity_in_stock = Quantity_in_stock;
    if (Genre) book.Genre = Genre;
    if (Bookcover) book.Bookcover = Bookcover;

    handleSuccess(res, { book }, 'Book updated successfully');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});


router.delete('/delete/:bookId', (req, res) => {
  try {
    const index = findIndexById(bookstoreDB.books, req.params.bookId);
    if (index === -1) return handleError(res, 404, 'Book not found');

    const deletedBook = bookstoreDB.books.splice(index, 1);
    handleSuccess(res, { book: deletedBook[0] }, 'Book deleted successfully');
  } catch (error) {
    handleError(res, 500, 'Server error', error);
  }
});

module.exports = router;
