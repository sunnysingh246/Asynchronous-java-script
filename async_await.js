function getdata() {
    return new Promise((resolve, reject) => {
        let success = true;
        if (success) {
            resolve("data mil gya");
        }
        else {
            reject("error aa gya");
        }
    });
}

getdata()
    .then((data) => {
        console.log("Data: ", data);
    })
    .catch((error) => {
        console.log("Error: ", data);
    })

    