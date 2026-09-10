function createCart() {
  let total = 0;

  return function (price) {
    total += price;
    console.log("Total:", total);
  };
}

const cart = createCart();

cart(100); // Total: 100
cart(200); // Total: 300
cart(50); // Total: 350


// function createCart(price) {
//     let total = 0;

//    total += price;
//  return    console.log("Total:", total);
// }

// createCart(100);

// function outer() {
//     let count = 0;

//     function inner() {
//         count++;
//         console.log(count);
//     }

//     return inner;
// }

// const counter = outer();
