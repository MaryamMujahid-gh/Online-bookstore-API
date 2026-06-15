const express = require('express');
const app = express();

const Book = require('./model/book.model'); // FIXED

app.use(express.json());

app.post('/books', async (req, res) => {
    try {
        const book = new Book({
            title: req.body.title,
            author: req.body.author,
            genre: req.body.genre,
            price: req.body.price,
            publishedDate: req.body.publishedDate,
            inStock: req.body.inStock
        });

        await book.save();
        res.status(201).json({ message: 'Book created successfully', book });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/books', async (req, res) => {
    try {
        const books = await Book.find({
    
        });   
        res.json({ books });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/books/:id', async (req, res) => {
    await Book.deleteOne({ _id: req.params.id });
    res.json({ message: 'Book deleted' });
});

app.put('/books/:id', async (req, res) => {
    const book = await Book.findOne({ _id: req.params.id });

    book.title = req.body.title;    
    book.author = req.body.author;
    book.genre = req.body.genre;
    book.price = req.body.price;
    book.publishedDate = req.body.publishedDate;
    book.inStock = req.body.inStock;

    await book.save();
    res.json({ message: 'Book updated' });
});
module.exports = app;