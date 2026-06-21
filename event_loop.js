console.log("start");
setTimeout(() => {
    console.log("inside setTimeout")
}, 2000);
console.log("end");


//<<<<< example 02 >>>>>>

console.log("START");
Promise.resolve().then(() => {
    console.log("Promise")
});

setTimeout(() => {
    console.log("Timeout")
}, 0);
console.log("End");