# JavaScript `call()` — 3 Practical Examples

## 1. Basic Example

```js
function greet(city) {
  console.log(`Hello ${this.name} from ${city}`);
}

const user = {
  name: "Chandan"
};

greet.call(user, "Jaipur");

// Hello Chandan from Jaipur
```

**Samjho:**

```text
call(user, "Jaipur")
     ↓
this = user
     ↓
function immediately execute
```

---

## 2. Two Objects — Same Function

```js
function introduce(role) {
  console.log(`My name is ${this.name} and I am a ${role}`);
}

const user1 = {
  name: "Chandan"
};

const user2 = {
  name: "Rahul"
};

introduce.call(user1, "Developer");
introduce.call(user2, "Manager");
```

**Output:**

```text
My name is Chandan and I am a Developer
My name is Rahul and I am a Manager
```

👉 Same function ko different objects ke saath use kar sakte hain.

---

## 3. Real IT Example

```js
function showEmployee(department, location) {
  console.log(
    `${this.name} works in ${department} department at ${location}`
  );
}

const employee = {
  name: "Chandan"
};

showEmployee.call(employee, "IT", "Jaipur");

// Chandan works in IT department at Jaipur
```

### `call()` Rule

```text
call()
  ↓
this set karo
  ↓
function immediately execute
  ↓
arguments comma-separated
```

### ⭐ Remember

```js
function.call(object, arg1, arg2, arg3);
```

**`call()` = `this` set + function immediately run**
