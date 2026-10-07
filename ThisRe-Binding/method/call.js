// function greet(city) {
//   console.log(`Hello ${this.name} from ${city}`);
// }

// const user = {
//   name: "Chandan",
// };

// greet.call(user, "Jaipur");

function introduce(aa, role, second) {
  //   console.log(`My name is ${this.name} and I am a ${role} & ${second}`);
  //   console.log(this);
  console.log(aa.age);
}
const user1 = { name: "Chandan", age: 25 };
const user2 = { name: "Rahul" };
const baba = { name: "Mahakal" };

introduce.call(user1, "Developer", `jay Shree ${baba.name}`);
introduce.call(user2, "Manager", "helllo");
