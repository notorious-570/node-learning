const express = require('express');
const bodyParser = require('body-parser');
const app = express;
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post('/registration', (req, res) => {
    const data = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.email,
    }
    registration.push(data);
    res.send("User Registered!!")
})

const registration = [{}];

app.get('/login/:email/:password', () => {
    res.send(registration)
})

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});