JavaScript Promise.all() – Code + Notes
1. What is Promise.all() ?
    Definition : Promise.all() is a JavaScript method that runs multiple promises at the same time and waits for all of them to complete.
- It accepts an array of promises.
- It returns results when all promises are successful.
- Results maintain the same order as the input promises.
- If even one promise fails, Promise.all() rejects.
- It is useful for running multiple API requests together.
2. Basic Example
const promise1 = Promise.resolve("User Data");
const promise2 = Promise.resolve("Product Data");
const promise3 = Promise.resolve("Order Data");

Promise.all([promise1, promise2, promise3])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });


Output:
[
    "User Data",
    "Product Data",
    "Order Data"
]


3. Real - world Example – Employee Dashboard
Imagine you are building an employee dashboard.You need three different API responses:
1. Employee details
2. Employee attendance
3. Employee salary
async function loadEmployeeDashboard() {

    try {
        const [employee, attendance, salary] = await Promise.all([

            fetch("/api/employee").then(res => res.json()),

            fetch("/api/attendance").then(res => res.json()),

            fetch("/api/salary").then(res => res.json())

        ]);

        console.log("Employee:", employee);
        console.log("Attendance:", attendance);
        console.log("Salary:", salary);

    } catch (error) {

        console.log("Something went wrong:", error);

    }
}

loadEmployeeDashboard();


How it works:
Promise.all() execution flow
Start all API requests

API 1

Employee


API 2

Attendance


API 3

Salary



Wait for all promises

Success
Get all three results


4. Important Rules
Rule	Explanation
Multiple promises	Accepts an array of promises
Parallel execution	Starts independent tasks together
All successful	Returns an array of results
One failure	Rejects the complete Promise.all
Result order	Same as input order
5. Promise.all() vs Promise.allSettled()
Promise.all()	Promise.allSettled()
Rejects if one fails	Waits for all promises
Returns successful results	Returns success and failure
Best when all results are required	Best when every result matters
6. Practice Challenge
Try this without looking at the solution.

    Question: Create three promises:
- Promise 1: Returns "HTML Completed" after 1 second.
- Promise 2: Returns "CSS Completed" after 2 seconds.
- Promise 3: Returns "JavaScript Completed" after 3 seconds.
Use Promise.all() and print all results.
Your practice code

Show reference solution
7. Short Notes for Your Diary
Promise.all()
    - Promise.all() is used to handle multiple promises together.
- It executes independent promises concurrently.
- It waits until all promises are fulfilled.
- It returns results in an array.
- Result order is the same as input order.
- If one promise rejects, the entire Promise.all() rejects.
- It is commonly used for multiple API calls.
    Syntax:
    Promise.all([promise1, promise2, promise3])
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        });



Remember: Promise.all() = Run multiple promises together + Wait for all successful results.