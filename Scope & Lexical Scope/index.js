// Global Scope
// let name = "Chandan";

// function hello() {
//   console.log(name);
// }

// hello();
// console.log(name);

//Functiin Scope

function test() {
  let age = 27;

  console.log("--------------------------------------------->", age); // ✅
}

test();

// console.log(age); // ❌ ReferenceError
