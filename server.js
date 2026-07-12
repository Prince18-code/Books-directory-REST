const express = require('express');
const fs = require('fs');
const cors = require('cors'); // Frontend-Backend connectivity ke liye

const app = express();
app.use(express.json());
app.use(cors()); // CORS enable kiya

const FILE_PATH = './books.json';

// Helper function: File se data read karne ke liye
const readData = () => {
    const data = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(data);
};

// Helper function: File me data write karne ke liye
const writeData = (data) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};

// [GET] Endpoint: Sabhi kitabein bhejo
app.get('/api/books', (req, res) => {
    const books = readData();
    res.json(books);
});

// [POST] Endpoint: Nayi kitab jodo
app.post('/api/books', (req, res) => {
    const books = readData();
    
    // Auto increment ID logic
    const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;
    
    const newBook = {
        id: newId,
        title: req.body.title,
        author: req.body.author
    };
    
    books.push(newBook);
    writeData(books);
    
    res.status(201).json(newBook);
});

// [DELETE] Endpoint: Id ke basis par kitab udao
app.delete('/api/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    let books = readData();
    
    books = books.filter(b => b.id !== bookId);
    writeData(books);
    
    res.json({ message: "Kitab delete ho gayi!" });
});

// Server ko port 3000 par chalao
app.listen(3000, () => {
    console.log("🚀 REST API Server running on http://localhost:3000");
});