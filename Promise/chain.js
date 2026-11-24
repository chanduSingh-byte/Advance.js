Promise.resolve()
  .then(() => {
    throw new Error("Step 1 failed");
  })
  .then(() => {
    console.log("This is skipped");
  })
  .catch((error) => {
    console.log(error.message);
    return "Recovered";
  })
  .then((result) => {
    console.log(result);
  });