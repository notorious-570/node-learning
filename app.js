// let http = require('http');
// console.log("Hello!!");
// http.createServer(function (req, res) {
//     res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end('Hello 1!');
// }).listen(8080);

//Objects
const myInfo = {
    name: "Ronak",
    age: 25,
    gender: "Male"
}
console.log(myInfo.name)

const myFun = () => {
    console.log("arrow func")
}
myFun()

const arr = ["R", "O", "N", "A", "K"]
arr.forEach((n) => { console.log(`n ${n}`) })
arr.forEach((n, i) => { i == 0 ? console.log(`n1 ${n}`) : null })
//map function
arr.map((n) => { console.log(n) })
arr.map((n, i) => { i == 0 ? console.log(n) : null })
