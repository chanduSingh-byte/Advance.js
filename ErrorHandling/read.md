# JavaScript Error Handling: `try`, `catch`, and `finally`

## 1. What is Error Handling?

Error handling is a way to manage runtime errors so that an application
can respond properly instead of stopping unexpectedly.

JavaScript provides three keywords:

-   `try`
-   `catch`
-   `finally`

## 2. `try`

**Definition:** The `try` block contains code that may cause an error.

``` javascript
try {
    console.log("Start");
    console.log(userName); // userName is not defined
}
```

## 3. `catch`

**Definition:** The `catch` block handles an error thrown inside the
related `try` block.

``` javascript
try {
    console.log(userName);
} catch (error) {
    console.log("Error:", error.message);
}
```

**Output:**

``` text
Error: userName is not defined
```

The `error` parameter contains information about the error. Common
properties include:

-   `error.message` --- the error message.
-   `error.name` --- the error type.

## 4. `finally`

**Definition:** The `finally` block runs after `try` and `catch`,
whether an error occurs or not, unless execution is interrupted in an
unusual way.

``` javascript
try {
    console.log("Try block");
} catch (error) {
    console.log("Catch block");
} finally {
    console.log("Finally block");
}
```

**Output:**

``` text
Try block
Finally block
```

## 5. Using All Three Together

``` javascript
try {
    console.log("A");

    throw new Error("Something went wrong");

    console.log("B"); // Does not execute
} catch (error) {
    console.log("C:", error.message);
} finally {
    console.log("D");
}

console.log("E");
```

**Output:**

``` text
A
C: Something went wrong
D
E
```

`throw` creates an error and transfers control to the matching `catch`
block. Code after `throw` in the same `try` block is skipped.

## 6. Using `try`, `catch`, and `finally` with Async/Await

``` javascript
async function getData() {
    try {
        const result = await Promise.reject(
            new Error("API request failed")
        );

        console.log(result);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        console.log("Request process finished");
    }
}

getData();
```

**Output:**

``` text
Error: API request failed
Request process finished
```

Important: If an awaited Promise rejects, `await` throws the rejection
reason. The `catch` block can handle it.

## 7. Important Rules

1.  A `try` block must be followed by at least one `catch` or `finally`
    block.
2.  `try` contains code that may throw an error.
3.  `catch` handles errors thrown in its corresponding `try` block.
4.  `finally` normally runs whether the `try` succeeds or fails.
5.  `finally` is commonly used for cleanup, such as releasing resources.
6.  Use `throw new Error("message")` to create and throw an Error
    object.
7.  `try/catch` handles synchronous errors in its block and rejected
    Promises when they are awaited inside it.
8.  A Promise rejection that is not awaited or otherwise handled is not
    caught by an unrelated `try/catch`.

## 8. Quick Difference

  Keyword     Purpose
  ----------- -----------------------------------
  `try`       Runs code that may cause an error
  `catch`     Handles an error
  `finally`   Runs cleanup code after try/catch

## 9. Practice Question

Predict the output before running this code:

``` javascript
async function test() {
    try {
        console.log("A");

        throw new Error("Something went wrong");

        console.log("B");
    } catch (error) {
        console.log("C");
    } finally {
        console.log("D");
    }

    console.log("E");
}

test();
```

**Question:** What is the correct output order?

```{=html}
<details>
```
```{=html}
<summary>
```
Show answer
```{=html}
</summary>
```
``` text
A
C
D
E
```

`B` does not execute because `throw` immediately transfers control to
`catch`.

```{=html}
</details>
```

------------------------------------------------------------------------

## Summary

-   `try` --- execute risky code.
-   `catch` --- handle an error.
-   `finally` --- perform cleanup whether the operation succeeds or
    fails.
