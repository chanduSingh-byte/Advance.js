function greet() {
  console.log("Mera naam " + this.name + this.hello);
}

const user1 = { name: "Asha", greet: greet, hello: `Hello ${this.name}` };
const user2 = { name: "Ravi", greet: greet };

user1.greet(); // Mera naam Asha
user2.greet(); // Mera naam Ravi
