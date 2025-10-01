//Promise for asynchronous operations

const equalityCheck = (a, b) => {
    return new Promise((resolve, reject) => {
        if (a == b) {
            resolve("Equal")
        }
        else {
            reject("Not Equal")
        }
    })
}
equalityCheck(10, 10).then((data) => {
    console.log(data)
}).catch((error) => {
    console.log(error)
})
equalityCheck(10, 5).then((data) => {
    console.log(data)
}).catch((error) => {
    console.log(error)
})