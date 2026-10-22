# JavaScript Promises — Basic to Advanced

> A practical README for learning JavaScript Promises, Promise methods, chaining, `async/await`, error handling, and advanced patterns.

## Table of Contents

1. [Introduction](#1-introduction)
2. [Why Promises Are Needed](#2-why-promises-are-needed)
3. [Promise States](#3-promise-states)
4. [Creating a Promise](#4-creating-a-promise)
5. [`Promise.resolve()` and `Promise.reject()`](#5-promiseresolve-and-promisereject)
6. [`.then()`](#6-then)
7. [`.catch()`](#7-catch)
8. [`.finally()`](#8-finally)
9. [Promise Chaining](#9-promise-chaining)
10. [Error Propagation](#10-error-propagation)
11. [`async` and `await`](#11-async-and-await)
12. [Sequential vs Parallel Execution](#12-sequential-vs-parallel-execution)
13. [Promise Combinators](#13-promise-combinators)
14. [Event Loop and Microtasks](#14-event-loop-and-microtasks)
15. [Real-World Example: `fetch()`](#15-real-world-example-fetch)
16. [Rules and Common Mistakes](#16-rules-and-common-mistakes)
17. [Best Practices](#17-best-practices)
18. [Quick Revision Notes](#18-quick-revision-notes)
19. [Interview Questions](#19-interview-questions)
20. [Practice Questions](#20-practice-questions)

---

## 1. Introduction

A **Promise** is a JavaScript object that represents the eventual result of an operation. The result may be a success value or a failure reason.

Promises are commonly used for:

- Fetching data from APIs.
- Reading or writing files in environments that support asynchronous file APIs.
- Database operations through asynchronous drivers.
- Timers and other asynchronous workflows.

A Promise does not make an operation asynchronous by itself. It represents an outcome that may become available later.

### Simple analogy

Think of ordering food:

- **Pending:** The order is being prepared.
- **Fulfilled:** The food arrives successfully.
- **Rejected:** The order fails.

## 2. Why Promises Are Needed

Some operations take time. JavaScript should not have to wait synchronously for every network response before doing other work.

Without a good asynchronous pattern, nested callbacks can become difficult to read and maintain. Promises allow operations to be chained and errors to be handled in a structured way.

### Callback example

```javascript
setTimeout(() => {
  console.log("Data received");
}, 1000);
```

### Promise example

```javascript
const dataPromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Data received");
  }, 1000);
});

dataPromise.then((data) => {
  console.log(data);
});
```

**Output after about 1 second:**

```text
Data received
```

## 3. Promise States

A Promise has three states:

| State       | Meaning                               |
| ----------- | ------------------------------------- |
| `pending`   | The operation has not settled yet.    |
| `fulfilled` | The operation succeeded with a value. |
| `rejected`  | The operation failed with a reason.   |

A Promise is **settled** when it is fulfilled or rejected. Once settled, its state cannot change again.

```javascript
const promise = new Promise((resolve, reject) => {
  resolve("Success");
  // This later call has no effect on the already-settled Promise:
  reject("Failure");
});

promise.then(console.log);
```

**Output:**

```text
Success
```

The first settlement wins. Calling `resolve` or `reject` later does not change the Promise's state.

## 4. Creating a Promise

### Syntax

```javascript
const promise = new Promise((resolve, reject) => {
  // Perform or start an operation.
  // Call resolve(value) on success.
  // Call reject(reason) on failure.
});
```

- `new Promise(...)` constructs a Promise.
- The executor function runs **synchronously** when the Promise is constructed.
- `resolve(value)` fulfills the Promise with a value, or adopts the state of a Promise/thenable passed to it.
- `reject(reason)` rejects the Promise.
- The Promise executor should generally start an operation and settle the Promise when that operation finishes.

### Success example

```javascript
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Operation successful");
  } else {
    reject(new Error("Operation failed"));
  }
});

promise
  .then((result) => console.log(result))
  .catch((error) => console.error(error.message));
```

**Output:**

```text
Operation successful
```

### Failure example

```javascript
const promise = new Promise((resolve, reject) => {
  reject(new Error("Server unavailable"));
});

promise.catch((error) => {
  console.log(error.message);
});
```

**Output:**

```text
Server unavailable
```

> Important: Creating a Promise does not automatically move expensive or asynchronous work to another thread. The executor itself runs immediately; asynchronous behavior comes from the operation being started.

## 5. `Promise.resolve()` and `Promise.reject()`

### `Promise.resolve(value)`

Returns a Promise fulfilled with the supplied value, unless the value is a Promise or thenable, in which case the returned Promise adopts its eventual state.

```javascript
Promise.resolve(10).then((value) => {
  console.log(value);
});
```

**Output:**

```text
10
```

`Promise.resolve(10)` does **not** return the number `10` directly. It returns a Promise whose fulfilled value is `10`.

### `Promise.reject(reason)`

Returns a rejected Promise.

```javascript
Promise.reject("Something went wrong").catch((error) => console.log(error));
```

**Output:**

```text
Something went wrong
```

### Why use these methods?

They are useful when a value or error needs to be integrated into a Promise-based workflow without writing `new Promise(...)`.

## 6. `.then()`

`.then()` registers handlers for fulfillment and optionally rejection. It always returns a **new Promise**.

### Syntax

```javascript
promise.then(onFulfilled, onRejected);
```

### Example

```javascript
Promise.resolve(10)
  .then((value) => {
    console.log(value);
    return value * 2;
  })
  .then((value) => {
    console.log(value);
  });
```

**Output:**

```text
10
20
```

### Key rules

- A fulfillment handler receives the fulfilled value.
- Its return value becomes the next Promise's fulfilled value.
- If it returns a Promise or thenable, the next Promise adopts that outcome.
- If it throws an error, the next Promise rejects.
- If it returns nothing, the next Promise fulfills with `undefined`.

Example of a missing return:

```javascript
Promise.resolve(5)
  .then((value) => {
    value + 5; // Not returned
  })
  .then((value) => {
    console.log(value);
  });
```

**Output:**

```text
undefined
```

Correct version:

```javascript
Promise.resolve(5)
  .then((value) => {
    return value + 5;
  })
  .then((value) => console.log(value));
```

**Output:**

```text
10
```

## 7. `.catch()`

`.catch()` handles a rejection that reaches it. It is shorthand for `.then(undefined, onRejected)` and returns a new Promise.

```javascript
Promise.reject(new Error("Network error")).catch((error) => {
  console.log(error.message);
});
```

**Output:**

```text
Network error
```

A `.catch()` can also handle an error thrown by an earlier `.then()`:

```javascript
Promise.resolve()
  .then(() => {
    throw new Error("Unexpected error");
  })
  .catch((error) => {
    console.log(error.message);
  });
```

**Output:**

```text
Unexpected error
```

If a `catch` handler returns a normal value, the chain becomes fulfilled with that value. If it throws or returns a rejected Promise, the chain remains rejected.

## 8. `.finally()`

`.finally()` runs when the Promise settles, whether fulfilled or rejected. It is commonly used for cleanup, such as hiding a loading indicator.

```javascript
Promise.resolve("Saved")
  .then((value) => console.log(value))
  .finally(() => console.log("Request finished"));
```

**Output:**

```text
Saved
Request finished
```

### Important rules

- The callback normally receives no fulfillment value or rejection reason.
- If the callback completes normally, the original outcome is preserved.
- If the callback throws or returns a rejected Promise, that new failure can override the previous outcome.

```javascript
Promise.reject("Original error")
  .finally(() => {
    console.log("Cleanup");
  })
  .catch((error) => console.log(error));
```

**Output:**

```text
Cleanup
Original error
```

## 9. Promise Chaining

Promise chaining links asynchronous steps. Return a value or Promise from one handler to pass its result to the next step.

```javascript
Promise.resolve(5)
  .then((number) => {
    console.log(number);
    return number + 5;
  })
  .then((number) => {
    console.log(number);
    return number * 2;
  })
  .then((number) => {
    console.log(number);
  })
  .catch((error) => console.error(error));
```

**Output:**

```text
5
10
20
```

### Chain flow

1. Initial Promise fulfills with `5`.
2. First `.then()` logs `5` and returns `10`.
3. Second `.then()` logs `10` and returns `20`.
4. Third `.then()` logs `20`.

### Returning another Promise

```javascript
function getUser() {
  return Promise.resolve({ id: 1, name: "Chandan" });
}

function getOrders(userId) {
  return Promise.resolve(["Order A", "Order B"]);
}

getUser()
  .then((user) => {
    console.log(user.name);
    return getOrders(user.id);
  })
  .then((orders) => {
    console.log(orders);
  });
```

**Output:**

```text
Chandan
[ 'Order A', 'Order B' ]
```

The next `.then()` waits for the Promise returned by `getOrders()` to settle.

## 10. Error Propagation

An error moves down the Promise chain until a rejection handler handles it.

```javascript
Promise.resolve()
  .then(() => {
    throw new Error("Step 1 failed");
  })
  .then(() => {
    console.log("This is skipped");
  })
  .catch((error) => {
    console.log(error.message);
    return "Recovered";
  })
  .then((result) => {
    console.log(result);
  });
```

**Output:**

```text
Step 1 failed
Recovered
```

The second `.then()` is skipped because the previous handler threw. The `catch` handles the error and returns a recovery value.

## 11. `async` and `await`

`async` and `await` provide a readable syntax for working with Promises.

### `async`

An `async` function always returns a Promise.

```javascript
async function greet() {
  return "Hello";
}

greet().then((value) => console.log(value));
```

**Output:**

```text
Hello
```

Returning a normal value from an `async` function is similar to returning a fulfilled Promise containing that value.

### `await`

`await` waits for a Promise's outcome inside an async function and evaluates to its fulfillment value. If the Promise rejects, `await` throws the rejection reason.

```javascript
function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received");
    }, 1000);
  });
}

async function main() {
  console.log("Start");

  const result = await getData();

  console.log(result);
  console.log("End");
}

main();
```

**Output:**

```text
Start
Data received
End
```

`Data received` appears after approximately one second. The async function pauses at `await`, but JavaScript can continue handling other work.

### Error handling with `try...catch...finally`

```javascript
async function loadData() {
  try {
    const result = await Promise.reject(new Error("Request failed"));
    console.log(result);
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Cleanup complete");
  }
}

loadData();
```

**Output:**

```text
Request failed
Cleanup complete
```

### `await` and non-Promise values

```javascript
async function example() {
  const result = await 42;
  console.log(result);
}

example();
```

**Output:**

```text
42
```

A non-Promise value can be awaited; it behaves like an already-fulfilled value, but continuation still follows async scheduling rules.

## 12. Sequential vs Parallel Execution

### Sequential: each operation waits for the previous one

Use this when later work depends on earlier results.

```javascript
async function runSequentially() {
  const first = await Promise.resolve("First");
  const second = await Promise.resolve("Second");

  console.log(first, second);
}

runSequentially();
```

**Output:**

```text
First Second
```

### Parallel: start independent work together

Use this when operations do not depend on each other's results.

```javascript
async function runTogether() {
  const [first, second] = await Promise.all([
    Promise.resolve("First"),
    Promise.resolve("Second"),
  ]);

  console.log(first, second);
}

runTogether();
```

**Output:**

```text
First Second
```

`Promise.all()` receives both Promises and fulfills when both fulfill. In real applications, starting independent requests before awaiting them can reduce total waiting time.

## 13. Promise Combinators

### `Promise.all()`

Fulfills when all inputs fulfill. Rejects as soon as one input rejects. The result array follows input order, not completion order.

```javascript
Promise.all([
  Promise.resolve(10),
  Promise.resolve(20),
  Promise.resolve(30),
]).then(console.log);
```

**Output:**

```text
[ 10, 20, 30 ]
```

### `Promise.allSettled()`

Waits for every input to settle and returns an array describing each outcome.

```javascript
Promise.allSettled([Promise.resolve("OK"), Promise.reject("Failed")]).then(
  console.log,
);
```

**Output:**

```text
[
  { status: 'fulfilled', value: 'OK' },
  { status: 'rejected', reason: 'Failed' }
]
```

### `Promise.race()`

Settles with the outcome of the first input Promise to settle.

```javascript
Promise.race([
  new Promise((resolve) => setTimeout(() => resolve("Slow"), 100)),
  new Promise((resolve) => setTimeout(() => resolve("Fast"), 10)),
]).then(console.log);
```

**Output:**

```text
Fast
```

### `Promise.any()`

Fulfills with the first fulfilled input. Rejected inputs are ignored unless all inputs reject; then it rejects with an `AggregateError`.

```javascript
Promise.any([
  Promise.reject("Error A"),
  Promise.resolve("Success"),
  Promise.resolve("Another success"),
]).then(console.log);
```

**Output:**

```text
Success
```

### Comparison table

| Method                 | Settles when                        | Result                                     |
| ---------------------- | ----------------------------------- | ------------------------------------------ |
| `Promise.all()`        | All fulfill, or one rejects         | Array of values, or first rejection        |
| `Promise.allSettled()` | Every input settles                 | Array of status objects                    |
| `Promise.race()`       | First input settles                 | First outcome                              |
| `Promise.any()`        | First input fulfills, or all reject | First fulfilled value, or `AggregateError` |

Empty input behavior:

- `Promise.all([])` fulfills with `[]`.
- `Promise.allSettled([])` fulfills with `[]`.
- `Promise.race([])` remains pending forever.
- `Promise.any([])` rejects with an `AggregateError`.

## 14. Event Loop and Microtasks

Promise handlers such as `.then()`, `.catch()`, and `.finally()` are scheduled as **microtasks**. They do not execute immediately in the middle of the current synchronous code.

```javascript
console.log("A");

Promise.resolve().then(() => {
  console.log("B");
});

console.log("C");
```

**Output:**

```text
A
C
B
```

### Why?

1. Synchronous code runs first: `A`.
2. The Promise callback is queued as a microtask.
3. Synchronous code continues: `C`.
4. Once the current synchronous work finishes, the microtask runs: `B`.

In browser environments, microtasks are processed at microtask checkpoints before the next task is selected. Do not assume every asynchronous API uses the same queue.

## 15. Real-World Example: `fetch()`

`fetch()` returns a Promise that normally fulfills with a `Response` when the server responds. HTTP errors such as 404 or 500 do **not** automatically reject the Promise, so check `response.ok`.

```javascript
async function getUser() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const user = await response.json();
    console.log(user.name);
  } catch (error) {
    console.error("Could not load user:", error.message);
  }
}

getUser();
```

**Expected behavior:** Prints the user's name if the request succeeds. If the network request fails or the response has a non-success HTTP status, the error is handled by `catch`.

Note: This example needs a working internet connection and an environment that supports `fetch()`.

## 16. Rules and Common Mistakes

1. **Forgetting `return` in a chain**
   - Incorrect: `.then((x) => { x + 1; })`
   - Correct: `.then((x) => { return x + 1; })`

2. **Assuming the Promise executor is asynchronous**
   - The executor passed to `new Promise()` runs synchronously.

3. **Assuming `await` blocks JavaScript entirely**
   - It pauses the surrounding async function, not the entire JavaScript thread.

4. **Ignoring rejections**
   - Handle expected errors with `.catch()` or `try...catch`.

5. **Assuming `Promise.all()` cancels remaining work after rejection**
   - It does not automatically cancel other operations.

6. **Using sequential `await` for independent operations**
   - Consider starting them together and using `Promise.all()`.

7. **Assuming `fetch()` rejects on HTTP 404/500**
   - Check `response.ok`.

8. **Using `new Promise()` unnecessarily**
   - Prefer returning an existing Promise when possible. Avoid wrapping a Promise in another Promise without a reason.

9. **Assuming `.finally()` receives the result**
   - It does not normally receive the fulfillment value or rejection reason.

10. **Calling `resolve()` more than once**
    - Only the first settlement has an effect.

## 17. Best Practices

- Prefer `async/await` when it makes multi-step logic easier to read.
- Use `.catch()` or `try...catch` to handle failures intentionally.
- Return values and Promises from `.then()` handlers.
- Use `Promise.all()` for independent operations that must all succeed.
- Use `Promise.allSettled()` when you need every outcome, including failures.
- Check `response.ok` when using `fetch()`.
- Use meaningful `Error` objects for failures.
- Do not create a Promise around an API that already returns a Promise unless needed.
- Be deliberate about sequential versus parallel work.

## 18. Quick Revision Notes

- **Promise:** Represents the eventual result of an operation.
- **Pending:** Not settled.
- **Fulfilled:** Completed successfully.
- **Rejected:** Failed.
- **`resolve(value)`:** Fulfills with a value or adopts a Promise/thenable.
- **`reject(reason)`:** Rejects the Promise.
- **`Promise.resolve(value)`:** Returns a Promise resolved with/adopting the supplied value.
- **`.then()`:** Handles fulfillment; returns a new Promise.
- **`.catch()`:** Handles rejection; returns a new Promise.
- **`.finally()`:** Runs after settlement, usually for cleanup.
- **Chaining:** Passes returned values or Promises to the next handler.
- **`async`:** Makes a function return a Promise.
- **`await`:** Waits for a Promise outcome inside an async function.
- **`Promise.all()`:** All must fulfill for overall fulfillment.
- **`Promise.allSettled()`:** Reports every outcome.
- **`Promise.race()`:** First settled outcome wins.
- **`Promise.any()`:** First fulfilled result wins.
- **Microtasks:** Promise reaction callbacks run after the current synchronous execution completes.

## 19. Interview Questions

### Beginner

1. What is a Promise?
2. What are the three Promise states?
3. What is the difference between `resolve()` and `reject()`?
4. What does `Promise.resolve(10)` return?
5. What is the purpose of `.then()`, `.catch()`, and `.finally()`?

### Intermediate

6. Why does `.then()` return a new Promise?
7. What happens if a `.then()` handler does not return a value?
8. How does error propagation work in a Promise chain?
9. What is the difference between `async/await` and `.then()`?
10. Does the Promise executor run synchronously?
11. Does `await` block the main thread?
12. What is the difference between sequential and parallel execution?

### Advanced

13. Compare `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()`.
14. What happens if one Promise rejects inside `Promise.all()`?
15. Does `Promise.race()` cancel the other Promises?
16. Why does `fetch()` not reject on HTTP 404 by default?
17. What is a microtask, and when do Promise callbacks run?
18. What happens when a `.finally()` callback throws an error?
19. How do Promises assimilate another Promise or thenable?
20. How would you handle partial failures when loading several independent APIs?

## 20. Practice Questions

Predict the output before running each example.

### Question 1: Basic Promise

```javascript
Promise.resolve(7).then((value) => console.log(value));
```

### Question 2: Chaining

```javascript
Promise.resolve(3)
  .then((x) => x + 4)
  .then((x) => x * 2)
  .then((x) => console.log(x));
```

### Question 3: Missing return

```javascript
Promise.resolve(10)
  .then((x) => {
    x * 2;
  })
  .then((x) => console.log(x));
```

### Question 4: Error handling

```javascript
Promise.reject(new Error("Oops"))
  .catch((error) => {
    console.log(error.message);
    return "Recovered";
  })
  .then((value) => console.log(value));
```

### Question 5: Event loop

```javascript
console.log("One");

Promise.resolve().then(() => console.log("Two"));

console.log("Three");
```

### Question 6: `async/await`

```javascript
async function test() {
  return 100;
}

test().then(console.log);
console.log("Done");
```

### Question 7: Advanced

```javascript
Promise.any([
  Promise.reject("A"),
  Promise.reject("B"),
  Promise.resolve("C"),
]).then(console.log);
```

---

**Recommended learning order:** Promise basics → states → `resolve/reject` → `.then/.catch/.finally` → chaining → error handling → `async/await` → Promise combinators → Event Loop → real API projects.
