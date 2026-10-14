function alpha(n) {
  console.log("A", n);

  if (n > 0) {
    let result = beta(n - 1);
    console.log("B", n);
    return result + n;
  }

  console.log("C", n);
  return n;
}

function beta(n) {
  console.log("D", n);

  if (n > 0) {
    let result = alpha(n - 1);
    console.log("E", n);
    return result * 2;
  }

  console.log("F", n);
  return n + 1;
}

console.log("RESULT:", alpha(3));



// Call Stack Question 
function test(n) {
  console.log("Start:", n);

  if (n === 3) return;

  test(n + 1);

  console.log("End:", n);
}

test(1);


function test(n) {
  console.log("A", n);

  if (n === 2) return;

  test(n + 1);

  console.log("B", n);

  test(n + 1);

  console.log("C", n);
}

test(1);

// 
