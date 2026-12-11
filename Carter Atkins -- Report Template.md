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
Pull Request (Mission 10):
Release (v1.0.0):
index.js on GitHub:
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
Mission 2 Pull Request link (merged):
git log --oneline:
```

---

## Mission 3: Build the Page in HTML

```html
Paste your complete index.html here
```

```text
W3C validator result line:
document.querySelectorAll("h1").length:
git log --oneline:
```

---

## Mission 4: Make It Look Like a Trail Board

```css
Paste your complete styles.css here
```

```text
Why does the header h1 need its own colour rule (specificity, one sentence):
```

```text
What changes at 768 px (one sentence):
```

```text
Contrast results (colour pair and ratio)
1. --ink on --birch:
2. white on --trail:
3. your own accent colour:
```

```text
getComputedStyle(document.body).backgroundColor:
git log --oneline:
```

---

## Mission 5: JavaScript

```js
Paste your complete script.js here (the Mission 5 version, or the final one if it still shows the same functions)
```

```text
document.querySelector("#task-count").textContent (after adding and ticking YOUR OWN TASK):
What the page shows when you type <b>bold?</b> as a task:
Breakpoint note (one sentence about the Scope panel):
Stretch (optional): filterTasks done? yes / no
git log --oneline:
```

---

## Mission 6: Fetch

```js
Paste loadSampleTasks and addTaskToPage here
```

```text
#load-message text when offline:
Status code for the /todoz test:
Why does fetch need await twice (one sentence):
```

```js
Paste your sendTask function here
```

```text
Status code and object printed by sendTask():
git log --oneline:
```

---

## Mission 7: Node

```text
Output of: node hello.js "YOUR OWN TASK"
Output of: node backup.js
```

```json
Paste your package.json here
```

```js
Paste lib/trailTools.js here (with countByCategory exported)
```

```text
Output of try-tools.js:
Output of git status (no node_modules):
git log --oneline:
```

---

## Mission 8: Express

```js
Paste your complete index.js (Mission 8 version, in-memory) here
```

```text
curl or Postman: command, then the status line, for each of the five calls (expect 201, 200, 200, 400, 204)
```

```text
Terminal log showing three requests from the logging middleware:
```

```text
await (await fetch("/tasks")).json() result in the Console:
What does next() do (one sentence):
git log --oneline:
```

---

## Mission 9A: Database design and SQL

```text
Text-art ERD (with NOT NULL, UNIQUE, DEFAULT marked):
```

```text
trail_id is allowed to be empty but category_id is not, because:
```

```sql
-- Your three CREATE TABLE statements
```

```text
SELECT * FROM categories; (result)
```

```sql
-- 1. INSERT with YOUR OWN TASK on YOUR TRAIL NAME
-- 2. UPDATE completed with a WHERE
-- 3. SELECT with two joins
-- 4. INSERT with category_id = 99, and the exact error message
-- 5. DELETE of the sample task
-- Paste the results for each
```

## Mission 9B: Express and the database

```text
.env.example:
git ls-files .env (must print nothing):
```

```js
Paste your complete db.js here (no passwords)
```

```js
Paste your complete index.js here (final, database version)
```

```text
Restart test:
1. SELECT * FROM tasks; (before restart):
2. Server restarted: yes / no
3. curl -i http://localhost:3000/tasks (after restart):
```

```text
SQL injection answer (two sentences):
git log --oneline:
```

```text
9B status: connected / not connected, see error
If not connected: exact error text and the steps you tried:
```

---

## Mission 10: Ship It

```text
Pull Request link:
Release link:
git tag:
git log --oneline:
```

```text
README text:
```

```text
Clean-clone test: the steps you ran, what failed, and what you fixed:
```

```text
Reflection 1 (one task, every layer it passes through):

Reflection 2 (the hardest thing and what you did):

Reflection 3 (login idea: which Missions would you extend, and why):
```

---

## Before you submit

- [ ] I replaced every placeholder (search for `YOUR`).
- [ ] The repository is public and the links open when I am logged out.
- [ ] No password, token or real `.env` is in this report or in the repository.
- [ ] My commit counts reach the numbers at the Trail Markers.
- [ ] I ran the clean-clone test.