const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false })); // for parsing application/x-www-form-urlencoded
app.use(bodyParser.json()); // for parsing application/json

app.post('/add-user', (req, res) => {
    const data = {
        name: req.body.name,
        age: req.body.age,
        email: req.body.email
    };
    users.push(data);

    res.send(`User added!`);
});//http://localhost:3000/add-user with body { "name": "xyz", "age": 25, "email": "xyz@example.com" }

const users = [{ name: "Ronak", age: 25, email: "ronak@example.com" }];

app.get('/users', (req, res) => {
    res.send(users);
});

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});