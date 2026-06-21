let promise = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve("kaam ho gya");
    }
    else {
        reject("error aa gya");
    }

});

//////////////

function getdata() {
    return promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("data mil gya")
        }, 4000)
    })
}
getdata()
    .then((data) => {
        console.log(data)
    })
    .catch((error) => {
        console.log("error ", error)
    })