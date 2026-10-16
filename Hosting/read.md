# JavaScript Hoisting — Revision Notes

> Beginner-to-intermediate notes with clear rules, code examples, outputs, interview tips, and practice.

## 1. What is Hoisting?

**Hoisting** is a way to describe how JavaScript establishes declarations/bindings before executing statements in a scope.

Important: JavaScript does **not** literally move your source code to the top. Different declarations are created and initialized differently.

Remember these four rules:

- `var`: binding is initialized to `undefined`.
- `let` and `const`: bindings exist but remain uninitialized until their declaration is evaluated; accessing them earlier causes a `ReferenceError` (TDZ).
- Function declaration: function can generally be called before its declaration appears.
- Function expression: follows the hoisting rules of the variable it is assigned to.

---

## 2. `var` Hoisting

A `var` binding is initialized to `undefined` before normal execution reaches its assignment.

### Example

```js
console.log(age);
var age = 25;
console.log(age);
```

**Output**

```text
undefined
25
```

**Why?**

- The binding for `age` exists before the first `console.log`.
- Its initial value is `undefined`.
- `age = 25` runs when execution reaches the assignment.

A useful mental model (not literal source-code movement):

```js
var age; // binding initialized as undefined
console.log(age);
age = 25;
console.log(age);
```

### `var` inside a function

```js
function demo() {
  console.log(score);
  var score = 100;
  console.log(score);
}

demo();
```

**Output**

```text
undefined
100
```

The local `score` shadows any outer variable named `score` throughout the function's scope, including before the assignment.

---

## 3. `let` Hoisting

`let` declarations are also established for their scope before execution reaches the declaration, but they are **not initialized** until the declaration runs.

### Example

```js
console.log(city);
let city = "Jaipur";
```

**Output**

```text
ReferenceError
```

The exact error message varies by JavaScript engine.

### After initialization

```js
let city = "Jaipur";
console.log(city);
```

**Output**

```text
Jaipur
```

**Key rule:** `let` is not the same as “not hoisted.” Its binding exists, but cannot be accessed before initialization.

---

## 4. `const` Hoisting

`const` follows the same TDZ rule as `let`. In addition, a `const` declaration must have an initializer.

### Example

```js
console.log(rate);
const rate = 10;
```

**Output**

```text
ReferenceError
```

### Correct use

```js
const rate = 10;
console.log(rate);
```

**Output**

```text
10
```

This is invalid:

```js
const rate;
```

**Result:** `SyntaxError` because a `const` declaration requires an initializer.

### `const` and objects

`const` prevents reassignment of the binding; it does not make an object deeply immutable.

```js
const user = { name: "Chandan" };
user.name = "Aman";
console.log(user.name);
```

**Output**

```text
Aman
```

But this fails:

```js
const user = { name: "Chandan" };
user = { name: "Aman" };
```

**Result:** `TypeError` when the reassignment is executed.

---

## 5. Function Declaration Hoisting

A function declaration is initialized so it can generally be called before the declaration in the same scope.

### Example

```js
greet();

function greet() {
  console.log("Hello JavaScript");
}
```

**Output**

```text
Hello JavaScript
```

### Function with a return value

```js
console.log(add(4, 6));

function add(a, b) {
  return a + b;
}
```

**Output**

```text
10
```

### Important distinction: function expression

```js
sayHi();

var sayHi = function () {
  console.log("Hi");
};
```

**Output**

```text
TypeError: sayHi is not a function
```

The `var` binding starts as `undefined`; the function value is assigned only when execution reaches the assignment. Exact error text can vary.

### `let` function expression

```js
sayHi();

let sayHi = function () {
  console.log("Hi");
};
```

**Output**

```text
ReferenceError
```

The `sayHi` binding is still in the TDZ at the time of the call.

---

## 6. Temporal Dead Zone (TDZ)

The **Temporal Dead Zone** is the period from entering a scope until a `let` or `const` binding has been initialized. Accessing that binding during this period throws a `ReferenceError`.

### Example

```js
{
  // TDZ for message starts when this block scope is entered
  console.log(message);
  let message = "Ready";
}
```

**Output**

```text
ReferenceError
```

### TDZ and shadowing

```js
let name = "Global";

function showName() {
  console.log(name);
  let name = "Local";
}

showName();
```

**Output**

```text
ReferenceError
```

**Why?**

- The local `name` shadows the outer `name` throughout `showName`.
- The local binding is uninitialized when `console.log(name)` runs.
- JavaScript does not fall back to the outer `name`.

### TDZ ends at initialization

```js
{
  let status = "active";
  console.log(status);
}
```

**Output**

```text
active
```

---

## 7. Comparison Table

| Declaration             | Binding established before execution? | Initial state before declaration runs | Can use before declaration?              |
| ----------------------- | ------------------------------------- | ------------------------------------- | ---------------------------------------- |
| `var x`                 | Yes                                   | `undefined`                           | Yes, reads `undefined` in the same scope |
| `let x`                 | Yes                                   | Uninitialized (TDZ)                   | No; `ReferenceError`                     |
| `const x`               | Yes                                   | Uninitialized (TDZ)                   | No; `ReferenceError`                     |
| `function f() {}`       | Yes                                   | Function available                    | Generally yes                            |
| `var f = function() {}` | `var` binding: yes                    | `undefined`                           | Calling it fails before assignment       |
| `let f = function() {}` | Yes                                   | Uninitialized (TDZ)                   | No; `ReferenceError`                     |

---

## 8. Intermediate Examples

### Example 1 — Global and local `var`

```js
var x = 10;

function test() {
  console.log(x);
  var x = 20;
  console.log(x);
}

test();
console.log(x);
```

**Output**

```text
undefined
20
10
```

The local `var x` shadows the global `x` inside `test`.

### Example 2 — Function declaration and `var`

```js
console.log(typeof run);
run();

function run() {
  console.log("Running");
}

var task = "done";
console.log(task);
```

**Output**

```text
function
Running
done
```

### Example 3 — TDZ inside a block

```js
let value = 5;

{
  // console.log(value); // would throw ReferenceError
  let value = 10;
  console.log(value);
}

console.log(value);
```

**Output**

```text
10
5
```

The inner `value` belongs to the block and shadows the outer binding inside that block.

### Example 4 — `typeof` does not rescue a TDZ binding

```js
console.log(typeof item);
let item = "book";
```

**Output**

```text
ReferenceError
```

`typeof` avoids an error for an undeclared identifier in many situations, but not for a lexical binding that is in the TDZ.

### Example 5 — Declaration vs expression

```js
console.log(typeof a);
console.log(typeof b);

function a() {}
var b = function () {};

console.log(typeof b);
```

**Output**

```text
function
undefined
function
```

---

## 9. Common Interview Traps

1. **“`let` and `const` are not hoisted.”**  
   Better: their bindings are established, but they are uninitialized in the TDZ.

2. **“Hoisting physically moves code to the top.”**  
   No. It is a mental model for declaration and initialization behavior.

3. **“`typeof` always avoids `ReferenceError`.”**  
   No. It throws for a lexical binding accessed in its TDZ.

4. **“`const` makes objects immutable.”**  
   No. It prevents rebinding; object properties may still be changed.

5. **“All functions hoist the same way.”**  
   Function declarations differ from function expressions assigned to variables.

6. **“`var` is function-scoped or global-scoped.”**  
   Correct: `var` is function-scoped, or global-scoped when declared at the top level of a classic script; it is not block-scoped.

---

## 10. Practice Questions — Predict Before Checking

### Q1

```js
console.log(a);
var a = 5;
console.log(a);
```

### Q2

```js
console.log(b);
let b = 8;
```

### Q3

```js
hello();

function hello() {
  console.log("Hi");
}
```

### Q4

```js
start();

var start = function () {
  console.log("Go");
};
```

### Q5

```js
let points = 100;

function check() {
  console.log(points);
  let points = 200;
}

check();
```

### Q6

```js
console.log(typeof fn);

var fn = function () {
  return 1;
};

console.log(typeof fn);
```

### Q7

```js
const config = { mode: "light" };
config.mode = "dark";
console.log(config.mode);
```

### Q8 — Challenge

```js
var x = 1;

function outer() {
  console.log(x);

  var x = 2;

  function inner() {
    console.log(x);
    var x = 3;
    console.log(x);
  }

  inner();
  console.log(x);
}

outer();
console.log(x);
```

---

## 11. Answers

### A1

```text
undefined
5
```

### A2

```text
ReferenceError
```

### A3

```text
Hi
```

### A4

```text
TypeError: start is not a function
```

Exact wording varies.

### A5

```text
ReferenceError
```

### A6

```text
undefined
function
```

### A7

```text
dark
```

### A8

```text
undefined
2
undefined
3
2
1
```

**A8 walkthrough:**

- `outer`'s local `var x` shadows the global `x`, initially `undefined`.
- `outer` assigns local `x = 2`.
- `inner` has its own local `var x`, initially `undefined`.
- `inner` then assigns `x = 3`.
- After `inner` returns, `outer`'s `x` is still `2`.
- The global `x` remains `1`.

---

## 12. One-Minute Revision

- `var` → initialized to `undefined` before assignment.
- `let` / `const` → TDZ until initialized.
- Function declaration → generally callable before its source declaration.
- Function expression → depends on the variable declaration and when its assignment runs.
- TDZ → accessing an uninitialized lexical binding throws `ReferenceError`.
- `const` → cannot reassign the binding; object contents can still change.
- Hoisting → declarations/bindings are established before ordinary execution; code is not literally moved.

**Memory trick:** `var = undefined`, `let/const = TDZ`, function declaration = callable early.
