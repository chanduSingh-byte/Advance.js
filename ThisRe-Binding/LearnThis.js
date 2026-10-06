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

const user3 = {
  name: "Asha",
  greet() {
    console.log("Mera naam " + this.name);
  },
};

const baharKaFunction = user3.greet; // sirf function nikala, object nahi
baharKaFunction(); // Mera naam undefined
