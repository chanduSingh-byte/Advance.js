# JavaScript Scope & Lexical Scope

## 1. What is Scope?

**Scope = The area where a variable can be accessed.**

Simple:

> Scope tells us **where a variable is available** in the code.

---

# 2. Global Scope 🌍

A variable declared outside all functions/blocks has **Global Scope**.

```js
let name = "Chandan";

function greet() {
  console.log(name);
}

greet(); // Chandan
```

`name` can be accessed from different parts of the program.

### Example

```js
let x = 10;

console.log(x); // 10

function test() {
  console.log(x); // 10
}
```

---

# 3. Function Scope 🔒

A variable declared inside a function can normally be accessed **only inside that function**.

```js
function test() {
  let x = 10;

  console.log(x); // 10
}

test();

console.log(x); // ❌ ReferenceError
```

### Important

`var` is also **function-scoped**.

```js
function test() {
  var x = 10;
}

console.log(x); // ❌ Error
```

---

# 4. Block Scope 📦

A **block** means code inside:

```js
{
  // block
}
```

`let` and `const` are **block-scoped**.

```js
if (true) {
  let x = 10;
  const y = 20;

  console.log(x); // 10
  console.log(y); // 20
}

console.log(x); // ❌ Error
console.log(y); // ❌ Error
```

### Common Blocks

```js
if (...) { }

for (...) { }

while (...) { }

{ }
```

---

# 5. var vs let vs const

| Keyword | Scope          |
| ------- | -------------- |
| `var`   | Function Scope |
| `let`   | Block Scope    |
| `const` | Block Scope    |

Example:

```js
if (true) {
  var a = 10;
  let b = 20;
  const c = 30;
}

console.log(a); // 10
console.log(b); // ❌ Error
console.log(c); // ❌ Error
```

---

# 6. Lexical Scope

**Lexical Scope means scope is determined by where the code is written/defined.**

JavaScript looks at the **physical/nested structure of the code** to determine which variables a function can access.

Example:

```js
let a = 10;

function outer() {
  let b = 20;

  function inner() {
    let c = 30;

    console.log(a); // 10
    console.log(b); // 20
    console.log(c); // 30
  }

  inner();
}

outer();
```

`inner()` can access:

```text
inner scope
    ↓
outer scope
    ↓
global scope
```

This is **lexical scoping**.

---

# 7. Scope Chain 🔗

When JavaScript looks for a variable, it searches:

```text
Current Scope
      ↓
Outer Scope
      ↓
Global Scope
      ↓
Not Found → ReferenceError
```

Example:

```js
let a = 10;

function outer() {
  let b = 20;

  function inner() {
    let c = 30;

    console.log(c); // Current scope
    console.log(b); // Outer scope
    console.log(a); // Global scope
  }

  inner();
}
```

---

# 8. Lexical Environment

A **Lexical Environment** is the internal structure JavaScript uses to keep track of:

1. Variables/functions in the current scope
2. A reference to the outer lexical environment

Simple model:

```text
Inner Lexical Environment
        ↓
    c = 30
        ↓
Outer Lexical Environment
        ↓
    b = 20
        ↓
Global Lexical Environment
        ↓
    a = 10
```

That's why `inner()` can find `b` and `a`.

---

# 9. Scope vs Lexical Scope

### Scope

Tells **where a variable can be accessed**.

### Lexical Scope

Tells **which outer scopes a function can access based on where it was written**.

---

# 10. Connection with Closure ⭐

Lexical Scope is the foundation of **Closures**.

```js
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();

counter(); // 1
counter(); // 2
```

`inner()` was written inside `outer()`, so it has access to `outer()`'s variables.

When `inner()` continues to remember `count`, that is a **Closure**.

---

# Interview Points ⭐

- **Scope** → where a variable can be accessed.
- **Global Scope** → available globally.
- **Function Scope** → available inside the function.
- **Block Scope** → `let` and `const` are available inside the block.
- **Lexical Scope** → scope is determined by where code is written.
- **Scope Chain** → current → outer → global.
- **Lexical Environment** → stores variables and reference to the outer environment.
- **Closure** → function remembers variables from its outer lexical scope.
