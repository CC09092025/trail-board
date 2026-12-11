const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const filterInput = document.querySelector("#filter-input");
const loadButton = document.querySelector("#reload-tasks");
const loadMessage = document.querySelector("#load-message");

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

function applyFilter() {
  if (!filterInput) {
    return;
  }

  filterTasks(filterInput.value);
}

function showFormMessage(message) {
  formMessage.textContent = message;
}

function showLoadMessage(message) {
  loadMessage.textContent = message;
}

function clearTasks() {
  taskList.textContent = "";
  updateTaskCount();
}

async function fetchJSON(url, options) {
  const response = await fetch(url, options);
  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}`);
  }

  return data;
}

function addTaskToPage(task) {
  const listItem = document.createElement("li");
  listItem.classList.add("card");
  listItem.dataset.taskId = String(task.id);

  if (task.completed) {
    listItem.classList.add("done");
  }

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const category = document.createElement("span");
  category.className = "task-category";
  category.textContent = task.category_name || task.category || "Uncategorized";

  const doneButton = document.createElement("button");
  doneButton.type = "button";
  doneButton.className = "btn";
  doneButton.textContent = "Done";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn btn-danger";
  deleteButton.textContent = "Delete";

  doneButton.addEventListener("click", async () => {
    showFormMessage("");

    try {
      const updatedTask = await fetchJSON(`/tasks/${task.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({})
      });

      listItem.classList.toggle("done", Boolean(updatedTask.completed));
      updateTaskCount();
      applyFilter();
    } catch (error) {
      showFormMessage(error.message || "Sorry, the task could not be updated.");
    }
  });

  deleteButton.addEventListener("click", async () => {
    showFormMessage("");

    try {
      await fetchJSON(`/tasks/${task.id}`, {
        method: "DELETE"
      });

      listItem.remove();
      updateTaskCount();
    } catch (error) {
      showFormMessage(error.message || "Sorry, the task could not be deleted.");
    }
  });

  listItem.append(title, category, doneButton, deleteButton);
  taskList.append(listItem);
  updateTaskCount();
  applyFilter();
}

async function loadCategories() {
  const categories = await fetchJSON("/categories");

  categorySelect.textContent = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.selected = true;
  placeholder.textContent = "Select a category";
  categorySelect.append(placeholder);

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = String(category.id);
    option.textContent = category.name;
    categorySelect.append(option);
  }
}

async function loadTasks() {
  showLoadMessage("Loading...");

  try {
    const tasks = await fetchJSON("/tasks");
    clearTasks();

    for (const task of tasks) {
      addTaskToPage(task);
    }

    showLoadMessage("");
  } catch (error) {
    clearTasks();
    showLoadMessage(error.message || "Sorry, the tasks could not be loaded.");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showFormMessage("");

  const title = taskInput.value.trim();
  const categoryId = Number(categorySelect.value);

  if (title === "") {
    showFormMessage("Enter a job title before adding it.");
    taskInput.focus();
    return;
  }

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    showFormMessage("Choose a category before adding the task.");
    categorySelect.focus();
    return;
  }

  try {
    const task = await fetchJSON("/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, categoryId })
    });

    task.category_name = categorySelect.selectedOptions[0].textContent;
    addTaskToPage(task);
    taskInput.value = "";
    taskInput.focus();
  } catch (error) {
    showFormMessage(error.message || "Sorry, the task could not be added.");
  }
});

filterInput.addEventListener("input", () => {
  filterTasks(filterInput.value);
});

loadButton.addEventListener("click", loadTasks);

async function initializePage() {
  try {
    await loadCategories();
  } catch (error) {
    showFormMessage(error.message || "Sorry, categories could not be loaded.");
  }

  await loadTasks();
}

initializePage();
