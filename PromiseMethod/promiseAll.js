const p1 = Promise.resolve("Task 1 done");
const p2 = Promise.reject("Task 2 failed!");
const p3 = Promise.resolve("Task 3 done");

Promise.all([p1, p2, p3])
  .then((res) => console.log(res))
  .catch((err) => console.log("Error:", err)); // Output: Error: Task 2 failed!