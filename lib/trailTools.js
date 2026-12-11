function makeTask(id, title, categoryId) {
  return {
    id,
    title,
    categoryId,
    completed: false
  };
}

function countDone(tasks) {
  return tasks.filter((task) => task.completed).length;
}

function countByCategory(tasks, categoryId) {
  return tasks.filter((task) => task.categoryId === categoryId).length;
}

module.exports = {
  makeTask,
  countDone,
  countByCategory
};
