function myFunction() {
    return promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = { name: "john", age: 23, job: "developer" }
            resolve(user);
        }, 3000)
    })
}
myFunction()
    .then((data) => {
        console.log("DATA:", data)
    })

    .catch((error) => {
        console.log("Error:", error)
    })
