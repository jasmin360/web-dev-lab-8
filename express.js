const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
});

let books = [
    {id: 1, title: 'hunger games', author: 'maria marie'},
    {id: 2, title: 'harry potter', author: 'jk'},
    {id: 3, title: 'lord of the rings', author: 'tolkien'},
    {id: 4, title: 'project hail mary', author: 'andy weir'},
]

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    books.forEach(book => {
        if (book.id === bookId) {
            res.json(book);
        }
    });
    //no book saaaaad
    res.statusCode = 404;
    res.send('not found');
});

app.post('/books', (req, res) => {
    const {title, author} = req.body;
    const newbook = {id: books.length, title, author};
    books.push(newbook);
    res.statusCode = 201;
    res.json(newbook);
});

app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    books = books.filter(book => book.id !== bookId);
    res.statusCode = 204;
    res.send();
});