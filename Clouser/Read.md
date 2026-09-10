# JavaScript Closures

### Definition

A **closure** is when an inner function remembers and accesses variables from its outer function even after the outer function has finished.

### Syntax

```js
function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

const counter = outer();

counter(); // 1
counter(); // 2
```

### How it works

```text
outer()
  ↓
return inner
  ↓
counter = inner
  ↓
counter()
  ↓
inner accesses count
```

### Key Points

* `return inner` → returns the function.
* `const counter = outer()` → stores the returned function.
* `counter()` → calls `inner()`.
* `inner()` remembers `count`.
* Each `outer()` call creates a **new closure**.
* Main use: **maintain state + data privacy**.

### Interview Line ⭐

**Closure = A function that remembers variables from its outer scope.**
