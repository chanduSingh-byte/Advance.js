# 🚀 JavaScript Advanced & Interview-Level Roadmap

A structured, dependency-ordered roadmap to master Advanced JavaScript—from engine internals and memory management to asynchronous architecture, browser APIs, and senior-level interview polyfills.

---

## 🧠 Phase 1: Engine Internals & Memory Management

_Understand how JavaScript code is parsed, executed, and stored under the hood before diving into complex patterns._

### 1. JavaScript Execution

- [ ] Execution Context
- [ ] Global Execution Context (GEC)
- [ ] Function Execution Context (FEC)
- [ ] Creation Phase vs. Execution Phase
- [ ] Call Stack

### 2. Hoisting & Temporal Dead Zone

- [ ] `var` Hoisting
- [ ] `let` & `const` Hoisting
- [ ] Function Hoisting (Declarations vs. Expressions)
- [ ] Temporal Dead Zone (TDZ)

### 3. Scope & Closures ⭐⭐

- [ ] Global Scope
- [ ] Function Scope
- [ ] Block Scope
- [ ] Lexical Scope & Lexical Environment
- [ ] Scope Chain
- [ ] Closures (Practical uses: data privacy, state preservation)

### 4. Memory Management

- [ ] Stack vs. Heap Memory
- [ ] Memory Life Cycle (Allocation, Usage, Release)
- [ ] Garbage Collection (Mark-and-Sweep Algorithm)
- [ ] Common Memory Leaks (Timers, Closures, Detached DOM nodes)
- [ ] Reference Management

---

## ⚙️ Phase 2: Functions, Functional Programming & `this`

_Master first-class functions, execution context binding, and functional paradigms._

### 5. Functions & Higher-Order Functions

- [ ] First-Class Functions
- [ ] Callback Functions
- [ ] Higher-Order Functions (HOF)
- [ ] Function as Argument
- [ ] Function Returning Function
- [ ] IIFE (Immediately Invoked Function Expressions)

### 6. Functional Programming Concepts

- [ ] Pure Functions
- [ ] Side Effects
- [ ] Immutability
- [ ] Function Composition & Piping
- [ ] **Currying & Partial Application** _(e.g., `sum(1)(2)(3)`)_
- [ ] **Memoization & Caching**

### 7. The `this` Keyword ⭐⭐

- [ ] `this` in Global Space (`window` / `globalThis`)
- [ ] `this` in Objects (Implicit Binding)
- [ ] `this` in Normal Functions (Strict vs. Non-Strict Mode)
- [ ] `this` in Arrow Functions (Lexical `this`)
- [ ] Explicit Binding: `call()`, `apply()`, `bind()`
- [ ] Re-binding & Precedence Rules (`new` > explicit > implicit > default)

---

## 🧱 Phase 3: Objects, Prototypes & OOP

_Deep dive into JavaScript's prototypal nature, object manipulation, and modern class syntax._

### 8. Advanced Objects

- [ ] `Object.keys()`, `Object.values()`, `Object.entries()`, `Object.fromEntries()`
- [ ] `Object.assign()`
- [ ] Object Immutability: `Object.freeze()` vs. `Object.seal()` vs. `Object.preventExtensions()`
- [ ] **Property Descriptors (`writable`, `enumerable`, `configurable`, `Object.defineProperty`)**
- [ ] **Getters & Setters (`get` / `set`)**
- [ ] **Shallow Copy vs. Deep Copy (`structuredClone()`)**
- [ ] **Metaprogramming: `Proxy` & `Reflect`**

### 9. Prototypes & Inheritance ⭐⭐⭐

- [ ] Constructor Functions & the `new` Keyword
- [ ] `prototype` vs. `__proto__` (`Object.getPrototypeOf` / `Object.setPrototypeOf`)
- [ ] The Prototype Chain
- [ ] Prototypal Inheritance (`Object.create()`)

### 10. Classes & OOP

- [ ] ES6 `class` Syntax & `constructor`
- [ ] Instance, Static (`static`), and Private (`#`) Methods/Fields
- [ ] Inheritance (`extends` & `super`)
- [ ] OOP Pillars in JS: Encapsulation, Polymorphism, Abstraction

---

## 📦 Phase 4: Modern Syntax, Data Structures & Iteration

_Write clean, modern JavaScript and utilize specialized collection types._

### 11. Modern JavaScript Syntax (ES6+)

- [ ] Destructuring (Arrays & Nested Objects)
- [ ] Spread Operator (`...`) vs. Rest Operator (`...`)
- [ ] Optional Chaining (`?.`)
- [ ] Nullish Coalescing (`??`) & Logical Assignment (`??=`, `||=`, `&&=`)
- [ ] Default Parameters
- [ ] Template Literals & Tagged Templates

### 12. Advanced Array Methods

- [ ] Iteration & Transformation: `map()`, `filter()`, `reduce()`, `reduceRight()`, `forEach()`
- [ ] Searching: `find()`, `findIndex()`, `findLast()`, `findLastIndex()`, `includes()`
- [ ] Validation: `some()`, `every()`
- [ ] Manipulation: `slice()`, `splice()`, `sort()`, `flat()`, `flatMap()`
- [ ] **Modern Non-Mutating Methods: `toSorted()`, `toReversed()`, `toSpliced()`, `with()`**
- [ ] **Grouping: `Object.groupBy()` / `Map.groupBy()`**

### 13. Map & Set

- [ ] `Map` (vs. plain Objects)
- [ ] `Set` (Deduplication & Set Operations)
- [ ] `WeakMap` & `WeakSet` (Garbage collection benefits & use cases)

### 14. Symbols, Iterators & Generators

- [ ] `Symbol()` & Unique Property Keys
- [ ] Well-Known Symbols (`Symbol.iterator`, `Symbol.toPrimitive`)
- [ ] Iterables & Custom Iterators
- [ ] Generator Functions (`function*`) & `yield`
- [ ] Controlling Execution Flow with Generators

### 15. Regular Expressions (Regex)

- [ ] Regex Syntax & Flags (`g`, `i`, `m`, `s`, `u`, `y`)
- [ ] Character Classes & Quantifiers
- [ ] Capturing Groups & Lookaheads/Lookbehinds
- [ ] String Validation & Extraction (`test()`, `match()`, `matchAll()`, `replace()`)

---

## ⏳ Phase 5: Asynchronous JavaScript & Networking

_Master the single-threaded concurrency model, promises, and API communication._

### 16. Event Loop & Concurrency Model ⭐⭐⭐

- [ ] Single-Threaded Nature of JS
- [ ] Call Stack & Web APIs
- [ ] Callback / Task Queue (Macrotask Queue)
- [ ] Microtask Queue (`Promise` callbacks, `queueMicrotask`, `MutationObserver`)
- [ ] Event Loop Tick & Starvation
- [ ] `requestAnimationFrame` timing

### 17. Promises & Async/Await

- [ ] Callback Hell & Inversion of Control
- [ ] `Promise` Lifecycle & States (`pending`, `fulfilled`, `rejected`)
- [ ] Consuming Promises: `.then()`, `.catch()`, `.finally()`
- [ ] Promise Chaining
- [ ] `async` & `await` (Syntactic sugar over Promises/Generators)
- [ ] Top-Level `await`

### 18. Promise Concurrency Methods

- [ ] `Promise.all()` (Fail-fast parallel execution)
- [ ] `Promise.allSettled()` (Wait for all regardless of rejection)
- [ ] `Promise.race()` (First to settle wins, e.g., timeouts)
- [ ] `Promise.any()` (First to fulfill wins)
- [ ] `Promise.withResolvers()`

### 19. Error Handling

- [ ] Synchronous `try...catch...finally`
- [ ] Asynchronous Error Handling (`try/catch` in `async/await` vs `.catch()`)
- [ ] `throw` Statement
- [ ] Custom Error Classes (`class CustomError extends Error`)

### 20. Fetch API & Network Requests

- [ ] Fetch API Basics
- [ ] HTTP Methods: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- [ ] Request/Response Headers, CORS, & JSON Serialization
- [ ] HTTP Status Codes & Proper API Error Handling
- [ ] **Cancelling Requests with `AbortController` & `AbortSignal`**

---

## 🌐 Phase 6: Browser Environment, DOM & Performance

_Optimize rendering, handle user interactions efficiently, and manage client-side data._

### 21. DOM & Event Propagation

- [ ] DOM Tree Traversal & Dynamic DOM Manipulation (`DocumentFragment`)
- [ ] Event Propagation Phases:
  - [ ] Event Capturing (Trickling down)
  - [ ] Target Phase
  - [ ] Event Bubbling (Bubbling up)
- [ ] **Event Delegation** (Memory & performance benefits)
- [ ] `event.preventDefault()` vs. `event.stopPropagation()` vs. `event.stopImmediatePropagation()`

### 22. Performance: Debouncing, Throttling & Observers ⭐⭐

- [ ] **Debouncing** (Search bar optimization, resize events)
- [ ] **Throttling** (Scroll events, button spam prevention, rate limiting)
- [ ] **`IntersectionObserver`** (Lazy loading, infinite scroll)
- [ ] **`MutationObserver`** & **`ResizeObserver`**
- [ ] **Web Workers** (Offloading heavy CPU computations off the main thread)

### 23. Browser Storage

- [ ] `localStorage` vs. `sessionStorage`
- [ ] Cookies (`HttpOnly`, `Secure`, `SameSite` flags)
- [ ] **IndexedDB** (Storing large structured data)
- [ ] Storage Limits, Security (XSS/CSRF implications), & Management

---

## 🏗️ Phase 7: Architecture, Modules & Interview Polyfills

_Structure scalable applications and practice coding native utilities from scratch._

### 24. ES Modules (ESM)

- [ ] Named Exports (`export`) & Default Exports (`export default`)
- [ ] `import` Syntax & Aliases
- [ ] **Dynamic Imports (`import()`)** for Code Splitting & Lazy Loading
- [ ] ES Modules vs. CommonJS (`require` / `module.exports`)

### 25. JavaScript Design Patterns

- [ ] Module Pattern
- [ ] Singleton Pattern
- [ ] Factory Pattern
- [ ] Observer / Pub-Sub Pattern
- [ ] Strategy Pattern
- [ ] Proxy / Decorator Pattern

### 26. Must-Know Interview Polyfills (Write from Scratch) ⭐⭐⭐

- [ ] Array Methods: `Array.prototype.myMap`, `myFilter`, `myReduce`, `myFlat`
- [ ] Function Methods: `Function.prototype.myCall`, `myApply`, `myBind`
- [ ] Async Utilities: `Promise.myAll`, `Promise.myRace`, `Promise.myAllSettled`, `Promise.myAny`
- [ ] Performance Utilities: `debounce()`, `throttle()`, `memoize()`, `curry()`
- [ ] Object Utilities: Custom `deepClone()` & `deepEqual()`
