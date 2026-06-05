const storageKey = "todoTasks";
let tasks = [];

const contactForm = document.getElementById("contactForm");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Form Submitted Successfully");
    contactForm.reset();
});


taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    addTask();
});

window.addEventListener("DOMContentLoaded", function() {
    loadTasks();
    renderTasks();
});

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Enter a task");
        taskInput.focus();
        return;
    }

    tasks.push({ id: Date.now(), text, done: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}

function toggleCompletion(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function clearCompletedTasks() {
    tasks = tasks.filter(task => !task.done);
    saveTasks();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item" + (task.done ? " completed" : "");

        const taskContent = document.createElement("label");
        taskContent.className = "task-content";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("change", () => toggleCompletion(task.id));

        const textSpan = document.createElement("span");
        textSpan.textContent = task.text;

        taskContent.appendChild(checkbox);
        taskContent.appendChild(textSpan);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Remove";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(taskContent);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    updateSummary();
}

function saveTasks() {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function loadTasks() {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
        try {
            tasks = JSON.parse(stored);
        } catch (error) {
            tasks = [];
        }
    }
}

function updateSummary() {
    const total = tasks.length;
    const done = tasks.filter(task => task.done).length;

    taskCount.textContent = `${total} task${total === 1 ? "" : "s"}`;
    completedCount.textContent = `${done} completed`;
}
