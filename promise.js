//<<<<<<<<<<<<  PROMISE  >>>>>>>>>>>>>

let checkEven = new Promise((resolve, reject) => {
    let number = 7;
    if (number % 2 === 0) resolve("even number");
    else reject("the number is odd !!!!");
})

checkEven
    .then((messsage) => console.log(messsage))
    .catch((error) => console.log(error))


//<<<<<<<<<<<<  EXAMPLE 02  >>>>>>>>>>>>>

let orderPizza = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Your pizza is delivered");
    }, 3000)
})
orderPizza
    .then((message) => console.log(message))