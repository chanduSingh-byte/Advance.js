console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
  Promise.resolve().then(() => {
    console.log("Promise inside Timeout");
  });
}, 0);

Promise.resolve()
  .then(() => {
    console.log("Promise 1");
  })
  .then(() => {
    console.log("Promise 2");
  });

setTimeout(() => {
  console.log("Timeout 2");
}, 0);

console.log("End");

// async function check() {
//   console.log("1");
//   await Promise.resolve();
//   console.log("2");
// }

// console.log("3");
// check();

// Promise.resolve().then(() => {
//   console.log("4");
// });

// console.log("5");

// function getUsers(callback) {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())

//     .then((data) => {
//       callback(data);
//     })

//     .catch((error) => {
//       console.log(error);
//     });
// }

// function displayUsers(users) {
//   users.forEach((user) => {
//     console.log(user.id + " " + user.name.toUpperCase());
//   });
// }

// getUsers(displayUsers);
