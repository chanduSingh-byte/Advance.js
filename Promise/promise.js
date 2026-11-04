// Fetching open IT tickets from a server
console.log("1. Requesting ticket data...");

// The function must be labeled 'async' to use 'await' inside it
async function loadShopfloorData() {
  console.log("1. Showing loading spinner...");

  try {
    // 'await' pauses this function until the fetch Promise resolves
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=3",
    );
    console.log(response);

    if (!response.ok) {
      throw new Error("Server rejected the request.");
    }

    // 'await' pauses again while parsing the JSON Promise
    const shopfloorData = await response.json();

    // console.log("2. Data ready for dashboard:", shopfloorData);
  } catch (error) {
    // The try/catch block replaces .catch()
    console.error("Error fetching data:", error.message);
  } finally {
    console.log("3. Hiding loading spinner...");
  }
}

// Execute the function
loadShopfloorData();

// const myPromise = new Promise((resolve, reject) => {
//   let success = true; // Simulating a condition

//   if (!success) {
//     resolve("Operation was successful!");
//   } else {
//     reject("Operation failed.");
//   }
// });

// myPromise
//   .then((result) => {
//     console.log(result); // "Operation was successful!"
//   })
//   .catch((error) => {
//     console.error(error);
//   })
//   .finally(() => {
//     console.log("Promise has settled (done).");
//   });
