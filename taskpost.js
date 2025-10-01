const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post('/add-book', (req, res) => {
    const data = {
        name: req.body.name,
        price: req.body.price,
        isRead: req.body.isRead
    }
    books.push(data);
    res.send(`Book added!`);
})

const books = [{ name: "Stoic Philosophies", price: 250, isRead: true }];

app.get('/books', (req, res) => {
    res.send(books);
});

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});