// function alpha(n) {
//   console.log("A", n);

//   if (n > 0) {
//     let result = beta(n - 1);
//     console.log("B", n);
//     return result + n;
//   }

//   console.log("C", n);
//   return n;
// }

// function beta(n) {
//   console.log("D", n);

//   if (n > 0) {
//     let result = alpha(n - 1);
//     console.log("E", n);
//     return result * 2;
//   }

//   console.log("F", n);
//   return n + 1;
// }

// console.log("RESULT:", alpha(3));

// // Call Stack Question
// function test(n) {
//   console.log("Start:", n);

//   if (n === 3) return;

//   test(n + 1);

//   console.log("End:", n);
// }

// test(1);

// function test(n) {
//   console.log("A", n);

//   if (n === 2) return;

//   test(n + 1);

//   console.log("B", n);

//   test(n + 1);

//   console.log("C", n);
// }

// test(1);

// //

// let x = 1;

// function a(n) {
//   console.log("A1:", n, x);
//   if (n > 1) {
//     let x = n * 10;
//     b(n - 1);
//     console.log("A2:", n, x);
//   }
//   console.log("A3:", n, x);
// }

// function b(m) {
//   console.log("B1:", m, x);
//   x += 5;
//   a(m);
//   console.log("B2:", m, x);
// }

// a(2);
// console.log("End:", x);

// let x = 10;

// function printX() {
//   console.log(x);
// }

// function run() {
//   let x = 20;
//   printX(); // Call yahan se hua hai!
// }

// run();

// let count = 10;

// function outer(x) {
//   let count = 20;

//   return function middle(y) {
//     count += x;
//     let z = count + y;

//     return function inner() {
//       let count = 5;
//       z += 1;
//       console.log(count, z);
//     };
//   };
// }

// const m1 = outer(2);
// const i1 = m1(3);
// const i2 = m1(4);

// i1();
// i1();
// i2();
// console.log("Global:", count);

// let a = 1;

// function make(x) {
//   let b = x;
//   return function (y) {
//     a += 1;
//     b += y;
//     console.log(a, b);
//   };
// }

// const fn1 = make(10);
// const fn2 = make(20);

// fn1(2);
// fn2(3);
// fn1(4);
// console.log("Final a:", a);

let user = { score: 10 };

function game(player) {
  let bonus = 10;
  player.score += bonus; // s

  return function (points) {
    player.score += points;
    player = { score: 100 };
    player.score += bonus;
    console.log("Inner:", player.score);
  };
}

const play = game(user);
console.log("User 1:", user.score);

play(20);
console.log("User 2:", user.score);

play(30);
console.log("User 3:", user.score);
