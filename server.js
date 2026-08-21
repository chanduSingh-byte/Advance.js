// // // filter() ka use karke IT department ke employees jinki salary ₹50,000 se zyada hai unko find karo.
const express = require("express");

const app = express();

app.use(express.json());

const employees = [
  {
    id: 101,
    name: "Rahul",
    active: true,
    role: "Developer",
    projects: [
      { name: "ERP", status: "COMPLETED", hours: 120 },
      { name: "CRM", status: "COMPLETED", hours: 90 },
    ],
    skills: ["JS", "React", "SQL"],
  },

  {
    id: 102,
    name: "Amit",
    active: true,
    role: "Developer",
    projects: [
      { name: "ERP", status: "COMPLETED", hours: 150 },
      { name: "BI", status: "ONGOING", hours: 80 },
      { name: "CRM", status: "COMPLETED", hours: 110 },
    ],
    skills: ["JS", "Python", "SQL", "PowerBI"],
  },

  {
    id: 103,
    name: "Ravi",
    active: false,
    role: "Developer",
    projects: [{ name: "ERP", status: "COMPLETED", hours: 200 }],
    skills: ["JS", "React"],
  },

  {
    id: 104,
    name: "Vikas",
    active: true,
    role: "Manager",
    projects: [
      { name: "ERP", status: "COMPLETED", hours: 180 },
      { name: "CRM", status: "COMPLETED", hours: 160 },
    ],
    skills: ["SQL", "PowerBI", "Excel"],
  },
];

const filterData = employees.filter((value) => {
  const completed = value.projects.filter(
    (project) => project.status === "COMPLETED",
  );

  console.log(completed);
  return (
    value.role === "Developer" &&
    value.active === true &&
    value.skills.includes("SQL") &&
    completed.length >= 2 &&
    completed.reduce((total, project) => total + project.hours, 0) >= 200 &&
    completed.every((project) => project.hours >= 90)
  );
});

console.log(JSON.stringify(filterData, null, 2));

app.get("/api/employees", (req, res) => {
  res.json({
    success: true,
    data: employees,
  });
});

// GET employee by ID
app.get("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.status(404).json({
      success: false,
      message: "Employee not found",
    });
  }

  res.json({
    success: true,
    data: employee,
  });
});

// FILTER employees
app.get("/api/employees/filter", (req, res) => {
  res.json({
    success: true,
    count: filterData.length,
    data: filterData,
  });
});

// POST employee
app.post("/api/employees", (req, res) => {
  const { name, role, department, salary } = req.body;

  const newEmployee = {
    id: employees.length + 101,
    name,
    role,
    department,
    salary,
  };

  employees.push(newEmployee);

  res.status(201).json({
    success: true,
    message: "Employee created",
    data: newEmployee,
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
