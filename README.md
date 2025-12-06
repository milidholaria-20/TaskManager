# Task Manager (Node.js Assignment)

## Task
Create a simple command-line Task Manager using only Node.js core modules.  
The app should store tasks in a JSON file and support basic task operations.

## Features
- Add a task: `node app.js add "Task name"`
- List all tasks: `node app.js list`
- Update a task: `node app.js update <id> "New task name"`
- Mark a task as done: `node app.js done <id>`
- Remove a task: `node app.js remove <id>`

## Files Included
- `app.js` – Task Manager CLI application
- `tasks.json` – Stores all tasks in JSON format
- `README.md` – Documentation for the assignment

## Usage Examples
```bash
node app.js add "Buy milk"
node app.js list
node app.js update 1 "Buy milk and bread"
node app.js done 1
node app.js remove 1
