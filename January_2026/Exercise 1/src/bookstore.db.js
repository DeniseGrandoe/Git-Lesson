const bookstoreDB = {
    users: [
        { id: 1, Fullname: 'Leela Koenig', email: 'leela@example.com', username: 'leelakoenig', password: '12345' },
        { id: 2, Fullname: 'Peter Brown', email: 'peter@example.com', username: 'peter', password: '12345' },
        { id: 3, Fullname: 'James Kamara', email: 'james@example.com', username: 'james', password: 'se12345'}
    ],
    books: [
        { id: 1, Bookname: 'This child will be great', Publishername: 'Longjohn ', Bookcover: 'https://www.istockphoto.com/photo/cute-little-african-american-girl-looking-at-camera-gm1353379172-428495276', Publishing_date: 2000, price: 10.99, Author:'Ellen Johnson Sirleaf', Quantity_in_stock: 5, Genre:  'Autobiography' },
        { id: 2, Bookname: 'To Kill a Mockingbird', Publishername: 'Harper Lee', Bookcover: 'https://www.istockphoto.com/photo/cute-little-african-american-girl-looking-at-camera-gm1353379172-428495276', Publishing_date: 1960, price: 8.99, Author:'Harper Lee', Quantity_in_stock: 3, Genre:  'Fiction' },
        { id: 3, Bookname: '1984', Publishername: 'George Orwell', Bookcover: 'https://www.istockphoto.com/photo/cute-little-african-american-girl-looking-at-camera-gm1353379172-428495276', Publishing_date: 1949, price: 9.99, Author:'George Orwell', Quantity_in_stock: 4, Genre:  'Dystopian' },
        { id: 4, Bookname: 'Pride and Prejudice', Publishername: 'Jane Austen', Bookcover: 'https://www.istockphoto.com/photo/cute-little-african-american-girl-looking-at-camera-gm1353379172-428495276', Publishing_date: 1813, price: 7.99, Author:'Jane Austen', Quantity_in_stock: 2, Genre:  'Romance' },
        { id: 5, Bookname: 'The Catcher in the Rye', Publishername: 'J.D. Salinger', Bookcover: 'https://www.istockphoto.com/photo/cute-little-african-american-girl-looking-at-camera-gm1353379172-428495276', Publishing_date: 1951, price: 9.99, Author:'J.D. Salinger', Quantity_in_stock: 3, Genre:  'Fiction' }
    ],
    Payment: []
};

module.exports = bookstoreDB;


