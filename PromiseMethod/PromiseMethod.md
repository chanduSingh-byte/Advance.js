# JavaScript Promise Combinators --- Complete Practical Notes

> Focus: `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and
> `Promise.any()`

These four static Promise methods help coordinate multiple asynchronous
operations. Common real-world uses include loading dashboard data,
checking multiple services, handling backups, and setting request
timeouts.

------------------------------------------------------------------------

## 1. Before You Start: Important Promise Concepts

A Promise represents the eventual result of an asynchronous operation.

A Promise has three states:

  State         Meaning
  ------------- ---------------------------------------
  `pending`     The operation has not finished yet.
  `fulfilled`   The operation completed successfully.
  `rejected`    The operation failed.

A Promise is **settled** when it is either fulfilled or rejected.

### Create a Promise

``` js
const task = new Promise((resolve, reject) => {
  const isSuccessful = true;

  if (isSuccessful) {
    resolve("Task completed");
  } else {
    reject(new Error("Task failed"));
  }
});

task
  .then(result => console.log(result))
  .catch(error => console.error(error));
```

### Important terminology

-   **Fulfilled:** Promise completed successfully.
-   **Rejected:** Promise failed.
-   **Settled:** Promise is fulfilled or rejected.
-   **Concurrent operations:** Multiple asynchronous operations are
    started without waiting for each other.
-   **Result order:** For `all()` and `allSettled()`, results follow
    input order, not completion order.

> These methods do not magically make synchronous work parallel. They
> coordinate promises, usually for asynchronous work such as network
> requests.

------------------------------------------------------------------------

# 2. `Promise.all()`

## Definition

`Promise.all(iterable)` returns one Promise that fulfills when **every
input fulfills**. Its fulfillment value is an array containing each
result in the same order as the input.

If any input rejects, the returned Promise rejects with that rejection
reason.

## Syntax

``` js
const result = await Promise.all([
  promise1,
  promise2,
  promise3
]);
```

Or with `.then()`:

``` js
Promise.all([promise1, promise2, promise3])
  .then(results => console.log(results))
  .catch(error => console.error(error));
```

## Real-world example: Load an employee dashboard

Imagine an internal company dashboard needs employee details,
attendance, and leave balance. The dashboard is useful only when all
three requests succeed.

``` js
async function loadEmployeeDashboard(employeeId) {
  try {
    const [employee, attendance, leaveBalance] = await Promise.all([
      fetch(`/api/employees/${employeeId}`).then(checkResponse),
      fetch(`/api/employees/${employeeId}/attendance`).then(checkResponse),
      fetch(`/api/employees/${employeeId}/leave-balance`).then(checkResponse)
    ]);

    console.log("Employee:", employee);
    console.log("Attendance:", attendance);
    console.log("Leave balance:", leaveBalance);
  } catch (error) {
    console.error("Dashboard could not be loaded:", error.message);
  }
}

function checkResponse(response) {
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

loadEmployeeDashboard(101);
```

**Why use it?** All three requests start without waiting for earlier
requests to finish. The dashboard continues after all succeed. The array
destructuring names correspond to the input positions.

Note: `fetch()` normally rejects for network-level failures, but not
just because the server returns HTTP 404 or 500. Check `response.ok`, as
shown above.

## Rules

1.  All inputs must fulfill for the returned Promise to fulfill.
2.  The first rejection causes the returned Promise to reject.
3.  Successful results are returned as an array.
4.  Result order matches input order, not completion order.
5.  It accepts an iterable, commonly an array.
6.  An empty array fulfills immediately with `[]`.
7.  A non-Promise value is treated like an already-fulfilled value.
8.  It does not automatically cancel other operations when one rejects.

## Example: Result order is not completion order

``` js
const delay = (value, milliseconds) =>
  new Promise(resolve => {
    setTimeout(() => resolve(value), milliseconds);
  });

const result = await Promise.all([
  delay("A", 3000),
  delay("B", 1000),
  delay("C", 2000)
]);

console.log(result); // ["A", "B", "C"]
```

Although B finishes first, the result order is A, B, C because that is
the input order.

## When to use

-   A page needs several independent API responses before it can
    display.
-   A report requires data from multiple sources.
-   Several independent file uploads must all succeed before showing
    overall success.
-   A workflow should fail if any required step fails.

## When not to use

Do not use `Promise.all()` when partial results are still useful after
one operation fails. Consider `Promise.allSettled()` instead.

------------------------------------------------------------------------

# 3. `Promise.allSettled()`

## Definition

`Promise.allSettled(iterable)` returns one Promise that fulfills after
**every input Promise has settled**, whether fulfilled or rejected.

It returns an array of result objects in input order.

## Syntax

``` js
const results = await Promise.allSettled([
  promise1,
  promise2,
  promise3
]);
```

Each result object has one of these shapes:

``` js
{ status: "fulfilled", value: result }
```

or:

``` js
{ status: "rejected", reason: error }
```

## Real-world example: Send notifications to many employees

Suppose an HR application sends an email to several employees. One
failed email should not stop us from finding out which other emails were
sent successfully.

``` js
async function sendEmail(employee) {
  const response = await fetch("/api/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee)
  });

  if (!response.ok) {
    throw new Error(`Email failed for ${employee.email}`);
  }

  return response.json();
}

async function notifyEmployees(employees) {
  const results = await Promise.allSettled(
    employees.map(employee => sendEmail(employee))
  );

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Sent to ${employees[index].email}`);
    } else {
      console.error(
        `Failed for ${employees[index].email}:`,
        result.reason
      );
    }
  });
}

notifyEmployees([
  { email: "employee1@example.com" },
  { email: "employee2@example.com" },
  { email: "employee3@example.com" }
]);
```

## Rules

1.  Waits until every input has settled.
2.  Does not reject merely because an input Promise rejects.
3.  Returns one result object per input.
4.  Result order matches input order.
5.  Check `result.status` before reading `value` or `reason`.
6.  An empty array fulfills immediately with `[]`.
7.  Non-Promise values are treated as fulfilled values.

## Example

``` js
const results = await Promise.allSettled([
  Promise.resolve("Payment completed"),
  Promise.reject(new Error("Payment declined")),
  Promise.resolve("Invoice generated")
]);

console.log(results);
```

Possible output structure:

``` js
[
  { status: "fulfilled", value: "Payment completed" },
  { status: "rejected", reason: Error("Payment declined") },
  { status: "fulfilled", value: "Invoice generated" }
]
```

## When to use

-   Sending bulk emails or notifications.
-   Processing many independent records.
-   Uploading multiple files when you want a success/failure report for
    each file.
-   Running independent checks where partial success is acceptable.

## Important distinction

`Promise.allSettled()` itself normally fulfills with the status array
even when some input promises reject. However, code after it can still
throw its own error.

------------------------------------------------------------------------

# 4. `Promise.race()`

## Definition

`Promise.race(iterable)` returns a Promise that settles in the same way
as the **first input Promise to settle**.

The first one may fulfill or reject.

## Syntax

``` js
const result = await Promise.race([
  promise1,
  promise2,
  promise3
]);
```

## Real-world example: Add a timeout to an API request

A page should stop waiting after five seconds if the API is too slow.

``` js
function timeoutAfter(milliseconds) {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("Request timed out"));
    }, milliseconds);
  });
}

async function loadReport() {
  try {
    const response = await Promise.race([
      fetch("/api/monthly-report"),
      timeoutAfter(5000)
    ]);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const report = await response.json();
    console.log("Report:", report);
  } catch (error) {
    console.error("Could not load report:", error.message);
  }
}

loadReport();
```

**Important limitation:** This example stops waiting for the fetch
result after the timeout wins, but it does not cancel the underlying
fetch. Use `AbortController` if you need to cancel the network request
itself.

## Rules

1.  The first settled input determines the result.
2.  A first fulfillment makes the returned Promise fulfill.
3.  A first rejection makes the returned Promise reject.
4.  It does not wait for all inputs to finish.
5.  It does not automatically cancel losing operations.
6.  An empty iterable returns a Promise that remains pending forever.
7.  If multiple inputs settle at effectively the same time, the Promise
    reaction ordering determines the winner; do not rely on a tie.

## When to use

-   Implementing a timeout race.
-   Choosing the fastest response from multiple equivalent services.
-   Waiting for whichever of two events happens first.

------------------------------------------------------------------------

# 5. `Promise.any()`

## Definition

`Promise.any(iterable)` returns a Promise that fulfills with the **first
input Promise to fulfill**. Rejections are ignored while other inputs
may still fulfill.

If every input rejects, the returned Promise rejects with an
`AggregateError` containing the rejection reasons.

## Syntax

``` js
const result = await Promise.any([
  promise1,
  promise2,
  promise3
]);
```

## Real-world example: Connect to the first available server

An application has multiple equivalent servers. It can use the first
server that responds successfully.

``` js
async function checkServer(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }

  return `${url} is available`;
}

async function connectToAvailableServer() {
  try {
    const result = await Promise.any([
      checkServer("https://server-a.example.com/health"),
      checkServer("https://server-b.example.com/health"),
      checkServer("https://server-c.example.com/health")
    ]);

    console.log("Connected:", result);
  } catch (error) {
    if (error instanceof AggregateError) {
      console.error("All servers failed:", error.errors);
    } else {
      console.error("Unexpected error:", error);
    }
  }
}

connectToAvailableServer();
```

This is an illustrative pattern: the URLs must be real, reachable
endpoints in an actual application.

## Rules

1.  The first fulfilled input determines the result.
2.  Earlier rejections do not stop it from waiting for another input.
3.  If all inputs reject, it rejects with `AggregateError`.
4.  It does not wait for all inputs after one fulfills.
5.  It does not automatically cancel the other operations.
6.  An empty iterable rejects with an `AggregateError`.
7.  Non-Promise values are treated as fulfilled values.

## Example

``` js
const result = await Promise.any([
  Promise.reject("Server A failed"),
  Promise.resolve("Server B connected"),
  Promise.resolve("Server C connected")
]);

console.log(result); // "Server B connected"
```

The first fulfilled result wins, even though another promise may fulfill
later.

## When to use

-   Trying multiple equivalent servers or endpoints.
-   Using a fallback provider when the first provider fails.
-   Choosing the first successful result from independent attempts.

------------------------------------------------------------------------

# 6. The Most Important Comparison

  --------------------------------------------------------------------------------
  Behaviour      `all()`        `allSettled()`   `race()`       `any()`
  -------------- -------------- ---------------- -------------- ------------------
  Main goal      All must       Get every        First to       First to succeed
                 succeed        outcome          settle         

  Fulfills when  All fulfill    All settle       First input    First input
                                                 fulfills       fulfills

  Rejects when   Any input      Normally never   First settled  All inputs reject
                 rejects        due to input     input rejects  
                                rejection                       

  Result         Array of       Array of status  One value or   One value
                 values         objects          reason         

  Empty input    Fulfills with  Fulfills with    Stays pending  Rejects with
                 `[]`           `[]`                            `AggregateError`
  --------------------------------------------------------------------------------

### Memory trick

-   `all` = All successful results are required.
-   `allSettled` = Wait for everyone, success or failure.
-   `race` = First settled wins.
-   `any` = First successful one wins.

------------------------------------------------------------------------

# 7. One Example to Understand All Four

Run this example and compare the outputs.

``` js
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("A success"), 1000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => reject("B failed"), 2000);
});

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("C success"), 3000);
});

// 1. ALL
Promise.all([p1, p2, p3])
  .then(console.log)
  .catch(error => console.log("all:", error));

// 2. ALL SETTLED
Promise.allSettled([p1, p2, p3])
  .then(results => console.log("allSettled:", results));

// 3. RACE
Promise.race([p1, p2, p3])
  .then(result => console.log("race:", result))
  .catch(error => console.log("race:", error));

// 4. ANY
Promise.any([p1, p2, p3])
  .then(result => console.log("any:", result))
  .catch(error => console.log("any:", error));
```

Expected outcomes:

-   `all()` rejects because B rejects.
-   `allSettled()` returns all three outcomes.
-   `race()` fulfills with A because A settles first.
-   `any()` fulfills with A because A is the first fulfilled promise.

The same Promise objects can be observed by multiple combinators.
Calling these methods does not restart the underlying operations.

------------------------------------------------------------------------

# 8. Common Mistakes to Avoid

### Mistake 1: Forgetting to call the async function

``` js
async function getData() {
  return Promise.all([p1, p2]);
}

getData(); // Starts the function, but does not display its result.
```

Use `await` or `.then()` to consume the result.

### Mistake 2: Forgetting to return a Promise from `.then()`

``` js
const results = await Promise.all([
  fetch("/api/users").then(response => response.json()),
  fetch("/api/products").then(response => response.json())
]);
```

Returning `response.json()` ensures the combined Promise waits for JSON
parsing too.

### Mistake 3: Assuming fetch rejects on HTTP errors

``` js
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}

const data = await response.json();
```

A 404 or 500 response does not normally make `fetch()` reject
automatically.

### Mistake 4: Thinking race or any cancels the other tasks

They select a result; they do not cancel losing operations. Use
cancellation APIs such as `AbortController` when supported and required.

### Mistake 5: Using all() when partial results matter

If you need to report which individual operations succeeded and failed,
use `allSettled()`.

------------------------------------------------------------------------

# 9. Interview Notes

**Q1. What is the difference between `Promise.all()` and
`Promise.allSettled()`?**

`Promise.all()` rejects when an input rejects. `Promise.allSettled()`
waits for all inputs and reports each outcome.

**Q2. What is the difference between `Promise.race()` and
`Promise.any()`?**

`race()` returns the first settled result, whether fulfilled or
rejected. `any()` returns the first fulfilled result and ignores
rejections unless all inputs reject.

**Q3. Does `Promise.all()` maintain result order?**

Yes. Results follow the input order, not the order in which promises
finish.

**Q4. Does `Promise.race()` cancel other promises?**

No. It only determines the result of the returned Promise. Other
operations continue unless separately cancelled.

**Q5. What is `AggregateError`?**

It is an error type used by `Promise.any()` when every input rejects.
Its `errors` property contains the rejection reasons.

**Q6. Can these methods accept normal values?**

Yes. Non-Promise values are treated as fulfilled values. For example:

``` js
const result = await Promise.all([
  10,
  Promise.resolve(20),
  "hello"
]);

console.log(result); // [10, 20, "hello"]
```

------------------------------------------------------------------------

# 10. Practice Exercises

Try to solve these without looking at the answers.

1.  Create three promises that all fulfill. Use `Promise.all()` and
    print their results.
2.  Make one promise reject. Observe how `Promise.all()` behaves.
3.  Use `Promise.allSettled()` with two fulfilled promises and one
    rejected promise. Print only the rejected reasons.
4.  Create three promises with different timers. Use `Promise.race()`
    and identify the first settled result.
5.  Make the first promise reject and the second fulfill. Use
    `Promise.any()` and print the successful result.
6.  Make every promise reject in `Promise.any()`. Catch the
    `AggregateError` and print its `errors` array.
7.  Build a small dashboard loader that requests employee, attendance,
    and leave data using `Promise.all()`.
8.  Build a bulk notification function using `Promise.allSettled()` that
    reports successful and failed notifications separately.

## Final Revision Checklist

-   [ ] I understand pending, fulfilled, rejected, and settled.
-   [ ] I can explain the difference between all four methods.
-   [ ] I know how each method handles rejection.
-   [ ] I understand input order versus completion order.
-   [ ] I know that race and any do not cancel losing operations.
-   [ ] I can use these methods with `async` / `await`.
-   [ ] I can handle `fetch()` HTTP errors correctly.
-   [ ] I can build a real API example without copying the notes.

**Recommended learning order:** `Promise.all()` → `Promise.allSettled()`
→ `Promise.race()` → `Promise.any()`.



# ** Notes **

# Passing Function References in `.then()`

When you write `.then(checkResponse)`, you are passing the **function reference** (not calling it). Once `fetch()` resolves, `.then()` automatically invokes `checkResponse` and passes the resolved `response` as its first argument.

## Long vs. Short Syntax

Both lines do the exact same thing:

```javascript
// Long version (explicit arrow function)
fetch(url).then((response) => checkResponse(response));

// Short version (function reference)
fetch(url).then(checkResponse);