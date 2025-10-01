const express = require('express');
const app = express();
const port = 3000;

app.get('/add', (req, res) => {
    res.send('Sum is: ' + (parseInt(req.query.num1) + parseInt(req.query.num2)));
});//http://localhost:3000/add?num1=5&num2=10

app.get('subtract', (req, res) => {
    res.send('Difference is: ' + (parseInt(req.query.num1) - parseInt(req.query.num2)));
});//http://localhost:3000/subtract?num1=10&num2=5

app.get('/multiply/:num1/:num2', (req, res) => {
    res.send('Product is: ' + (parseInt(req.params.num1) * parseInt(req.params.num2)));
});//http://localhost:3000/multiply/5/10

app.get('/divide/:num1/:num2', (req, res) => {
    const num1 = parseInt(req.params.num1);
    const num2 = parseInt(req.params.num2);
    if (num2 === 0) {
        res.send('Division by zero error');
    } else {
        res.send('Quotient is: ' + (num1 / num2));
    }
});//http://localhost:3000/divide/10/2

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});