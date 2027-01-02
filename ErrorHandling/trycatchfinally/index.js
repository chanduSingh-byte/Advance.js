async function load_Profile() {
  let isLoading = true; // Show loading spinner

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1/");
    if (!response.ok) {
      // fetch() doesn't throw on 404/500 errors, so trigger one manually
      throw new Error("Server error: " + response.status);
    }
    const user = await response.json();
    console.log("Welcome,", user.email);
  } catch (error) {
    console.log("Could not load profile:", error.message);
  } finally {
    isLoading = false; // Hide loading spinner either way
    console.log("Loading spinner hidden.");
  }
}


load_Profile()