Call Stack in JavaScript

1. What is the Call Stack?
   The Call Stack is a data structure JavaScript uses to keep track of function calls and their execution order.
   It follows LIFO (Last In, First Out):
   The last function added to the stack is the first one to finish and be removed.

2. Example
   function first() {
   console.log("First");
   second();
   }

function second() {
console.log("Second");
third();
}

function third() {
console.log("Third");
}

first();
Output:
First
Second
Third 3. How the Call Stack Works

1. first() is called and pushed onto the stack.
2. first() calls second(), so second() is pushed on top.
3. second() calls third(), so third() is pushed on top.
4. third() finishes and is popped off the stack.
5. second() finishes and is popped off the stack.
6. first() finishes and is popped off the stack.
   At the deepest point, the stack looks like this:
   |-----------|
   | third() | <- Top
   |-----------|
   | second() |
   |-----------|
   | first() |
   |-----------|
   The functions return in reverse order: third() → second() → first().
7. Real-Life Analogy
   Imagine stacking plates:

- You place Plate A on the table.
- You place Plate B on top of Plate A.
- You place Plate C on top of Plate B.
- You remove Plate C first, then Plate B, then Plate A.
  This is LIFO: Last In, First Out.

5. Call Stack vs. Execution Context

- Execution Context: The environment in which JavaScript code is evaluated and executed.
- Call Stack: The stack JavaScript uses to track active execution contexts.
- Push: Add a new function's execution context to the stack.
- Pop: Remove an execution context when its function finishes.

6. Practice Question
   What is the output of this code?
   function a() {
   console.log("A");
   b();
   console.log("B");
   }

function b() {
console.log("C");
}

a();
Answer:
A
C
B
Why?

1. a() starts and prints A.
2. a() calls b(), which prints C.
3. b() finishes and is removed from the stack.
4. Execution continues inside a(), which prints B.
   Key Takeaway
   Function call → Push onto the Call Stack → Execute → Pop when finished.
   The Call Stack manages the order of function execution. Deep or endless recursion can cause a RangeError: Maximum call stack size exceeded.
