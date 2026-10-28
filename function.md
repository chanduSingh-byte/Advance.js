# JavaScript Utility Functions and Methods

A practical reference for JavaScript object methods, form handling, arrays, data conversion, API requests, and modern operators.

## 1. Object Methods

| Method                          | What it does                                                                     | Example                                                             |
| ------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `Object.keys(obj)`              | Returns an array of an object's own enumerable keys.                             | `Object.keys({ name: "Chandan", age: 25 })` → `["name", "age"]`     |
| `Object.values(obj)`            | Returns an array of values.                                                      | `Object.values({ name: "Chandan", age: 25 })` → `["Chandan", 25]`   |
| `Object.entries(obj)`           | Returns `[key, value]` pairs.                                                    | `Object.entries({ name: "Chandan" })` → `[["name", "Chandan"]]`     |
| `Object.fromEntries(entries)`   | Converts key-value pairs into an object.                                         | `Object.fromEntries([["name", "Chandan"]])` → `{ name: "Chandan" }` |
| `Object.assign(target, source)` | Copies enumerable properties into a target object.                               | `Object.assign({}, { active: true })`                               |
| `Object.freeze(obj)`            | Prevents adding, removing, or changing top-level properties.                     | `Object.freeze(user)`                                               |
| `Object.seal(obj)`              | Prevents adding or removing properties, but existing writable values may change. | `Object.seal(user)`                                                 |
| `Object.hasOwn(obj, key)`       | Checks whether a property belongs directly to an object.                         | `Object.hasOwn(user, "name")`                                       |

```js
const user = { name: "Chandan", age: 25 };

console.log(Object.keys(user)); // ["name", "age"]
console.log(Object.values(user)); // ["Chandan", 25]
console.log(Object.entries(user));
// [["name", "Chandan"], ["age", 25]]

const entries = [
  ["name", "Aman"],
  ["age", 22],
];
console.log(Object.fromEntries(entries));
// { name: "Aman", age: 22 }
```

## 2. FormData Methods

`FormData` collects form fields that have a `name` attribute. It is useful when you want to read a form on submission.

| Method / expression              | What it does                                         |
| -------------------------------- | ---------------------------------------------------- |
| `new FormData(form)`             | Collects successful form controls from a form.       |
| `formData.get("name")`           | Gets the first value for a field.                    |
| `formData.getAll("skills")`      | Gets every value for a repeated field name.          |
| `formData.set("name", value)`    | Adds or replaces a field value.                      |
| `formData.append("name", value)` | Adds another value, including a repeated field name. |
| `formData.delete("name")`        | Removes a field.                                     |
| `formData.has("name")`           | Checks whether a field exists.                       |
| `Object.fromEntries(formData)`   | Converts entries into a plain object.                |

### Example: Read a form

```html
<form id="userForm">
  <input name="name" placeholder="Name" required />
  <input name="age" type="number" placeholder="Age" required />
  <button type="submit">Submit</button>
</form>
```

```js
const form = document.querySelector("#userForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  data.age = Number(data.age); // Form values usually start as strings
  console.log(data);
});
```

**Important:** `Object.fromEntries()` keeps only one value for duplicate keys. For multiple checkboxes or repeated field names, use `formData.getAll("skills")`.

## 3. Array Methods

| Method            | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `map()`           | Transforms each item and returns a new array.           |
| `filter()`        | Returns items that pass a condition.                    |
| `find()`          | Returns the first matching item, or `undefined`.        |
| `findIndex()`     | Returns the index of the first matching item, or `-1`.  |
| `reduce()`        | Combines array items into one result.                   |
| `forEach()`       | Runs a callback for each item; returns `undefined`.     |
| `some()`          | Returns `true` if at least one item passes a condition. |
| `every()`         | Returns `true` if all items pass a condition.           |
| `flat()`          | Flattens nested arrays to a chosen depth.               |
| `flatMap()`       | Maps items and flattens the result by one level.        |
| `Array.from()`    | Creates an array from an iterable or array-like value.  |
| `Array.isArray()` | Checks whether a value is an array.                     |

```js
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.map((n) => n * 2)); // [2, 4, 6, 8, 10]
console.log(numbers.filter((n) => n > 3)); // [4, 5]
console.log(numbers.find((n) => n > 3)); // 4
console.log(numbers.some((n) => n > 4)); // true
console.log(numbers.every((n) => n > 0)); // true
console.log(numbers.reduce((sum, n) => sum + n, 0)); // 15
```

## 4. Strings and Type Conversion

| Method / function       | What it does                                   |
| ----------------------- | ---------------------------------------------- |
| `JSON.stringify(value)` | Converts a JavaScript value to a JSON string.  |
| `JSON.parse(text)`      | Parses JSON text into a JavaScript value.      |
| `Number(value)`         | Converts a value to a number when possible.    |
| `String(value)`         | Converts a value to a string.                  |
| `Boolean(value)`        | Converts a value to a boolean.                 |
| `parseInt(value, 10)`   | Parses an integer from a string.               |
| `parseFloat(value)`     | Parses a floating-point number.                |
| `text.trim()`           | Removes whitespace from both ends of a string. |
| `text.split(separator)` | Splits a string into an array.                 |
| `array.join(separator)` | Joins array items into a string.               |
| `text.includes(part)`   | Checks whether a string contains a substring.  |

```js
const age = Number("25"); // 25
const json = JSON.stringify({ name: "Aman" });
const user = JSON.parse(json);
const cleanName = "  Chandan  ".trim(); // "Chandan"
const parts = "red,green,blue".split(","); // ["red", "green", "blue"]
```

## 5. Fetch and API Methods

| Method / feature      | What it does                                                    |
| --------------------- | --------------------------------------------------------------- |
| `fetch(url, options)` | Sends an HTTP request and returns a Promise.                    |
| `response.json()`     | Reads and parses a JSON response body.                          |
| `response.text()`     | Reads the response body as text.                                |
| `response.ok`         | Indicates whether the HTTP status is in the 200–299 range.      |
| `async` / `await`     | Provides a readable way to work with Promises.                  |
| `try` / `catch`       | Handles errors that occur in a `try` block.                     |
| `URLSearchParams`     | Builds and reads URL query parameters.                          |
| `AbortController`     | Can cancel a fetch request using its signal.                    |
| `Promise.all()`       | Waits for all Promises to fulfill, or rejects when one rejects. |

### Example: Submit form data to an API

```js
async function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const data = Object.fromEntries(formData);

  const payload = {
    ...data,
    name: data.name.trim(),
    age: Number(data.age),
  };

  try {
    const response = await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const result = await response.json();
    console.log("Saved user:", result);
  } catch (error) {
    console.error("Could not save user:", error);
  }
}
```

For this example, each input must have a `name` attribute. The backend must be configured to parse JSON; for example, in Express:

```js
app.use(express.json());

app.post("/api/users", (req, res) => {
  console.log(req.body);
  res.status(201).json({ message: "User created", user: req.body });
});
```

## 6. Modern JavaScript Operators

| Operator                 | What it does                                                                      | Example                          |
| ------------------------ | --------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------ | -------------------- | --- | --- |
| Spread `...`             | Expands iterable items or copies enumerable object properties.                    | `const copy = { ...user };`      |
| Rest `...`               | Collects remaining arguments or properties.                                       | `function sum(...nums) {}`       |
| Optional chaining `?.`   | Safely accesses a property or method when the left side is `null` or `undefined`. | `user.profile?.email`            |
| Nullish coalescing `??`  | Uses a fallback only for `null` or `undefined`.                                   | `const name = input ?? "Guest";` |
| Logical OR `             |                                                                                   | `                                | Uses a fallback for any falsy value. | `const count = input |     | 0;` |
| Nullish assignment `??=` | Assigns only if the current value is `null` or `undefined`.                       | `user.name ??= "Guest";`         |
| Logical AND `&&`         | Commonly runs an expression only when the left side is truthy.                    | `isAdmin && showPanel();`        |

**Remember:** `||` treats `0`, `false`, and `""` as falsy. `??` does not replace those values; it only falls back for `null` or `undefined`.

## 7. Full Data Flow

A common form-to-backend workflow looks like this:

1. **Collect:** `new FormData(form)`
2. **Convert:** `Object.fromEntries(formData)`
3. **Transform / validate:** `trim()`, `Number()`, validation logic
4. **Send:** `fetch()` with `JSON.stringify(payload)`
5. **Check:** `response.ok`
6. **Read:** `await response.json()`
7. **Handle errors:** `try` / `catch`

## 8. Recommended Learning Order

1. `Object.keys()`, `Object.values()`, `Object.entries()`, `Object.fromEntries()`
2. `FormData`, `.get()`, `.getAll()`, `.set()`, `.append()`
3. Array methods: `map()`, `filter()`, `find()`, `reduce()`
4. Type conversion and JSON: `Number()`, `JSON.stringify()`, `JSON.parse()`
5. `fetch()`, `async` / `await`, and error handling
6. Spread / rest, `?.`, and `??`

---

**Note:** These examples use standard JavaScript. In React, handle form submission through an `onSubmit` handler and use `event.preventDefault()` when you want to prevent the browser's default page submission. For complex forms with validation, consider a form library such as React Hook Form together with a schema validator such as Zod.
