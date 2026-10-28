let cartState = { price: 0, tax: 0, discount: 0 };
let isRenderScheduled = false;

function updateCart(key, value) {
  cartState[key] = value;
  console.log(`Updated ${key} = ${value}`);

  // Schedule the UI update ONLY ONCE
  console.log(!isRenderScheduled);

  if (!isRenderScheduled) {
    isRenderScheduled = true;

    queueMicrotask(() => {
      const total = cartState.price + cartState.tax - cartState.discount;
      console.log(`🎨 UI Rendered ONCE! Final Bill: ₹${total}`);
      isRenderScheduled = false; // Reset for next time
    });
  }
}

// --- Run Code ---
updateCart("price", 1000);
updateCart("tax", 180);
updateCart("discount", 200);
console.log("All synchronous updates done!");
