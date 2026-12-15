async function loadEmployeeDashboard(employeeId) {
  try {
    const [employee, tasks, posts] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${employeeId}`).then(console.log),
      fetch(`https://jsonplaceholder.typicode.com/todos?userId=${employeeId}`).then(checkResponse),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${employeeId}`).then(checkResponse),
    ]);

    console.log("Employee:", employee.name, `(${employee.email})`);
    console.log("Total Tasks:", tasks);
    console.log("Total Posts:", posts);
  } catch (error) {
    console.error("Dashboard could not be loaded:", error.message);
  }
}

function checkResponse(response) {
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

// JSONPlaceholder me user IDs 1 se 10 tak available hain
loadEmployeeDashboard(1);