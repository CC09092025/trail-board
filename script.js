const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const filterInput = document.querySelector("#filter-input");
const loadButton = document.querySelector("#load-sample");
const loadMessage = document.querySelector("#load-message");
const sendButton = document.querySelector("#send-task");
const sendMessage = document.querySelector("#send-message");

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

async function loadSampleTasks() {
  loadMessage.textContent = "Loading...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const tasks = await response.json();

    for (const task of tasks) {
      addTaskToPage({ title: task.title, category: "Sample" });
    }

    loadMessage.textContent = "";
  } catch (error) {
    loadMessage.textContent = "Sorry, the sample tasks could not be loaded. Please try again.";
  }
}

async function sendTask() {
  const completedTasks = [...taskList.querySelectorAll("li.done")];

  if (completedTasks.length === 0) {
    sendMessage.textContent = "Mark at least one task as done first.";
    return;
  }

  sendMessage.textContent = "Sending...";

  try {
    const statuses = [];

    for (const task of completedTasks) {
      const title = task.querySelector(".task-title").textContent;

      const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          completed: true
        })
      });

      const data = await response.json();

      console.log("Status:", response.status);
      console.log(data);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      statuses.push(response.status);
    }

    sendMessage.textContent = `Sent ${statuses.length} completed task(s). Status: ${statuses.join(", ")}`;
  } catch (error) {
    sendMessage.textContent = "Sorry, the completed tasks could not be sent. Please try again.";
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

loadButton.addEventListener("click", loadSampleTasks);
sendButton.addEventListener("click", sendTask);
