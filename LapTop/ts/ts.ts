interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  active: boolean;
}

const employees: Employee[] = [
  { id: 1, name: "Chandan", department: "IT", salary: 30000, active: true },
  { id: 2, name: "Rahul", department: "HR", salary: 25000, active: false },
  { id: 3, name: "Amit", department: "IT", salary: 40000, active: true },
  { id: 4, name: "Vijay", department: "Production", salary: 35000, active: false }
];

const filterData = employees
  .filter((employee) => 
    employee.name === "Chandan" && employee.department === "IT"
  )
  .map((employee) => ({
    ...employee,
    name: "Chandan Singh helleo"
  }));



console.log(filterData);