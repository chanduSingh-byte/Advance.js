function one(n) {
  console.log("One", n);

  if (n === 0) return 5;

  return two(n - 1) + n;
}

function two(n) {
  console.log("Two", n);

  let value = three(n - 1);

  console.log("Back", n);

  return value * 2;
}

function three(n) {
  console.log("Three", n);

  if (n <= 0) return 3;

  return one(n - 1);
}

console.log("Result:", one(2));

// one 2
// two 3
// 