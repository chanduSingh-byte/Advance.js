# JavaScript Execution — Revision Notes

> Beginner-to-intermediate revision notes with examples, output, and practice questions.

## 1. What is JavaScript Execution?

JavaScript runs code using an **execution context**. An execution context is the environment in which JavaScript evaluates code and keeps track of variables, functions, and the current execution state.

For most everyday JavaScript, remember this flow:

1. JavaScript creates the Global Execution Context (GEC).
2. It performs the creation/setup phase.
3. It executes top-level code line by line.
4. When a function is called, a Function Execution Context (FEC) is created.
5. The function context is pushed onto the Call Stack.
6. When the function finishes, its context is popped off the stack.

**Important:** The JavaScript engine's implementation is more detailed than this learning model, but this model is useful for understanding scope, hoisting, and the call stack.

---

## 2. Execution Context

An **Execution Context (EC)** is the environment JavaScript uses to run code.

It keeps track of things such as:

- Variable and function bindings
- Scope and access to outer environments
- The value of `this` (depending on the kind of context)
- The state of the code being evaluated

Common context types you will hear about:

- **Global Execution Context** — created for top-level script execution.
- **Function Execution Context** — created when a function is invoked.
- **Module execution context** — module code has its own scope and semantics.

### Quick example

```js
const course = "JavaScript";

function showCourse() {
  const topic = "Execution Context";
  console.log(course);
  console.log(topic);
}

showCourse();
```

**Output**

```text
JavaScript
Execution Context
```

`showCourse()` can access `topic` from its own scope and `course` from the outer/global scope.

---

## 3. Global Execution Context (GEC)

The **Global Execution Context** is created when a script begins running.

It handles top-level code. In a classic browser script, top-level `var` declarations and top-level `this` have special global behavior. In ES modules and Node.js, some of those details differ.

### Example

```js
var company = "SCHERDEL";
let role = "IT Support";

function greet() {
  console.log("Hello", role);
}

greet();
console.log(company);
```

**Output**

```text
Hello IT Support
SCHERDEL
```

### Remember

- The global context is created before the script's top-level statements execute.
- Global lexical declarations (`let`, `const`, `class`) and `var` do not behave identically.
- Avoid saying that every global variable automatically becomes a property of `globalThis`; this depends on how and where the code runs.

---

## 4. Function Execution Context (FEC)

A new **Function Execution Context** is created when a function is called. Each invocation gets its own local execution state.

### Example

```js
function add(a, b) {
  const result = a + b;
  console.log(result);
}

add(10, 20);
add(5, 7);
```

**Output**

```text
30
12
```

Each call has its own parameter values and local `result`.

### Key points

- Function parameters and local declarations belong to that invocation's environment.
- Calling the same function again creates a new invocation context.
- A function can access bindings from outer lexical scopes through the scope chain.

---

## 5. Creation Phase vs Execution Phase

A common teaching model divides context setup and running into two phases.

### A. Creation / setup phase

Before executing the statements in a context, JavaScript establishes the relevant bindings and environment.

For learning, remember:

- Function declarations can generally be called before their declaration appears.
- `var` bindings are initialized to `undefined` before normal statement execution.
- `let` and `const` bindings exist but are uninitialized until their declaration is evaluated. Accessing them too early causes a **ReferenceError** because they are in the Temporal Dead Zone (TDZ).
- Function expressions follow the rules of the variable used to store them.

### B. Execution phase

JavaScript evaluates statements in order:

- Assignments update values.
- Expressions are evaluated.
- Functions are called.
- `let`/`const` declarations are initialized when execution reaches them.

### Example: `var` and hoisting

```js
console.log(score);
var score = 50;
console.log(score);
```

**Output**

```text
undefined
50
```

A useful mental model is that the `var` binding exists and starts as `undefined`; the assignment `score = 50` happens when execution reaches that line.

### Example: function declaration

```js
sayHi();

function sayHi() {
  console.log("Hi!");
}
```

**Output**

```text
Hi!
```

Function declarations are initialized during setup, so this call works.

### Example: `let` Temporal Dead Zone

```js
console.log(level);
let level = 3;
```

**Output**

```text
ReferenceError
```

The exact error wording varies by engine. The declaration is not safely readable before its initialization line.

### Example: function expression

```js
run();

var run = function () {
  console.log("Running");
};
```

**Output**

```text
TypeError: run is not a function
```

At the time `run()` is evaluated, `run` is `undefined`. The call therefore fails. (The exact error wording may vary.)

---

## 6. Call Stack

The **Call Stack** tracks which function is currently running. It follows **LIFO**: Last In, First Out.

- Calling a function pushes its execution frame onto the stack.
- Returning from a function removes its frame.
- A nested function call pauses the caller until the nested call returns.

### Example

```js
function first() {
  console.log("first: start");
  second();
  console.log("first: end");
}

function second() {
  console.log("second");
}

first();
```

**Output**

```text
first: start
second
first: end
```

### Stack trace (conceptual)

```text
Call first()
  first starts
  Call second()
    second runs and returns
  first resumes and returns
```

The global/script frame is the base context in this simplified picture. Actual engine stack-frame details are implementation-specific.

---

## 7. Intermediate Example 1 — Creation and Execution

Predict the output before reading the answer.

```js
console.log(a);

var a = 10;

function test() {
  console.log(a);
  var a = 20;
  console.log(a);
}

test();
console.log(a);
```

**Output**

```text
undefined
undefined
20
10
```

**Why?**

- Global `a` starts as `undefined`, then becomes `10`.
- Inside `test`, the local `var a` shadows the global `a`.
- The local `a` starts as `undefined`, then becomes `20`.
- The local variable does not change the global `a`.

---

## 8. Intermediate Example 2 — Function Calls and Stack Order

```js
function alpha() {
  console.log("A1");
  beta();
  console.log("A2");
}

function beta() {
  console.log("B1");
  gamma();
  console.log("B2");
}

function gamma() {
  console.log("C");
}

alpha();
```

**Output**

```text
A1
B1
C
B2
A2
```

**Why?** `alpha` calls `beta`; `beta` calls `gamma`. `gamma` finishes first, then `beta` resumes, then `alpha` resumes.

---

## 9. Intermediate Example 3 — Parameters and Local Variables

```js
let value = 100;

function change(value) {
  value = value + 1;
  console.log("inside:", value);
}

change(5);
console.log("outside:", value);
```

**Output**

```text
inside: 6
outside: 100
```

**Why?** The parameter named `value` is local to this function call and shadows the outer `value`.

---

## 10. Intermediate Example 4 — Declaration vs Expression

```js
console.log(typeof declaredFn);
console.log(typeof expressionFn);

function declaredFn() {
  return "hello";
}

var expressionFn = function () {
  return "world";
};
```

**Output**

```text
function
undefined
```

**Why?** The function declaration is available during setup. The `var` binding exists but its assignment to a function happens later.

---

## 11. Intermediate Example 5 — Nested Stack with Return Values

```js
function multiply(n) {
  console.log("M", n);
  return n * 2;
}

function calculate(n) {
  console.log("C", n);
  const result = multiply(n + 1);
  console.log("R", result);
  return result + 1;
}

const finalValue = calculate(3);
console.log("F", finalValue);
```

**Output**

```text
C 3
M 4
R 8
F 9
```

**Why?**

1. `calculate(3)` logs `C 3`.
2. It calls `multiply(4)`, which logs `M 4` and returns `8`.
3. `calculate` resumes, logs `R 8`, and returns `9`.
4. The global code logs `F 9`.

---

## 12. Common Interview Mistakes

1. **“Hoisting moves code to the top.”**  
   More accurately, declarations/bindings are established during setup; source code is not literally rearranged.

2. **“All variables are `undefined` before declaration.”**  
   Not true. `let` and `const` are uninitialized in the TDZ and cannot be accessed before initialization.

3. **“A function gets one context forever.”**  
   Each function invocation has its own execution state.

4. **“The call stack stores every variable permanently.”**  
   The stack tracks active calls/frames. Lexical environments and closures can outlive a call when referenced; engine memory management is more nuanced.

5. **“`var`, `let`, and `const` hoist the same way.”**  
   Their binding and initialization rules differ.

6. **“Browser global behavior is identical to Node.js.”**  
   Classic browser scripts, ES modules, and Node.js have different top-level scope and `this` behavior.

---

## 13. Fast Revision Sheet

| Concept                      | Remember this                                                           |
| ---------------------------- | ----------------------------------------------------------------------- |
| Execution Context            | Environment used to evaluate code                                       |
| GEC                          | Created for top-level script execution                                  |
| FEC                          | Created for each function invocation                                    |
| Creation/setup phase         | Establishes bindings and initializes them according to declaration type |
| Execution phase              | Runs statements and evaluates expressions in order                      |
| `var`                        | Binding initialized to `undefined` before its assignment runs           |
| `let` / `const`              | TDZ until declaration initialization                                    |
| Function declaration         | Can generally be called before its source declaration                   |
| Function expression in `var` | Variable exists first; function assignment happens at its line          |
| Call Stack                   | Tracks active calls; LIFO order                                         |
| Return                       | Function finishes and caller resumes                                    |
| Shadowing                    | Inner binding with same name takes precedence in its scope              |

### One-line memory trick

**Context is the environment, phases set up then run code, and the Call Stack tracks active function calls.**

---

## 14. Practice Questions — Try First!

Predict each output. Answers are below the questions.

### Q1 — `var` and local shadowing

```js
var x = 1;

function demo() {
  console.log(x);
  var x = 2;
  console.log(x);
}

demo();
console.log(x);
```

### Q2 — Stack order

```js
function one() {
  console.log(1);
  two();
  console.log(2);
}

function two() {
  console.log(3);
  three();
  console.log(4);
}

function three() {
  console.log(5);
}

one();
```

### Q3 — Function declaration vs `var`

```js
console.log(typeof f);
console.log(n);

function f() {}
var n = 7;
```

### Q4 — TDZ

```js
let count = 10;

function show() {
  console.log(count);
  let count = 20;
}

show();
```

### Q5 — Return and stack

```js
function inner(n) {
  console.log("I", n);
  return n + 2;
}

function outer(n) {
  console.log("O", n);
  const x = inner(n * 2);
  console.log("X", x);
  return x - 1;
}

console.log("Z", outer(3));
```

---

## 15. Practice Answers

### A1

```text
undefined
2
1
```

The local `var x` shadows the global `x` inside `demo` and starts as `undefined`.

### A2

```text
1
3
5
4
2
```

Nested calls return in reverse order: `three`, then `two`, then `one`.

### A3

```text
function
undefined
```

The function declaration is initialized during setup; `n` is still `undefined` before its assignment.

### A4

```text
ReferenceError
```

The local `let count` shadows the outer `count` throughout the function's lexical scope, but it is uninitialized before its declaration executes. This is the TDZ.

### A5

```text
O 3
I 6
X 8
Z 7
```

`outer(3)` calls `inner(6)`, gets `8`, logs it, and returns `7`.

---

## 16. Recommended Revision Method

1. Read sections 1–6 once.
2. Close the notes and explain GEC, FEC, setup/execution, and Call Stack aloud.
3. Predict the intermediate examples without running them.
4. Draw the call order for each nested-call example.
5. Reattempt Q1–Q5 the next day.
6. If an answer is wrong, identify whether the cause was hoisting, scope/shadowing, TDZ, or stack order.

**Target:** You should be able to predict output and explain _why_ each line runs in that order—not just memorize the output.
