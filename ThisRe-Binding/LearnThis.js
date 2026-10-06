// const user = {
//   name: "Asha",
//   age: 20,
//   greet: function () {
//     console.log("Mera naam " + this.name);
//   },
// };

// // user.greet(); // Mera naam Asha

// function greet() {
//   console.log("Mera naam " + this.name + this.hello);
// }

// const user1 = { name: "Asha", greet: greet, hello: `Hello ${this.name}` };
// const user2 = { name: "Ravi", greet: greet };

// user1.greet(); // Mera naam Asha
// user2.greet(); // Mera naam Ravi

// const user3 = {
//   name: "Asha",
//   greet() {
//     console.log("Mera naam " + this.name);
//   },
// };

// const baharKaFunction = user3.greet; // sirf function nikala, object nahi
// baharKaFunction(); // Mera naam undefined

// const user = {
//   name: "Asha",
//   outer() {
//     console.log(this.name); // Asha (called as user.outer())

//     function inner() {
//       console.log(this.name); // undefined (standalone call)
//     }
//     inner();
//   },
// };

// user.outer();




const user = {
  name: "Asha",
  outer() {
    function a() { console.log(this.name); }       // undefined
    const b = () => { console.log(this.name); };   // Asha
    a();
    b();
  },
};

user.outer();
