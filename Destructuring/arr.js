const products = [
    { id: 1, name: "Laptop", price: 50000, inStock: true },
    { id: 2, name: "Mouse", price: 500, inStock: false },
    { id: 3, name: "Keyboard", price: 1500, inStock: true },
];

// LOOP AND TRANSFORM
// products.forEach(p => console.log(p.name)); 
const names = products.map(p => p.name);              // ["Laptop","Mouse","Keyboard"]

// console.log(products)

// SEARCH
const available = products.filter(p => p.inStock === true);    // Laptop, Keyboard
console.log(available)
const mouse = products.find(p => p.id === 2);         // Mouse object
const index = products.findIndex(p => p.id === 3);    // 2
const hasCheap = products.some(p => p.price < 1000);  // true
const allStock = products.every(p => p.inStock);      // false
const hasName = names.includes("Mouse");              // true
const pos = names.indexOf("Keyboard");                // 2

// CALCULATE
const total = products.reduce((sum, p) => sum + p.price, 0); // 52000

// ADD AND REMOVE (changes the original)
const cart = ["Pen", "Book"];
cart.push("Bag");          // add at end
cart.pop();                // remove from end
cart.unshift("Bottle");    // add at start
cart.shift();              // remove from start
cart.splice(1, 1, "Box");  // replace at index 1: ["Pen","Box"]

// COPY AND JOIN (original stays the same)
const firstTwo = products.slice(0, 2);
const more = cart.concat(["Tape"]);       // ["Pen","Box","Tape"]
const copy = [...cart, "Glue"];           // ["Pen","Box","Glue"]
const text = cart.join(", ");             // "Pen, Box"

// SORT (copy first, because sort changes the array)
const byPrice = [...products].sort((a, b) => a.price - b.price);
const reversed = [...names].reverse();


// DESTRUCTURING
const [first, ...rest] = names;           // "Laptop", ["Mouse","Keyboard"]
// console.log(`First ${first} and rest is ${rest}`)

// console.log({ total, byPrice, first, rest });