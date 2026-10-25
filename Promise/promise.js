function getUsers() {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      return response.json();
    });
}

getUsers()
  .then((users) => {
    console.log("Users:", users);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });