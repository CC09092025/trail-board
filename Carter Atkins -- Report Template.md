# Applied Activity 6: Trail Board (Report)

**Student name:** Carter Atkins\
**Database track:** Track S (SQL Server)\
**GitHub username:** CC09092025\
**Trail name:** Copper Pine Loop\
**My own test task:** Rebuild the split cedar bench at the north lookout.

Paste **text**, not screenshots. Put commands and output in code blocks. Never paste passwords.

## Links

```text
Repository: https://github.com/CC09092025/trail-board
Pull Request (Mission 10): https://github.com/CC09092025/trail-board/pull/2/
Release (v1.0.0): https://github.com/CC09092025/trail-board/releases/tag/v1.0.0
index.js on GitHub: https://github.com/CC09092025/trail-board/blob/main/index.js
```

---

## Mission 0: Get Ready

Evidence 0

```text
PS C:\Users\carte\Projects\Applied-Activity-6> git --version
git version 2.55.0.windows.5

PS C:\Users\carte\Projects\Applied-Activity-6> git config --global -l
user.name=Carter Atkins
user.email=a00323762@mycambrian.ca
init.defaultbranch=main

PS C:\Users\carte\Projects\Applied-Activity-6> node --version
v26.15.0

PS C:\Users\carte\Projects\Applied-Activity-6> npm --version
11.21.3

Database version query and output: Microsoft SQL Server 2025 (RTM-GDR) (KB5132748) - 17.0.1155.3 (X64)   Oct 21 2026 13:19:27   Copyright (C) 2025 Microsoft Corporation  Standard Developer Edition (64-bit) on Windows 10 Pro 10.0 <X64> (Build 26200: ) (Hypervisor) 
```

---

## Mission 1: The Web, Git and GitHub

Evidence 1.1

```text
Status code for /todos/1: 200 OK
Status code for /todos/99999: 404 Not Found
```

```text
URL parts for https://trailboard.example:8080/tasks?done=true&limit=5#list
protocol: https://
host: trailboard.exampke
port: 8080
path: /tasks
query string: ?done=true&limit=5
fragment: #list
```

```text
What "stateless" means for a site with a login (one sentence): For a website, it would mean that every time the user refreshes the page, the browser would have no way of telling the server that it has already signed in, requiring the client to sign in every time they refresh the page or went to another page or closed the page and reopened it
```

Evidence 1

```text
pwd: C:\Users\carte\Projects\Applied-Activity-6

PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
d5da5f3 (HEAD -> main) Add README and .gitignore

PS C:\Users\carte\Projects\Applied-Activity-6> git remote -v
origin  https://github.com/CC09092025/trail-board.git (fetch)
origin  https://github.com/CC09092025/trail-board.git (push)

Repository link: https://github.com/CC09092025/trail-board

PS C:\Users\carte\Projects\Applied-Activity-6> cat README.md
# Trail Board: Every trail task, accounted for.

Built by Carter Atkins for the Sudbury Trail Crew.

Trail of the week: Copper Pine Loop
Copper Pine Loop follows a wooded route with a lookout overlooking the surrounding trail network.
```

Evidence 1.5: Console

```text
Page you used:
2 + 2: 4
document.title:'Google'
document.querySelectorAll("a").length: 17
```

---

## Mission 2: Plan Before You Build

```text
# Trail Board Plan

## Must Have
- Show all trail tasks.
- Add a new task.
- Mark a task as completed.
- Delete a task.
- Display the completed task count.

## Should Have
- Organize tasks by category.
- Provide clear validation messages.

## Could Have
- Filter tasks by their title.
- Display the trail associated with each task.

## Won't Have
- User accounts and authentication.
- Online payments.
```

```text
+--------------------------------+
| TRAIL BOARD                    |
| Every trail task, accounted    |
+--------------------------------+
| Copper Pine Loop               |
|                                |
| New job: [________________]    |
| Category: [Repair          v]  |
|                  [Add job]     |
|                                |
| 2 of 4 tasks completed         |
|                                |
| [ ] Clear fallen birch         |
|     Clearing                   |
|     [Done] [Delete]            |
|                                |
| [x] Repair lookout railing     |
|     Repair                     |
|     [Done] [Delete]            |
|                                |
| Safety reminder: Stay on       |
| marked trails.                 |
+--------------------------------+
| Built by Carter Atkins         |
+--------------------------------+
```

```text
POUR sentences
Perceivable: Task names, categories and completion states are presented as readable text.

Operable: Users can navigate the form and task buttons using a keyboard.

Understandable: Form labels and validation messages explain what users need to do.

Robust: Semantic HTML and correctly associated form labels support assistive technologies.
```

```text
Mission 2 Pull Request link (merged): https://github.com/CC09092025/trail-board/pull/1

PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
589d5ae (HEAD -> main, origin/main, origin/HEAD) Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

---

## Mission 3: Build the Page in HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="A shared task board for keeping Copper Pine Loop safe, clear, and maintained.">
    <title>Trail Board | Copper Pine Loop</title>
</head>
<body>
    <header>
        <p>Sudbury Trail Crew</p>
        <h1>Trail Board</h1>
        <p>Every trail task, accounted for.</p>

        <nav aria-label="Main navigation">
            <ul>
                <li><a href="#board">Today's Jobs</a></li>
                <li><a href="#about">About the Trail</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="board" aria-labelledby="board-heading">
            <h2 id="board-heading">Today's Jobs</h2>
            <p>Keep track of the work that helps everyone enjoy a safer trail.</p>

            <form id="task-form">
                <div>
                    <label for="task-input">New Job</label>
                    <input
                        type="text"
                        id="task-input"
                        name="title"
                        maxlength="80"
                        placeholder="e.g. Clear fallen branches"
                        required
                    >
                </div>

                <div>
                    <label for="category-select">Category</label>
                    <select id="category-select" name="categoryId" required>
                        <option value="" disabled selected>Select a category</option>
                        <option value="1">Clearing</option>
                        <option value="2">Repair</option>
                        <option value="3">Signage</option>
                        <option value="4">Safety</option>
                    </select>
                </div>

                <button type="submit">Add Job</button>
            </form>

            <p id="form-message" role="status" aria-live="polite"></p>

            <div>
                <h3>Task List</h3>
                <p id="task-count" aria-live="polite">0 of 0 done</p>
            </div>

            <ul id="task-list" aria-label="Trail tasks">
            </ul>
        </section>

        <section id="about" aria-labelledby="about-heading">
            <h2 id="about-heading">About Copper Pine Loop</h2>

            <p>
                Copper Pine Loop is maintained by the Sudbury Trail Crew.
                This board keeps maintenance jobs in one place so volunteers
                can coordinate clearing, repairs, signage, and safety work
                along the route.
            </p>

            <figure>
                <img
                    src="images/copper-pine-loop.jpg"
                    alt="Wooded walking trail winding through a forest of evergreen and birch trees."
                    width="1200"
                    height="800"
                >
                <figcaption>Copper Pine Loop</figcaption>
            </figure>
        </section>

        <aside aria-labelledby="safety-heading">
            <h2 id="safety-heading">Trail Safety</h2>
            <p>
                Stay on marked trails and report hazards before attempting repairs.
            </p>
        </aside>
    </main>

    <footer>
        <p>Built by Carter Atkins</p>
    </footer>
</body>
</html>
```

```text
W3C validator result line: Document checking completed. No errors or warnings to show.


document.querySelectorAll("h1").length: 1
PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
e66e66d (HEAD -> main, origin/main, origin/HEAD) Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

---

## Mission 4: Make It Look Like a Trail Board

```css
:root {
  --birch: #f7f3e8;
  --forest: #1f5d3a;
  --trail: #b8520f;
  --ink: #1e2a22;
  --muted: #4d5c52;
  --card: #ffffff;
  --radius: 0.75rem;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, "Segoe UI", Roboto, sans-serif;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--ink);
  background: var(--birch);
}

header {
  padding: 1.5rem 1rem;
  color: var(--birch);
  text-align: center;
  background: var(--forest);
}

header p {
  margin: 0.25rem 0;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 1.5rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

nav a {
  color: var(--birch);
  font-weight: 600;
  text-decoration: none;
}

nav a:hover,
nav a:focus-visible {
  text-decoration: underline;
}

h1,
h2 {
  line-height: 1.2;
  color: var(--forest);
}

header h1 {
  margin: 0;
  color: var(--birch);
}

main {
  display: grid;
  gap: 1.5rem;
  max-width: 64rem;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

.card {
  padding: 1.5rem;
  background: var(--card);
  border: 1px solid #d9d2c3;
  border-radius: var(--radius);
  box-shadow: 0 4px 12px rgb(30 42 34 / 0.08);
}

#task-form {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: end;
}

.row {
  display: flex;
  flex: 1 1 14rem;
  flex-direction: column;
  gap: 0.3rem;
}

.row label {
  font-weight: 600;
}

.row input,
.row select {
  width: 100%;
  padding: 0.55rem 0.65rem;
  font: inherit;
  color: inherit;
  background: var(--birch);
  border: 1px solid #b9b2a2;
  border-radius: 0.5rem;
}

.row input:focus,
.row select:focus {
  border-color: var(--trail);
  outline: 3px solid rgb(184 82 15 / 0.35);
  outline-offset: 1px;
}

.btn {
  display: inline-block;
  padding: 0.6rem 1.1rem;
  font: inherit;
  font-weight: 600;
  line-height: 1.2;
  color: #fff;
  cursor: pointer;
  background: var(--forest);
  border: 2px solid transparent;
  border-radius: 0.5rem;
  transition: background-color 0.2s ease, transform 0.1s ease;
}

.btn:hover {
  background: #17452b;
}

.btn:active {
  transform: translateY(1px);
}

.btn:focus-visible {
  outline: 3px solid var(--trail);
  outline-offset: 2px;
}

.btn-danger {
  background: var(--trail);
}

.btn-danger:hover {
  background: #8f3f0b;
}

.done {
  color: var(--muted);
  text-decoration: line-through;
}

#form-message {
  min-height: 1.5rem;
  font-weight: 600;
  color: var(--trail);
}

#task-list {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

#task-list li {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
  padding: 0.75rem 1rem;
  background: var(--birch);
  border-left: 4px solid var(--forest);
  border-radius: 0.5rem;
}

#task-list li.done {
  border-left-color: var(--muted);
  opacity: 0.85;
}

aside {
  padding: 1rem 1.5rem;
  background: #eef0e4;
  border-left: 6px solid var(--trail);
  border-radius: var(--radius);
}

footer {
  padding: 1.5rem 1rem;
  color: var(--muted);
  text-align: center;
}

@media (min-width: 768px) {
  main {
    grid-template-columns: 1.4fr 1fr;
    padding: 2rem 1.5rem;
  }

  #board {
    grid-column: 1 / -1;
  }
}
```

```text
Why does the header h1 need its own colour rule (specificity, one sentence): The shared `h1, h2` rule makes every heading forest green, so `header h1` needs its own rule with higher specificity (0,0,2 versus 0,0,1) to override that colour and make the title birch so it stands out against the dark green header.
```

```text
What changes at 768 px (one sentence): At 768 px and wider, `main` becomes a two-column grid with `#board` spanning both columns, and the padding increases from `1.5rem 1rem` to `2rem 1.5rem`.
```

```text
Contrast results (colour pair and ratio)
1. --ink on --birch: 13.43:1
2. white on --trail: 4.93:1
3. your own accent colour: (1F5D3A on F7F3E8) 7.05:1
```

```text
getComputedStyle(document.body).backgroundColor: 'rgb(247, 243, 232)'

PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
7b8c026 (HEAD -> main, origin/main, origin/HEAD) Add styles.css
e66e66d Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

---

## Mission 5: JavaScript

```js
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

```

```text
document.querySelector("#task-count").textContent (after adding and ticking YOUR OWN TASK): '0 of 1 done'
What the page shows when you type <b>bold?</b> as a task: It is shown as a plain text instead of attempting to convert the html.
Breakpoint note (one sentence about the Scope panel): The Scope panel shows which variables are accessible at the current breakpoint, including their values, and helps me understand where those variables are defined and available.
Stretch (optional): yes
```

---

## Mission 6: Fetch

```js
function updateTaskCount() {
  const total = taskList.children.length;
  const completed = taskList.querySelectorAll(".done").length;
  taskCount.textContent = `${completed} of ${total} done`;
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

  listItem.append(title, category, doneButton, deleteButton);
  taskList.append(listItem);
  updateTaskCount();
}
```

```text
#load-message text when offline: 'Sorry, the sample tasks could not be loaded. Please try again.'
Status code for the /todoz test: 404
Why does fetch need await twice (one sentence): The first await resolves as soon as the response headers and status arrive, while the second await waits for the streamed response body to finish downloading and parsing.
```

```js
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
```

```text
Status code and object printed by sendTask(): {title: 'Rebuild the split cedar bench at the north lookout.', completed: false, id: 201}

PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
3e1876e (HEAD -> main) Send Task
03c6fe9 Load Sample Tasks
98df40e Add filtering feature
4a3f59a Add update task count feature
7579814 Add update task and create task
28495e8 Add script.js
7b8c026 (origin/main, origin/HEAD) Add styles.css
e66e66d Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

---

## Mission 7: Node

```text
PS C:\Users\carte\Projects\Applied-Activity-6> node hello.js
Task title: Clear fallen birch
Node version: v26.15.0
Character count: 18
80 characters or fewer: true
PS C:\Users\carte\Projects\Applied-Activity-6> node hello.js "Rebuild the split cedar bench at the north lookout."
Task title: Rebuild the split cedar bench at the north lookout.
Node version: v26.15.0
Character count: 51
80 characters or fewer: true
PS C:\Users\carte\Projects\Applied-Activity-6>
```

```json
{
  "name": "trail-board",
  "version": "1.0.0",
  "description": "Built by Carter Atkins for the Sudbury Trail Crew.",
  "main": "backup.js",
  "directories": {
    "doc": "docs"
  },
  "scripts": {
    "hello": "node hello.js"
  },
  "repository": {
    "type": "git",
    "url": "git+https://github.com/CC09092025/trail-board.git"
  },
  "keywords": [],
  "author": "Carter Atkins",
  "license": "ISC",
  "type": "commonjs",
  "bugs": {
    "url": "https://github.com/CC09092025/trail-board/issues"
  },
  "homepage": "https://github.com/CC09092025/trail-board#readme"
}
```

```js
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

```

```text
PS C:\Users\carte\Projects\Applied-Activity-6> node try-tools.js
Created task: {
  id: 1,
  title: 'Rebuild the split cedar bench at the north lookout.',
  categoryId: 2,
  completed: false
}
Completed tasks: 1
Clearing tasks: 1

PS C:\Users\carte\Projects\Applied-Activity-6> git status
On branch main
Your branch is ahead of 'origin/main' by 2 commits.
  (use "git push" to publish your local commits)

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   package.json

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   Carter Atkins -- Report Template.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        lib/
        try-tools.js


PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
94ea018 (HEAD -> main) Add lib
4bcf7df Add backup.js
8dc24a1 Add hello.js
9806ba1 (origin/main, origin/HEAD) Send Task
03c6fe9 Load Sample Tasks
98df40e Add filtering feature
4a3f59a Add update task count feature
7579814 Add update task and create task
28495e8 Add script.js
7b8c026 Add styles.css
e66e66d Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

---

## Mission 8: Express

```js
const express = require("express");

const app = express();
const port = 3000;

app.get("/hello", (req, res) => {
  res.send("Hello from Trail Board!");
});

app.get("/about", (req, res) => {
  res.json({
    name: "Carter Atkins",
    trail: "Copper Pine Loop"
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
```

```text
PS C:\Users\carte> curl.exe -i http://localhost:3000/categories
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 104
ETag: W/"68-oiL2Ctx5Zk7aNe6kLMuWuQuzeyg"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"name":"Clearing"},{"id":2,"name":"Repair"},{"id":3,"name":"Signage"},{"id":4,"name":"Safety"}]
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i http://localhost:3000/tasks
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2
ETag: W/"2-l9Fw4VUO7kr8CvBlt4zaMCqXZ0w"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[]
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"Rebuild the split cedar bench at the north lookout.","categoryId":2}'
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 103
ETag: W/"67-5WoZmQfiPSG2YPNixtG/1J1nfO4"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"title":"Rebuild the split cedar bench at the north lookout.","categoryId":2,"completed":false}
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i "http://localhost:3000/tasks?done=true"
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2
ETag: W/"2-l9Fw4VUO7kr8CvBlt4zaMCqXZ0w"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[]
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X PATCH http://localhost:3000/tasks/1 -H "Content-Type: application/json" -d '{}'
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 102
ETag: W/"66-I8NDspAt1U7b2Xdmfrkr3/38ZOg"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"title":"Rebuild the split cedar bench at the north lookout.","categoryId":2,"completed":true}
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X PATCH http://localhost:3000/tasks/1 -H "Content-Type: application/json" -d '{"completed":false}'
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 103
ETag: W/"67-5WoZmQfiPSG2YPNixtG/1J1nfO4"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"title":"Rebuild the split cedar bench at the north lookout.","categoryId":2,"completed":false}
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"","categoryId":99}'

HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 56
ETag: W/"38-EQ1bZyRaWCMkJKnN0yBpBBL6DYQ"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"A title and a valid categoryId are required."}
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X PATCH http://localhost:3000/tasks/999 -H "Content-Type: application/json" -d '{}'
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 27
ETag: W/"1b-U+IGTUOxefCZ4+1oh0S4K+JnPeM"
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Task not found."}
PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X DELETE http://localhost:3000/tasks/1
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Fri, 11 Dec 2026 07:21:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

PS C:\Users\carte>
PS C:\Users\carte> curl.exe -i -X DELETE http://localhost:3000/tasks/1
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 27
ETag: W/"1b-U+IGTUOxefCZ4+1oh0S4K+JnPeM"
Date: Fri, 11 Dec 2026 07:21:45 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Task not found."}
PS C:\Users\carte>
```

```text
[nodemon] 3.1.14
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node index.js`
Server listening on port 3000
GET /categories
GET /tasks
POST /tasks
GET /tasks?done=true
PATCH /tasks/1
PATCH /tasks/1
POST /tasks
PATCH /tasks/999
DELETE /tasks/1
DELETE /tasks/1
```

```text
await (await fetch("/tasks")).json() result in the Console: []
What does next() do (one sentence): Retrieves the next item from an iterator

PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
c291643 (HEAD -> main) All the express stuff n' whatnot
94ea018 Add lib
4bcf7df Add backup.js
8dc24a1 Add hello.js
9806ba1 (origin/main, origin/HEAD) Send Task
03c6fe9 Load Sample Tasks
98df40e Add filtering feature
4a3f59a Add update task count feature
7579814 Add update task and create task
28495e8 Add script.js
7b8c026 Add styles.css
e66e66d Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

---

## Mission 9A: Database design and SQL

```text
┌──────────────────────────┐
│        categories        │
├──────────────────────────┤
│ PK  id       INT IDENTITY│
│     name     NVARCHAR(40)│
│              NOT NULL    │
│              UNIQUE      │
└──────────────┬───────────┘
               │
               │ 1
               │
               │
               │ *
┌──────────────▼───────────┐
│          tasks           │
├──────────────────────────┤
│ PK  id          INT IDENTITY
│     title       NVARCHAR(80)
│                 NOT NULL │
│     completed   BIT      │
│                 NOT NULL │
│                 DEFAULT 0│
│ FK  category_id INT      │
│                 NOT NULL │
│ FK  trail_id    INT      │
│                 NULL     │
└──────────────▲───────────┘
               │
               │ *
               │
               │ 1
┌──────────────┴───────────┐
│          trails          │
├──────────────────────────┤
│ PK  id       INT IDENTITY│
│     name     NVARCHAR(60)│
│              NOT NULL    │
│              UNIQUE      │
└──────────────────────────┘
```

```text
trail_id is allowed to be empty but category_id is not, because: Because category_id is required to classify every task, while trail_id is optional because a task does not necessarily have to be associated with a specific trail.
```

```sql
CREATE TABLE categories (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE trails (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE tasks (
    id INT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(80) NOT NULL,
    completed BIT NOT NULL DEFAULT 0,
    category_id INT NOT NULL,
    trail_id INT NULL,

    CONSTRAINT FK_tasks_categories
        FOREIGN KEY (category_id)
        REFERENCES categories(id),

    CONSTRAINT FK_tasks_trails
        FOREIGN KEY (trail_id)
        REFERENCES trails(id)
);
```

```text
1	Clearing
2	Repair
4	Safety
3	Signage
```

```sql
INSERT INTO tasks (title, category_id, trail_id)
VALUES ('Repaint bridge markers', 3, 2);
(1 row affected) / Completion time: 2026-12-11T03:15:45.9070842-05:00

INSERT INTO tasks (title, category_id, trail_id)
VALUES (
    'Rebuild the split cedar bench at the north lookout.',
    2,
    1
);
(1 row affected) / Completion time: 2026-12-11T03:16:13.7869238-05:00

UPDATE tasks
SET completed = 1
WHERE title = 'Rebuild the split cedar bench at the north lookout.';
(1 row affected) / Completion time: 2026-12-11T03:16:34.8341671-05:00

SELECT
    t.id,
    t.title,
    t.completed,
    c.name AS category,
    tr.name AS trail
FROM tasks AS t
JOIN categories AS c
    ON c.id = t.category_id
JOIN trails AS tr
    ON tr.id = t.trail_id;
1	Repaint bridge markers	0	Signage	Lake Ramsey Loop
2	Rebuild the split cedar bench at the north lookout.	1	Repair	Copper Pine Loop
    
INSERT INTO tasks (title, category_id, trail_id)
VALUES ('Invalid category test', 99, 1);
Msg 547, Level 16, State 0, Line 75
The INSERT statement conflicted with the FOREIGN KEY constraint "FK_tasks_categories". The conflict occurred in database "TrailBoard", table "dbo.categories", column 'id'.

DELETE FROM tasks
WHERE title = 'Repaint bridge markers';
(1 row affected) / Completion time: 2026-12-11T03:17:31.8295543-05:00
```

## Mission 9B: Express and the database

```text
DB_HOST=localhost
DB_PORT=1433
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=trailboard


PS C:\Users\carte\Projects\Applied-Activity-6> git ls-files .env
PS C:\Users\carte\Projects\Applied-Activity-6>
```

```js
require("dotenv").config();

const sql = require("mssql");

const config = {
  server: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 1433,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

let poolPromise;

function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config);
  }

  return poolPromise;
}

async function getCategories() {
  const pool = await getPool();
  const result = await pool.request().query(
    "SELECT id, name FROM categories ORDER BY id;"
  );

  return result.recordset;
}

async function getTasks() {
  const pool = await getPool();
  const result = await pool.request().query(
    `SELECT t.id, t.title, t.completed, t.category_id, c.name AS category_name, t.trail_id
     FROM tasks t
     JOIN categories c ON c.id = t.category_id
     ORDER BY t.id DESC;`
  );

  return result.recordset;
}

async function addTask(title, categoryId) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("title", sql.NVarChar(80), title)
    .input("categoryId", sql.Int, categoryId)
    .query(
      `INSERT INTO tasks (title, category_id)
       OUTPUT INSERTED.id, INSERTED.title, INSERTED.completed, INSERTED.category_id
       VALUES (@title, @categoryId);`
    );

  return result.recordset[0];
}

async function toggleTask(id) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query(
      `UPDATE tasks
       SET completed = CASE WHEN completed = 1 THEN 0 ELSE 1 END
       OUTPUT INSERTED.id, INSERTED.title, INSERTED.completed, INSERTED.category_id
       WHERE id = @id;`
    );

  return result.recordset[0] || null;
}

async function removeTask(id) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query("DELETE FROM tasks WHERE id = @id;");

  return result.rowsAffected[0] > 0;
}

module.exports = {
  getCategories,
  getTasks,
  addTask,
  toggleTask,
  removeTask
};
```

```js
const express = require("express");
const db = require("./db");

const app = express();
const port = 3000;

app.use(function (req, res, next) {
  console.log(req.method + " " + req.url);
  next();
});

app.use(express.static("public"));
app.use(express.json());

app.get("/hello", (req, res) => {
  res.send("Hello from Trail Board!");
});

app.get("/about", (req, res) => {
  res.json({
    name: "Carter Atkins",
    trail: "Copper Pine Loop"
  });
});

app.get("/categories", async (req, res) => {
  try {
    const categories = await db.getCategories();
    res.json(categories);
  } catch (error) {
    console.error("GET /categories failed:", error);
    res.status(500).json({ error: "Could not load categories." });
  }
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await db.getTasks();

    if (req.query.done === "true") {
      return res.json(tasks.filter((task) => task.completed === true));
    }

    res.json(tasks);
  } catch (error) {
    console.error("GET /tasks failed:", error);
    res.status(500).json({ error: "Could not load tasks." });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const body = req.body || {};
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const categoryId = Number(body.categoryId);

    if (!title || !Number.isInteger(categoryId) || categoryId <= 0) {
      return res.status(400).json({
        error: "A title and a valid categoryId are required."
      });
    }

    const task = await db.addTask(title, categoryId);
    res.status(201).json(task);
  } catch (error) {
    console.error("POST /tasks failed:", error);

    if (error.number === 547) {
      return res.status(400).json({ error: "A valid categoryId is required." });
    }

    res.status(500).json({ error: "Could not create task." });
  }
});

app.patch("/tasks/:id", async (req, res) => {
  try {
    const body = req.body || {};
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "A valid task id is required." });
    }

    if (body.completed !== undefined && typeof body.completed !== "boolean") {
      return res.status(400).json({ error: "completed must be true or false." });
    }

    const task = await db.toggleTask(id, body.completed);

    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.json(task);
  } catch (error) {
    console.error("PATCH /tasks/:id failed:", error);
    res.status(500).json({ error: "Could not update task." });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "A valid task id is required." });
    }

    const removed = await db.removeTask(id);

    if (!removed) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.status(204).end();
  } catch (error) {
    console.error("DELETE /tasks/:id failed:", error);
    res.status(500).json({ error: "Could not delete task." });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
```

```text
Restart test:
1. [{"id":7,"title":"EUWHUGIREIVGJUHERTUIJCH7VYE89KEUJRTHOUJKOEIVRTUVHRUFJC7YGHVIJTHDIVEUFJKO87GVJHCI","completed":false,"category_id":1,"category_name":"Clearing","trail_id":null},{"id":6,"title":"Now imagine if I added a wild nonsense task to this.... hmmm.... I wouldn't....?","completed":false,"category_id":3,"category_name":"Signage","trail_id":null},{"id":2,"title":"Rebuild the split cedar bench at the north lookout.","completed":true,"category_id":2,"category_name":"Repair","trail_id":1}]
2. Yes
3. [{"id":7,"title":"EUWHUGIREIVGJUHERTUIJCH7VYE89KEUJRTHOUJKOEIVRTUVHRUFJC7YGHVIJTHDIVEUFJKO87GVJHCI","completed":false,"category_id":1,"category_name":"Clearing","trail_id":null},{"id":6,"title":"Now imagine if I added a wild nonsense task to this.... hmmm.... I wouldn't....?","completed":false,"category_id":3,"category_name":"Signage","trail_id":null},{"id":2,"title":"Rebuild the split cedar bench at the north lookout.","completed":true,"category_id":2,"category_name":"Repair","trail_id":1}]
```

```text
SELECT * FROM tasks WHERE title = '' OR '1'='1'

SQL injection answer (two sentences): If the dangerous query were used, the input ' OR '1'='1 could change the SQL condition so it evaluates as true, potentially returning every row instead of only the intended match. My addTask() function uses parameterized queries, which send the title separately from the SQL statement, so the input is treated as data rather than executable SQL.

PS C:\Users\carte\Projects\Applied-Activity-6> git log --oneline
7f4bbc5 (HEAD -> sql) Add final piece
70a1124 Add SQL Server dependencies and environment template
22ebeb0 Add SQL Server database schema
c291643 (main) All the express stuff n' whatnot
94ea018 Add lib
4bcf7df Add backup.js
8dc24a1 Add hello.js
9806ba1 (origin/main, origin/HEAD) Send Task
03c6fe9 Load Sample Tasks
98df40e Add filtering feature
4a3f59a Add update task count feature
7579814 Add update task and create task
28495e8 Add script.js
7b8c026 Add styles.css
e66e66d Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
PS C:\Users\carte\Projects\Applied-Activity-6>
```

```text
9B status: connected.

The Express server successfully connects to SQL Server. Tasks are stored in the database and remain available after restarting the server.
```

---

## Mission 10: Ship It

```text
Pull Request link: https://github.com/CC09092025/trail-board/pull/2/
Release link: https://github.com/CC09092025/trail-board/releases/tag/v1.0.0
PS C:\Users\carte\Projects\Applied-Activity-6> git tag
v1.0.0
49e8f95 (HEAD -> main, tag: v1.0.0, origin/main, origin/HEAD) Update Carter Atkins -- Report Template.md
e38bbab Merge pull request #2 from CC09092025/sql
6e3e023 (origin/sql) Merge branch 'main' into sql
c357570 dc
5568e76 (sql) Add final piece
70a1124 Add SQL Server dependencies and environment template
22ebeb0 Add SQL Server database schema
c291643 All the express stuff n' whatnot
94ea018 Add lib
4bcf7df Add backup.js
8dc24a1 Add hello.js
9806ba1 Send Task
03c6fe9 Load Sample Tasks
98df40e Add filtering feature
4a3f59a Add update task count feature
7579814 Add update task and create task
28495e8 Add script.js
7b8c026 Add styles.css
e66e66d Add index.html
589d5ae Merge pull request #1 from CC09092025/add-plan
eaf206a (origin/add-plan, add-plan) Add Trail Board project plan
878bf23 (origin/add-trail-note, add-trail-note) Add Copper Pine Loop description
d5da5f3 Add README and .gitignore
```

```text
# Trail Board: Every trail task, accounted for.

Built by Carter Atkins for the Sudbury Trail Crew.

Trail of the week: Copper Pine Loop
Copper Pine Loop follows a wooded route with a lookout overlooking the surrounding trail network.```

```text
Clean-clone test: the steps you ran, what failed, and what you fixed:
1. Cloned the Repository
2. Use npm install to install dependencies
3. Create a .env file, adding the username and password
3. Confirm database server is running
4. Use npm run dev to startup frontend
5. Confirm that tasks can be loaded, added, removed, and modified.
All steps were confirmed and no adjustments were necessary
```

```text
**Reflection 1:** When a task is added, it passes through the website form, JavaScript, Express API route, database module, and finally gets stored in the SQL Server database.

**Reflection 2:** The hardest part was configuring SQL Server so the server and application could connect to and communicate with the database, which I resolved by setting up the connection and testing it.

**Reflection 3:** I would extend Missions 3, 8, and 9 to add login functionality, including a login interface, authentication API routes, and database storage for user accounts.
```

---

## Before you submit

- [x] I replaced every placeholder (search for `YOUR`).
- [x] The repository is public and the links open when I am logged out.
- [x] No password, token or real `.env` is in this report or in the repository.
- [x] My commit counts reach the numbers at the Trail Markers.
- [ ] I ran the clean-clone test.
