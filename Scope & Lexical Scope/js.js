const employees = [
  { id: 1, name: "Chandan", salary: 40000, active: true },
  { id: 2, name: "Rahul", salary: 28000, active: false },
  { id: 3, name: "Amit", salary: 50000, active: true },
  { id: 4, name: "Vijay", salary: 35000, active: true },
];

function processSalaries(employees) {
  // Step 1: Get active employees
  const activeEmployees = employees.filter((employee) => employee.active);

  // Step 2: Calculate final salary
  const processedEmployees = activeEmployees.map((employee) => {
    const tax = employee.salary > 30000 ? employee.salary * 0.1 : 0;

    const finalSalary = employee.salary - tax;

    return {
      ...employee,
      tax,
      finalSalary,
    };
  });

  // Step 3: Find highest salary
  const highestSalaryEmployee = processedEmployees.reduce(
    (highest, employee) =>
      employee.finalSalary > highest.finalSalary ? employee : highest,
  );

  return {
    employees: processedEmployees,
    highestSalaryEmployee,
  };
}

const result = processSalaries(employees);

export { result };

// console.log(result);
