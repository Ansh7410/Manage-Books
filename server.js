const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


let books = [];
let idCounter = 1;

// GET all books
app.get('/books', (req, res) => {
    res.json(books);
});

// POST a new book
app.post('/books', (req, res) => {
    const { title, author } = req.body;
    const newBook = { id: idCounter++, title, author };
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT update book by id
app.put('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    book.title = title;
    book.author = author;
    res.json(book);
});

// DELETE book by id
app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    books = books.filter(b => b.id !== bookId);
    res.json({ message: 'Book deleted successfully' });
});

// 🚀 Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
