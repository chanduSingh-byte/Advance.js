
console.log("1. Synchronous Start");

// ==================================
// 1. CALL STACK & SYNCHRONOUS CODE
// ==================================

function first() {
    console.log("2. First Function");

    second();
}

function second() {
    console.log("3. Second Function");
}

first();


// ==================================
// 2. WEB API - SETTIMEOUT
// ==================================

setTimeout(() => {
    console.log("4. SetTimeout Callback");
}, 0);


// ==================================
// 3. PROMISE EXECUTOR
// ==================================

const promise = new Promise((resolve, reject) => {

    console.log("5. Promise Executor");

    resolve("Promise Success");

});


// ==================================
// 4. PROMISE THEN - MICROTASK
// ==================================

promise.then((result) => {
    console.log("6.", result);
});


// ==================================
// 5. QUEUEMICROTASK
// ==================================

queueMicrotask(() => {
    console.log("7. Queue Microtask");
});


// ==================================
// 6. NESTED MICROTASK
// ==================================

Promise.resolve().then(() => {

    console.log("8. First Microtask");

    Promise.resolve().then(() => {
        console.log("9. Nested Microtask");
    });

});


// ==================================
// 7. ASYNC / AWAIT
// ==================================

async function asyncExample() {

    console.log("10. Async Start");

    await Promise.resolve();

    console.log("11. After Await");

}

asyncExample();


// ==================================
// 8. SETINTERVAL
// ==================================

let count = 0;

const interval = setInterval(() => {

    count++;

    console.log("12. Interval:", count);

    if (count === 2) {
        clearInterval(interval);
    }

}, 100);


// ==================================
// 9. FETCH - PROMISE BASED API
// ==================================

// Uncomment in browser to test

// fetch("https://jsonplaceholder.typicode.com/users/1")
//     .then(response => response.json())
//     .then(data => console.log("Fetch:", data.name))
//     .catch(error => console.log(error));



// ==================================
// 10. FINAL SYNCHRONOUS CODE
// ==================================

console.log("13. Synchronous End");
