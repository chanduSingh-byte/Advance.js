// // // filter() ka use karke IT department ke employees jinki salary ₹50,000 se zyada hai unko find karo.

const employees = [
  {
    id: 101,
    name: "Rahul",
    active: true,
    role: "Developer",
    projects: [
      { name: "ERP", status: "COMPLETED", hours: 120 },
      { name: "CRM", status: "COMPLETED", hours: 90 },
    ],
    skills: ["JS", "React", "SQL"],
  },

  {
    id: 102,
    name: "Amit",
    active: true,
    role: "Developer",
    projects: [
      { name: "ERP", status: "COMPLETED", hours: 150 },
      { name: "BI", status: "ONGOING", hours: 80 },
      { name: "CRM", status: "COMPLETED", hours: 110 },
    ],
    skills: ["JS", "Python", "SQL", "PowerBI"],
  },

  {
    id: 103,
    name: "Ravi",
    active: false,
    role: "Developer",
    projects: [{ name: "ERP", status: "COMPLETED", hours: 200 }],
    skills: ["JS", "React"],
  },

  {
    id: 104,
    name: "Vikas",
    active: true,
    role: "Manager",
    projects: [
      { name: "ERP", status: "COMPLETED", hours: 180 },
      { name: "CRM", status: "COMPLETED", hours: 160 },
    ],
    skills: ["SQL", "PowerBI", "Excel"],
  },
];

const filterData = employees.filter((value) => {
  const completed = value.projects.filter(
    (project) => project.status === "COMPLETED",
  );

  console.log(completed);
  return (
    value.role === "Developer" &&
    value.active === true &&
    value.skills.includes("SQL") &&
    completed.length >= 2 &&
    completed.reduce((total, project) => total + project.hours, 0) >= 200 &&
    completed.every((project) => project.hours >= 90)
  );
});

console.log(JSON.stringify(filterData, null, 2));
// const users = [
//   {
//     id: 1,
//     name: "Rahul",
//     country: "IN",
//     accountActive: true,
//     orders: [
//       { amount: 5000, status: "SUCCESS" },
//       { amount: 15000, status: "SUCCESS" },
//       { amount: 25000, status: "FAILED" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Amit",
//     country: "US",
//     accountActive: true,
//     orders: [
//       { amount: 120000, status: "SUCCESS" },
//       { amount: 50000, status: "FAILED" },
//     ],
//   },
//   {
//     id: 3,
//     name: "Ravi",
//     country: "IN",
//     accountActive: false,
//     orders: [
//       { amount: 200000, status: "SUCCESS" },
//       { amount: 30000, status: "SUCCESS" },
//     ],
//   },
//   {
//     id: 4,
//     name: "Vikas",
//     country: "IN",
//     accountActive: true,
//     orders: [
//       { amount: 10000, status: "FAILED" },
//       { amount: 15000, status: "FAILED" },
//       { amount: 20000, status: "FAILED" },
//     ],
//   },
// ];

// const filterData = users.filter((user) => {
//   return (
//     user.accountActive === true &&
//     (user.orders.some((order) => order.amount >= 100000) ||
//       user.orders.filter((order) => order.status === "FAILED").length >= 2)
//   );
// });

// console.log(filterData);

// const transactions = [
//   {
//     id: 101,
//     user: "A",
//     amount: 5000,
//     status: "SUCCESS",
//     country: "IN",
//     attempts: 1,
//   },
//   {
//     id: 102,
//     user: "B",
//     amount: 75000,
//     status: "SUCCESS",
//     country: "IN",
//     attempts: 2,
//   },
//   {
//     id: 103,
//     user: "C",
//     amount: 120000,
//     status: "FAILED",
//     country: "US",
//     attempts: 5,
//   },
//   {
//     id: 104,
//     user: "D",
//     amount: 95000,
//     status: "SUCCESS",
//     country: "IN",
//     attempts: 4,
//   },
//   {
//     id: 105,
//     user: "E",
//     amount: 15000,
//     status: "SUCCESS",
//     country: "US",
//     attempts: 1,
//   },
//   {
//     id: 106,
//     user: "F",
//     amount: 200000,
//     status: "SUCCESS",
//     country: "IN",
//     attempts: 6,
//   },
//   {
//     id: 107,
//     user: "G",
//     amount: 85000,
//     status: "FAILED",
//     country: "IN",
//     attempts: 3,
//   },
// ];

// const filter = transactions.filter((vara) => {
//   console.log(vara);
// });

// const employees = [
//   {
//     id: 101,
//     name: "Rahul",
//     department: "IT",
//     salary: 55000,
//     performance: 85,
//     projects: 4,
//     active: true,
//   },
//   {
//     id: 102,
//     name: "Amit",
//     department: "HR",
//     salary: 70000,
//     performance: 92,
//     projects: 6,
//     active: true,
//   },
//   {
//     id: 103,
//     name: "Ravi",
//     department: "IT",
//     salary: 48000,
//     performance: 78,
//     projects: 5,
//     active: false,
//   },
//   {
//     id: 104,
//     name: "Vikas",
//     department: "IT",
//     salary: 65000,
//     performance: 91,
//     projects: 7,
//     active: true,
//   },
//   {
//     id: 105,
//     name: "Neha",
//     department: "Finance",
//     salary: 60000,
//     performance: 88,
//     projects: 3,
//     active: true,
//   },
// ];

// // department === "IT"
// // AND
// // performance >= 85
// // AND
// // projects >= 5
// // AND
// // active === true
// // AND
// // salary >= 50000

// const filterdata = employees.filter((val) => {
//   return (
//     val.department === "IT" &&
//     val.performance >= 85 &&
//     val.projects >= 5 &&
//     val.active === true &&
//     val.salary >= 50000
//   );
// });

// console.log(filterdata);

// // const products = [
// //   { name: "Laptop", price: 55000, stock: 10 },
// //   { name: "Mouse", price: 500, stock: 0 },
// //   { name: "Keyboard", price: 1500, stock: 20 },
// //   { name: "Monitor", price: 12000, stock: 5 },
// //   { name: "Headphone", price: 2500, stock: 0 },
// // ];

// // const FilterData = products.filter((value) => {
// //   return value.price > 1000 && value.stock > 0;
// // });

// // console.log(FilterData)
// // const employees = [
// //   { name: "Rahul", salary: 28000, department: "IT" },
// //   { name: "Amit", salary: 45000, department: "HR" },
// //   { name: "Chandan", salary: 55000, department: "IT" },
// //   { name: "Ravi", salary: 32000, department: "Production" },
// //   { name: "Vikas", salary: 65000, department: "IT" },
// // ];

// // const IT = employees.filter((value) => {
// //   return value.department === "IT" && value.salary >= 50000;
// // });

// // console.log(IT);

// // // . Definition

// // // filter() is an array method used to create a new array containing only elements that satisfy a condition.

// // // Syntax
// // // array.filter((element, index, array) => {
// // //   return condition;
// // // });

// // // Basic Example
// // // const numbers = [10, 15, 20, 25, 30];

// // // const result = numbers.filter((num) => num > 20);

// // // console.log(result);

// // // // Even Number
// // // const numbers = [1, 2, 3, 4, 5, 6];

// // // const even = numbers.filter(num => num % 2 === 0);

// // // console.log(even);

// // const users = [
// //   { name: "Chandan", age: 25 },
// //   { name: "Rahul", age: 17 },
// //   { name: "Amit", age: 30 },
// // ];

// // const adult = users.filter((user) => user.age >= 18 && user.name === "Chandan");

// // console.log(adult);

// // const adults = users.filter(({ age, name }) => age >= 18 && name === "Chandan");

// // console.log(adults);

// // console.log("ok");

// // const numbers = [1, 2, 2, 3, 3, 4, 34, 34, 34, 34, 34];

// // const unique = numbers.filter(
// //   (value, index, array) => array.indexOf(value) === index,
// // );

// // console.log(unique);
// // // [1, 2, 3, 4]
