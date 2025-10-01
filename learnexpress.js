const express = require('express')
const app = express()
const port = 3000

app.get('/hello', (req, res) => {
    res.send('Hello!!')
})

app.get('/greet-user', (req, res) => {
    res.send(`Hello ${req.query.name}!!`) //query(optional) parameter, accessed using ? in url .. if multiple params use & to separate eg. ?name=ronak&age=25
})//http://localhost:3000/greet-user?name=Ronak


app.get('/greet-new-user/:name/:age', (req, res) => {
    res.send(`Hello ${req.params.name} ${req.params.age} !!`) //path(mandatory) parameter, accessed using / in url .. if multiple params use / to separate eg. /greet-user/ronak/25
})//http://localhost:3000/greet-new-user/Ronak/25


app.get('/greet-user-with-language/:name', (req, res) => {
    const lang = req.query.lang;
    if (lang === 'hindi')
        res.send(`नमस्ते ${req.params.name}!!`);
    else if (lang === 'french')
        res.send(`Bonjour ${req.params.name}!!`);
    else if (lang === 'japanese')
        res.send(`こんにちは ${req.params.name}!!`);
    else
        res.send(`Hello ${req.params.name}!!`);
})//http://localhost:3000/greet-user-with-language/Ronak?lang=hindi


//always put this code at the end
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
})
