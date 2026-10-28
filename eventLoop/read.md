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
|   |                                   |    |q(C++ Browser Threads)|   |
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


🧩 1. Memory Heap (Added Component)

What is it in simple words?

The Memory Heap is like a giant storage warehouse. Whenever you create variables, objects, or functions (let user = { name: "Aman" }), JavaScript stores them here in an unstructured way.



```
