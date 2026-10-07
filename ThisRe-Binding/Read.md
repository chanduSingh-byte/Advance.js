# JavaScript `this` Keyword: Notes (Hinglish)

## Topics

1. `this` in Objects
2. `this` in Normal Functions
3. `this` in Arrow Functions
4. `call()`
5. `apply()`
6. `bind()`
7. Re-binding
8. Summary and Practice

---

## 0. Basic Idea

`this` ka matlab hai **"mera"**. Jaise "mera naam Ravi hai" aur "mera naam Asha hai" mein "mera" badalta rehta hai, waise hi `this` badalta rehta hai.

**Golden Rule:**

> `this` ki value is baat se decide hoti hai ki function **kaise call hua**, is baat se nahi ki function **kahan likha hai**.

Exception: **Arrow function** (wo `this` wahan se leta hai jahan likha gaya hai).

---

## 1. `this` in Objects

Jab function object ke andar hota hai to use **method** kehte hain. `object.method()` likhne par **dot ke left wala object hi `this` ban jata hai**.

```js
const user = {
  name: "Asha",
  greet() {
    console.log("Mera naam " + this.name);
  },
};

user.greet(); // Mera naam Asha
```

**Steps:**

1. `user.greet()` call hua
2. Dot ke left mein `user` hai
3. Isliye `this = user`
4. `this.name` = `user.name` = `"Asha"`

### Ek function, alag objects

```js
function greet() {
  console.log("Mera naam " + this.name);
}

const user1 = { name: "Asha", greet: greet };
const user2 = { name: "Ravi", greet: greet };

user1.greet(); // Mera naam Asha
user2.greet(); // Mera naam Ravi
```

Function same hai, lekin `this` call karne wale object ke hisaab se badal gaya.

### `this` kho jana (common problem)

```js
const user = {
  name: "Asha",
  greet() {
    console.log("Mera naam " + this.name);
  },
};

const fn = user.greet; // sirf function nikala, object nahi
fn(); // Mera naam undefined
```

`fn()` ke dot ke left mein kuch nahi hai, isliye `this` ko `user` nahi mila.

---

## 2. `this` in Normal Functions

Jab function akela call hota hai (`show()`), to dot ke left mein koi object nahi hota.

| Mode                                        | `this` ki value                     |
| ------------------------------------------- | ----------------------------------- |
| Normal (non-strict) mode                    | `window` (browser ka global object) |
| Strict mode (`"use strict"`, class, module) | `undefined`                         |

```js
function show() {
  console.log(this);
}

show(); // window
```

```js
"use strict";

function show() {
  console.log(this);
}

show(); // undefined
```

### Sabse common bug: callback mein `this` kho jana

```js
const timer = {
  seconds: 5,
  start() {
    setTimeout(function () {
      console.log(this.seconds);
    }, 1000);
  },
};

timer.start(); // undefined
```

**Kyun?**

1. `timer.start()` call hua, to `start` ke andar `this = timer` (sahi).
2. Lekin andar wala function `setTimeout` ne baad mein **akela** call kiya.
3. Akela call hua, to `this = window` (ya `undefined`).
4. `window.seconds` exist nahi karta, isliye `undefined`.

**Solution:** arrow function ya `bind()` (aage dekho).

---

## 3. `this` in Arrow Functions

Arrow function (`() => {}`) ka **apna `this` hota hi nahi**. Wo **bahar ke (surrounding) scope ka `this`** use karta hai, wahi jahan wo likha gaya hai. Ye baad mein badla nahi ja sakta.

```js
const timer = {
  seconds: 5,
  start() {
    setTimeout(() => {
      console.log(this.seconds);
    }, 1000);
  },
};

timer.start(); // 5
```

**Steps:**

1. `timer.start()` call hua, `start` ke andar `this = timer`
2. Arrow function `start` ke andar likha hai
3. Arrow function ne `start` ka `this` utha liya
4. `this.seconds` = `5`

### Arrow function ko object method mat banao

```js
const user = {
  name: "Asha",
  greet: () => {
    console.log("Mera naam " + this.name);
  },
};

user.greet(); // Mera naam undefined
```

Object ke `{}` se naya `this` nahi banta. Arrow function object ke **bahar** ka `this` leta hai.

### Rules

- Object ke method ke liye: **normal function** (`greet() {}`)
- Method ke andar callback ke liye: **arrow function**
- `call`, `apply`, `bind` arrow function ka `this` **nahi badal sakte**

---

## 4. `call()`

`call()` se hum **khud decide karte hain** ki `this` kaun hoga. Ye function ko **turant chala deta hai**.

**Syntax:** `function.call(thisValue, arg1, arg2, ...)`

```js
function intro() {
  console.log("Mera naam " + this.name);
}

const person1 = { name: "Ravi" };
const person2 = { name: "Asha" };

intro.call(person1); // Mera naam Ravi
intro.call(person2); // Mera naam Asha
```

### Arguments ke saath (comma se)

```js
function intro(city, country) {
  console.log(this.name + " " + city + ", " + country + " se hai");
}

const person = { name: "Ravi" };

intro.call(person, "Jaipur", "India"); // Ravi Jaipur, India se hai
```

### Use case: dusre object ka method use karna (method borrowing)

```js
const user1 = {
  name: "Asha",
  show() {
    console.log(this.name);
  },
};

const user2 = { name: "Ravi" };

user1.show.call(user2); // Ravi
```

---

## 5. `apply()`

`apply()` bilkul `call()` jaisa hai. Fark sirf ye hai ki arguments **array mein** dete hain.

**Syntax:** `function.apply(thisValue, [arg1, arg2, ...])`

```js
function intro(city, country) {
  console.log(this.name + " " + city + ", " + country + " se hai");
}

const person = { name: "Ravi" };

intro.apply(person, ["Jaipur", "India"]); // Ravi Jaipur, India se hai
```

**Yaad rakhne ka trick:**

- **C**all = **C**omma
- **A**pply = **A**rray

### Use case: array ka max/min nikalna

```js
const numbers = [3, 9, 4];

Math.max.apply(null, numbers); // 9

// Aaj kal spread operator use hota hai:
Math.max(...numbers); // 9
```

---

## 6. `bind()`

`bind()` function ko **chalata nahi hai**. Wo ek **naya function** return karta hai jisme `this` **hamesha ke liye pakka** ho jata hai.

**Syntax:** `const newFn = function.bind(thisValue, arg1, arg2, ...)`

```js
function intro() {
  console.log("Mera naam " + this.name);
}

const person = { name: "Ravi" };

const newIntro = intro.bind(person); // abhi chala nahi
newIntro(); // Mera naam Ravi
```

### Arguments ke saath (partial application)

```js
function intro(city, country) {
  console.log(this.name + " " + city + ", " + country + " se hai");
}

const person = { name: "Ravi" };

const boundIntro = intro.bind(person, "Jaipur"); // city pehle se fix
boundIntro("India"); // Ravi Jaipur, India se hai
```

### `bind` se callback ki problem theek karna

```js
const user = {
  name: "Asha",
  greet() {
    console.log("Mera naam " + this.name);
  },
};

setTimeout(user.greet, 1000); // undefined (this kho gaya)
setTimeout(user.greet.bind(user), 1000); // Mera naam Asha
```

---

## `call` vs `apply` vs `bind`

| Method  | Function kab chalta hai? | Arguments                        | Return             |
| ------- | ------------------------ | -------------------------------- | ------------------ |
| `call`  | Turant                   | Comma se: `call(obj, a, b)`      | Function ka result |
| `apply` | Turant                   | Array mein: `apply(obj, [a, b])` | Function ka result |
| `bind`  | Turant nahi              | Comma se: `bind(obj, a, b)`      | **Naya function**  |

---

## 7. Re-binding

Re-binding ka matlab: jo function pehle se `bind` ho chuka hai, use dobara bind karna ya `call`/`apply` se `this` badalne ki koshish karna.

**Result: kaam nahi karta. Pehla `bind` hamesha jeetta hai.**

```js
function who() {
  console.log(this.name);
}

const a = { name: "A" };
const b = { name: "B" };

const boundToA = who.bind(a); // this = a (pakka)
const reBound = boundToA.bind(b); // b par bind karne ki koshish

reBound(); // A
boundToA.call(b); // A
boundToA.apply(b); // A
```

Socho `bind` ek **permanent marker** hai. Ek baar likh diya, to mitta nahi.

**Exception:** bound function ko `new` ke saath call karo to bound `this` ignore ho jata hai aur naya object banta hai.

---

## 8. Summary

### Priority order (upar wala rule pehle jeetta hai)

1. `new Fn()` : `this` = naya bana object
2. `bind` / `call` / `apply` : `this` = jo object diya (bind permanent)
3. `obj.method()` : `this` = `obj`
4. Akela `fn()` : `this` = `window` ya `undefined` (strict mode)
5. Arrow function : in sab ko ignore karke bahar ke scope ka `this`

### Quick table

| Situation        | `this` kya hota hai             |
| ---------------- | ------------------------------- |
| `obj.method()`   | `obj` (dot ke left wala)        |
| `fn()` akela     | `window` / `undefined` (strict) |
| Arrow function   | Bahar wale scope ka `this`      |
| `call` / `apply` | Jo object tum doge              |
| `bind`           | Jo object doge, hamesha ke liye |
| `new Fn()`       | Naya object                     |

### Common mistakes

- Method ko variable mein nikalna (`const fn = obj.method`) : `this` kho jata hai
- Object method ko arrow function banana : `this` object nahi hota
- Callback mein normal function use karna : `this` kho jata hai (arrow ya `bind` use karo)
- Bound function ko dobara bind karna : kuch nahi badalta

---

## Practice Questions

```js
const car = {
  brand: "Tata",
  show() {
    console.log(this.brand);
  },
};

car.show(); // Q1: ?
const x = car.show;
x(); // Q2: ?
x.call({ brand: "Maruti" }); // Q3: ?
const y = car.show.bind({ brand: "Honda" });
y(); // Q4: ?
y.call({ brand: "Kia" }); // Q5: ?
```

**Answers:**

1. `Tata` : dot ke left mein `car`
2. `undefined` : akela call, `this` kho gaya
3. `Maruti` : `call` ne `this` set kiya
4. `Honda` : `bind` ne `this` pakka kiya
5. `Honda` : bound function ka `this` badalta nahi

```js
const obj = {
  name: "Asha",
  regular() {
    return this.name;
  },
  arrow: () => {
    return this.name;
  },
};

console.log(obj.regular()); // Q6: ?
console.log(obj.arrow()); // Q7: ?
```

**Answers:**

6. `Asha` : normal method, `this = obj`
7. `undefined` : arrow function bahar ka `this` leta hai, `obj` nahi

--------------------------------------------------
# JavaScript `this` — Normal vs Arrow Function

## 1. What is `this`?

* `this` refers to the current execution context/object.
* **Normal function:** `this` depends on **how the function is called**.
* **Arrow function:** `this` comes from the **surrounding lexical scope**.

---

## 2. Normal Function

* Has its **own `this`**.
* `this` is determined by the **call site**.
* `object.method()` → `this = object`.

```js
const user = {
  name: "Chandan",

  greet() {
    console.log(this.name);
  }
};

user.greet(); // Chandan
```

### `setTimeout()` — Normal Function

```js
const timer = {
  seconds: 5,

  start() {
    setTimeout(function () {
      console.log(this.seconds);
    }, 1000);
  }
};

timer.start(); // undefined
```

**Why?**
The normal callback is called separately, so it does not retain `this` from `start()`.

---

## 3. Arrow Function

* Has **no own `this`**.
* Inherits `this` from the **surrounding scope**.
* `call()`, `apply()`, and `bind()` cannot change its `this`.

### `setTimeout()` — Arrow Function

```js
const timer = {
  seconds: 5,

  start() {
    setTimeout(() => {
      console.log(this.seconds);
    }, 1000);
  }
};

timer.start(); // 5
```

**Why?**

```text
timer.start()
     ↓
this = timer
     ↓
Arrow callback
     ↓
inherits this from start()
     ↓
this.seconds = 5
```

---

## 4. Normal vs Arrow

| Normal Function                     | Arrow Function         |
| ----------------------------------- | ---------------------- |
| Has own `this`                      | No own `this`          |
| `this` depends on call              | Inherits outer `this`  |
| Can lose `this` in callbacks        | Preserves outer `this` |
| `call/apply/bind` can change `this` | Cannot change `this`   |
| Good for object methods             | Good for callbacks     |

---

## 5. Best Interview Example

```js
const user = {
  name: "Chandan",

  normal() {
    console.log("Normal:", this.name);
  },

  arrow: () => {
    console.log("Arrow:", this.name);
  }
};

user.normal(); // Normal: Chandan
user.arrow();  // Arrow: undefined
```

**Reason:**

```text
Normal → user.normal() → this = user

Arrow  → no own this → takes outer this
```

---

## ⭐ Interview Answer 

> **A normal function has its own `this`, and its value is determined by how the function is called. An arrow function does not have its own `this`; it inherits `this` from the surrounding lexical scope.**

### Easy Rule

```text
Normal Function → HOW it is called
Arrow Function  → WHERE it is written
```
-------------------------------------------------------------


---

                                       Short Notes

---

user.show()
→ this = user

Normal function
→ this depends on CALL

Arrow function
→ no own this
→ takes outer this

call()
→ this set + run now

apply()
→ this set + run now + array arguments

bind()
→ this set + new function + run later

Re-binding
→ same function ka this dobara change karna
