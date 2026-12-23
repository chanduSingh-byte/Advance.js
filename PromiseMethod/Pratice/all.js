// Promise.all() – Definition
// Definition: Promise.all() is a JavaScript method that executes multiple promises concurrently and returns their results when all promises are fulfilled.


// Rules
// 1. Accepts an array (iterable) of promises.
// 2. Executes promises concurrently.
// 3. Waits until all promises are fulfilled.
// 4. Returns results in the original array order.
// 5. If any one promise rejects, the entire Promise.all() rejects.
// 6. Use .then() / .catch() or async/await to handle results.
// 7. Does not automatically cancel other promises after rejection.


// Syntax
// const result = await Promise.all([
//     promise1,
//     promise2,
//     promise3
// ]);


// Remember: All succeed = Success. One fails = Rejection.






const p1 = Promise.resolve("Success");

const p2 = Promise.resolve("Successfully");

const p3 = new Promise((resolve, reject) => {

    let login = true;

    if (login === true) {
        resolve({
            message: "Login Successful",
            status: login
        });
    } else {
        reject({
            message: "Login Failed",
            status: login
        });
    }
});

Promise.all([p1, p2, p3])
    .then((res) => {
        console.log("All Results:", res);
    })
    .catch((err) => {
        console.log("Error:", err);
    });



//  with async & await

const getData = async () => {

    try {
        const result = await Promise.all([p1, p2, p3]);

        console.log("All Results:", result);

    } catch (error) {

        console.log("Error:", error);

    }
};

getData();






