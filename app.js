const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "tasks.json");

function loadTasks() {
  try {
    const text = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), "utf8");
}

function getNextId(tasks) {
  if (tasks.length === 0) return 1;
  let max = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id > max) {
      max = tasks[i].id;
    }
  }
  return max + 1;
}

const args = process.argv.slice(2);
const command = args[0];

switch ((command || "").toLowerCase()) {

  case "add": {
    const label = args.slice(1).join(" ").trim();

    if (!label) {
      console.log("Please enter a task description.");
      break;
    }

    const tasks = loadTasks();
    const id = getNextId(tasks);

    const newTask = {
      id: id,
      label: label,
      status: "pending",
      created_at: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks(tasks);

    console.log("Task added:", label);
    break;
  }

  case "list": {
    const tasks = loadTasks();

    if (tasks.length === 0) {
      console.log("No tasks found.");
      break;
    }

    for (let i = 0; i < tasks.length; i++) {
      const t = tasks[i];
      console.log(t.id + ". " + t.label + " (" + t.status + ")");
    }

    break;
  }

  case "remove": {
    const id = Number(args[1]);

    if (!id) {
      console.log("Please enter a task ID to remove.");
      break;
    }

    const tasks = loadTasks();
    let newTasks = [];
    let found = false;

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
        found = true;
      } else {
        newTasks.push(tasks[i]);
      }
    }

    if (!found) {
      console.log("Task not found.");
      break;
    }

    saveTasks(newTasks);
    console.log("Task removed:", id);
    break;
  }

  case "update": {
    const id = Number(args[1]);
    const newLabel = args.slice(2).join(" ").trim();

    if (!id || !newLabel) {
      console.log("Usage: node app.js update <id> \"new label\"");
      break;
    }

    const tasks = loadTasks();
    let found = false;

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
        tasks[i].label = newLabel;
        tasks[i].updated_at = new Date().toISOString();
        found = true;
      }
    }

    if (!found) {
      console.log("Task not found.");
      break;
    }

    saveTasks(tasks);
    console.log("Task updated:", id);
    break;
  }

  case "done": {
    const id = Number(args[1]);

    if (!id) {
      console.log("Please enter a task ID to mark done.");
      break;
    }

    const tasks = loadTasks();
    let found = false;

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
        tasks[i].status = "done";
        tasks[i].completed_at = new Date().toISOString();
        found = true;
      }
    }

    if (!found) {
      console.log("Task not found.");
      break;
    }

    saveTasks(tasks);
    console.log("Task marked done:", id);
    break;
  }

  default:
    console.log("Commands: add, list, remove, update, done");
    break;
}
