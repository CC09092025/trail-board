const { makeTask, countDone, countByCategory } = require("./lib/trailTools");

const tasks = [
  makeTask(1, "Rebuild the split cedar bench at the north lookout.", 2),
  makeTask(2, "Clear fallen birch", 1),
  makeTask(3, "Replace trail sign", 3)
];

tasks[1].completed = true;

console.log("Created task:", tasks[0]);
console.log("Completed tasks:", countDone(tasks));
console.log("Clearing tasks:", countByCategory(tasks, 1));
