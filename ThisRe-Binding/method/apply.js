function introduce(developer) {
  return `${developer.name} is a ${developer.role} at  ${this.company}(${this.name})`;
}

const user = {
  name: "Company",
  company: "SCHERDEL PERFETC SPRINGS PVT LTD.",
};

const developers = [
  { name: "Chandan", role: "FULL STACK  Developer" },
  { name: "Rahul", role: "Backend Developer" },
  { name: "Amit", role: "Full Stack Developer" },
];

const data = developers.map((developer) => {
  return introduce.apply(user, [developer]);
});

console.log(data);
