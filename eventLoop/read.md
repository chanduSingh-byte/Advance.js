# ⭐ JavaScript Event Loop & Runtime Architecture

JavaScript is a **single-threaded, non-blocking, asynchronous** programming language.
Because it only has **one Call Stack**, it can only execute one line of code at a time. To run tasks in the background without freezing the browser, JavaScript relies on a team of components working together.

---

## 🏗️ Complete Architecture Diagram

```text
+-----------------------------------------------------------------------+
|                        BROWSER / NODE.JS RUNTIME                      |
|                                                                       |
|   +-----------------------------------+    +----------------------+   |
|   |         JAVASCRIPT ENGINE         |    |       WEB APIs       |   |
|   |                                   |    |  (C++ Browser Threads)|  |
|   |  +--------------+  +-----------+  |    |                      |   |
|   |  | Memory Heap  |  | Call Stack|  |--->| - setTimeout / Timer |   |
|   |  |              |  |           |  |    | - fetch (Network)    |   |
|   |  | (Stores Vars |  | (Executes |  |    | - DOM Events (click) |   |
|   |  |  & Objects)  |  |   Code)   |  |    |                      |   |
|   |  +--------------+  +-----------+  |    +----------+-----------+   |
|   +--------------------------^--------+               |               |
|                              |                        |               |
|                        [ EVENT LOOP ]                 | (When done,   |
|                     (Traffic Controller)              |  pushes to    |
|                              |                        |  queues)      |
|   +--------------------------+------------------------v-----------+   |
|   |                                                               |   |
|   |  1. HIGH PRIORITY: Microtask Queue (Job Queue)                |   |
|   |     [ Promise.then, queueMicrotask, MutationObserver ]        |   |
|   |     *Rule: Run ALL tasks until completely empty!*             |   |
|   |                                                               |   |
|   |  2. LOW PRIORITY: Callback Queue / Macrotask Queue            |   |
|   |     [ setTimeout, setInterval, DOM Events, I/O ]              |   |
|   |     *Rule: Run ONLY ONE task per loop cycle!*                 |   |
|   |                                                               |   |
|   +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
```

---

## 🧩 1. Memory Heap _(Added Component)_

### What is it in simple words?

The **Memory Heap** is like a giant storage warehouse. Whenever you create variables, objects, or functions (`let user = { name: "Aman" }`), JavaScript stores them here in an unstructured way.

### Syntax & Example:

```javascript
// Stored in the Memory Heap
const userProfile = {
  id: 101,
  name: "Rahul",
};
const numbers = [10, 20, 30];
```

---

## 📚 2. Call Stack

### What is it in simple words?

The **Call Stack** is JavaScript's "To-Do List" for immediate, synchronous code. It works on **LIFO (Last In, First Out)**—like a stack of plates. The last plate you put on top is the first one you take off.

- When a function is called, it is **pushed** onto the top of the stack.
- When a function finishes (`return`), it is **popped** off the stack.

### Syntax & Example:

```javascript
function multiply(a, b) {
  return a * b; // 3. Added to top of stack, finishes first, pops off
}

function printSquare(n) {
  const result = multiply(n, n); // 2. Added to stack, calls multiply()
  console.log(result); // 4. Logs 25, then pops off
}

printSquare(5); // 1. Pushed to stack first
```

---

## 🌐 3. Web APIs

### What is it in simple words?

`setTimeout`, `fetch`, and `document.addEventListener` are **not** actually part of core JavaScript! They are superpowers given to JavaScript by the **Browser** (written in C++).
When JavaScript sees a timer or a network request, it hands that job over to the **Web APIs** so the Call Stack can keep moving without waiting.

### Common Web APIs:

- **Timers:** `setTimeout()`, `setInterval()`
- **Network:** `fetch()`, `XMLHttpRequest`
- **DOM:** `document.getElementById()`, `addEventListener('click', ...)`
- **Storage:** `localStorage`, `sessionStorage`

### Syntax & Example:

```javascript
console.log("Start");

// Handed over to Browser Web API to count for 2 seconds in the background
setTimeout(() => {
  console.log("2 seconds finished!");
}, 2000);

console.log("End"); // Runs immediately without waiting 2 seconds!
```

---

## ⚡ 4. Microtask Queue (Job Queue)

### What is it in simple words?

Think of the **Microtask Queue** as the **VIP Fast-Track Line** at an airport.
As soon as the Call Stack is completely empty, JavaScript checks the VIP line first. It will execute **every single task** in the Microtask Queue until the line is 100% empty—even if a microtask adds another new microtask while running!

### What goes into the Microtask Queue?

1. `Promise.then()`, `.catch()`, `.finally()`
2. `async / await` (the code _after_ the `await` keyword)
3. `queueMicrotask()`
4. `MutationObserver` (watches for HTML DOM changes)
5. `process.nextTick()` _(Node.js only - ultra-high priority)_

### Syntax & Example:

```javascript
console.log("1: Normal Sync Code");

Promise.resolve().then(() => {
  console.log("2: VIP Promise (Microtask)");
});

queueMicrotask(() => {
  console.log("3: VIP queueMicrotask (Microtask)");
});

console.log("4: Normal Sync Code");

/* OUTPUT:
1: Normal Sync Code
4: Normal Sync Code
2: VIP Promise (Microtask)
3: VIP queueMicrotask (Microtask)
*/
```

---

## 🐢 5. Callback Queue / Macrotask Queue (Task Queue)

### What is it in simple words?

> **Important Note:** **Callback Queue**, **Macrotask Queue**, and **Task Queue** are all **different names for the exact same queue!**

Think of the **Callback / Macrotask Queue** as the **Regular Economy Line** at the airport.
When a Web API finishes its job (e.g., a 2-second timer finishes, or a user clicks a button), it sends the callback function to this queue.

**The Strict Rule:** The Event Loop only picks **ONE** task from the Macrotask Queue at a time. After running that one task, it immediately goes back to check if any new VIP tasks arrived in the Microtask Queue!

### What goes into the Callback / Macrotask Queue?

1. `setTimeout()` & `setInterval()`
2. DOM Event Listeners (`click`, `scroll`, `keydown`)
3. `setImmediate()` _(Node.js only)_
4. Main `<script>` file execution

### Syntax & Example:

```javascript
setTimeout(() => {
  console.log("Macrotask 1: Timer 0ms");
}, 0);

setTimeout(() => {
  console.log("Macrotask 2: Another Timer 0ms");
}, 0);

console.log("Sync Code Runs First!");

/* OUTPUT:
Sync Code Runs First!
Macrotask 1: Timer 0ms
Macrotask 2: Another Timer 0ms
*/
```

---

## 🔄 6. The Event Loop ⭐

### What is it in simple words?

The **Event Loop** is an endless `while(true)` loop that acts like a **Traffic Police Officer** standing between the **Call Stack** and the **Queues**.

It follows this exact 5-step checklist forever:

1. **Check Call Stack:** Is the Call Stack empty? If NO, wait until it is empty.
2. **Check Microtask Queue (VIP):** If Call Stack is empty, run **ALL** tasks in the Microtask Queue until it is completely empty.
3. **Browser UI Render _(Added Component)_:** If the browser screen needs to update visuals/animations (`requestAnimationFrame`), repaint the screen now.
4. **Check Macrotask / Callback Queue:** Pick **ONLY ONE** (the oldest) task from the Callback Queue and push it to the Call Stack.
5. **Repeat:** Go back to Step 1!

---

## ⚠️ 7. Bonus Missing Concepts (Interview Favorites)

### A. `requestAnimationFrame` (Rendering Queue)

Runs right before the browser repaints the screen (usually 60 times per second). It sits between the Microtask Queue and the Macrotask Queue.

```javascript
requestAnimationFrame(() => {
  console.log("Runs right before browser paints the screen!");
});
```

### B. Microtask Starvation (Freezing the Browser)

Because the Event Loop refuses to move to the Callback Queue until the Microtask Queue is empty, if you write a microtask that keeps creating another microtask infinitely, the Callback Queue and Browser UI will **starve** (freeze forever).

```javascript
// ❌ DANGER: This will freeze your browser tab!
function freezeBrowser() {
  Promise.resolve().then(freezeBrowser);
}
```

---

## 🧪 Master Code Example (Putting It All Together)

Copy and paste this into your browser console (`F12`) to see every single component work together:

```javascript
console.log("1. [Call Stack] Script Start");

// Handed to Web API -> Pushed to Callback/Macrotask Queue
setTimeout(() => {
  console.log("2. [Macrotask Queue] setTimeout 1");

  // Microtask inside a Macrotask!
  Promise.resolve().then(() => {
    console.log("3. [Microtask inside Macrotask] Promise inside setTimeout");
  });
}, 0);

// Handed to Web API -> Pushed to Callback/Macrotask Queue
setTimeout(() => {
  console.log("4. [Macrotask Queue] setTimeout 2");
}, 0);

// Pushed directly to Microtask Queue
Promise.resolve()
  .then(() => {
    console.log("5. [Microtask Queue] Promise 1");
  })
  .then(() => {
    console.log("6. [Microtask Queue] Promise 2 (Chained)");
  });

// Pushed directly to Microtask Queue
queueMicrotask(() => {
  console.log("7. [Microtask Queue] queueMicrotask");
});

console.log("8. [Call Stack] Script End");
```

### 🎯 Final Output & Step-by-Step Explanation:

```text
1. [Call Stack] Script Start
8. [Call Stack] Script End
5. [Microtask Queue] Promise 1
7. [Microtask Queue] queueMicrotask
6. [Microtask Queue] Promise 2 (Chained)
2. [Macrotask Queue] setTimeout 1
3. [Microtask inside Macrotask] Promise inside setTimeout
4. [Macrotask Queue] setTimeout 2
```

#### Why did it print in this exact order?

1. **`1` and `8` run first:** They are synchronous and go straight onto the **Call Stack**.
2. **Call Stack is now empty!** The **Event Loop** wakes up and looks at the **Microtask Queue (VIP)**.
3. **`5` and `7` run next:** Both were waiting in the Microtask Queue. When `5` finishes, it unlocks the chained `.then()` (`6`) and adds it to the back of the Microtask Queue.
4. **`6` runs next:** Because the Event Loop must empty the **entire** Microtask Queue before moving on, `6` runs immediately.
5. **Microtask Queue is now empty!** The Event Loop moves to the **Callback / Macrotask Queue** and picks **ONLY ONE** task (`setTimeout 1`).
6. **`2` runs:** Inside `setTimeout 1`, a new Promise (`3`) is created and placed into the Microtask Queue.
7. **Event Loop checks Microtasks again!** Before running `setTimeout 2`, the Event Loop sees `3` in the VIP Microtask Queue and runs **`3`** immediately.
8. **`4` runs last:** Finally, the Event Loop picks the last task from the Callback / Macrotask Queue (`setTimeout 2`).

---

## 📊 Quick Cheat Sheet Summary

| Component                      | Real-Life Analogy      | Priority            | Execution Rule                                        |
| :----------------------------- | :--------------------- | :------------------ | :---------------------------------------------------- |
| **Memory Heap**                | Storage Warehouse      | N/A                 | Stores variables, objects, and functions              |
| **Call Stack**                 | Chef's Cutting Board   | **1st (Immediate)** | Runs synchronous code one line at a time (LIFO)       |
| **Web APIs**                   | Kitchen Assistants     | Background          | Handles timers, network requests, DOM events          |
| **Microtask Queue**            | VIP Fast-Track Line    | **2nd (High)**      | Runs **ALL** tasks until 100% empty (Promises)        |
| **Callback / Macrotask Queue** | Regular Economy Line   | **3rd (Low)**       | Runs **ONLY 1** task per cycle (`setTimeout`, clicks) |
| **Event Loop**                 | Traffic Police Officer | Continuous          | Moves tasks from Queues to Call Stack when empty      |
