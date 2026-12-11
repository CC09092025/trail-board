const fs = require("fs");

const tasks = [
  {
    id: 1,
    title: "Rebuild the split cedar bench at the north lookout.",
    completed: false
  },
  {
    id: 2,
    title: "Clear fallen birch",
    completed: true
  }
];

fs.writeFileSync("tasks-backup.json", JSON.stringify(tasks, null, 2));

const backup = JSON.parse(fs.readFileSync("tasks-backup.json", "utf8"));

console.log(`Number of tasks: ${backup.length}`);
console.log(`First task title: ${backup[0].title}`);
