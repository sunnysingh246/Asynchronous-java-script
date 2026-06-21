function myFunction(callback) {
    setTimeout(() => {
        const person = { name: "john", age: 23, job: "developer" }
        callback(person);
    }, 5000)
}
myFunction((data) => {
    console.log("person: ",data)
});