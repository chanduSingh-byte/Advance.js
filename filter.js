// . Definition

// filter() is an array method used to create a new array containing only elements that satisfy a condition.

// Syntax
// array.filter((element, index, array) => {
//   return condition;
// });

// Basic Example
// const numbers = [10, 15, 20, 25, 30];

// const result = numbers.filter((num) => num > 20);

// console.log(result);

// // Even Number
// const numbers = [1, 2, 3, 4, 5, 6];

// const even = numbers.filter(num => num % 2 === 0);

// console.log(even);

const users = [
  { name: "Chandan", age: 25 },
  { name: "Rahul", age: 17 },
  { name: "Amit", age: 30 },
];

const adult = users.filter((user) => user.age >= 18 && user.name === "Chandan");

console.log(adult);

const adults = users.filter(({ age, name }) => age >= 18 && name === "Chandan");

console.log(adults);

console.log("ok");
