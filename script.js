const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const filterInput = document.querySelector("#filter-input");

function updateTaskCount() {
  const total = taskList.children.length;
  const completed = taskList.querySelectorAll(".done").length;
  taskCount.textContent = `${completed} of ${total} done`;
}

function filterTasks(searchText) {
  const search = searchText.trim().toLowerCase();

  for (const task of taskList.children) {
    const title = task.querySelector(".task-title").textContent.toLowerCase();
    task.hidden = !title.includes(search);
  }
}

function addTaskToPage(task) {
  const listItem = document.createElement("li");
  listItem.classList.add("card");

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const category = document.createElement("span");
  category.className = "task-category";
  category.textContent = task.category;

  const doneButton = document.createElement("button");
  doneButton.type = "button";
  doneButton.className = "btn";
  doneButton.textContent = "Done";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-danger";
  deleteButton.textContent = "Delete";

  doneButton.addEventListener("click", () => {
    listItem.classList.toggle("done");
    updateTaskCount();
  });

  deleteButton.addEventListener("click", () => {
    listItem.remove();
    updateTaskCount();
  });

  listItem.append(title, category, doneButton, deleteButton);
  taskList.append(listItem);
  updateTaskCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") {
    formMessage.textContent = "Enter a job title before adding it.";
    taskInput.focus();
    return;
  }

  const category = categorySelect.selectedOptions[0].textContent;

  addTaskToPage({ title, category });

  formMessage.textContent = "";
  taskInput.value = "";
  taskInput.focus();
});

filterInput.addEventListener("input", () => {
  filterTasks(filterInput.value);
});
