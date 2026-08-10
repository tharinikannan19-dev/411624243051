const API_URL = "http://localhost:5000/tasks";

const taskInput = document.getElementById("task");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

let editId = null;


// Load tasks when page opens
loadTasks();


// Add / Update button
addBtn.addEventListener("click", async function () {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    try {

        if (editId === null) {

            // CREATE
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    task: task
                })
            });

            if (!response.ok) {
                throw new Error("Failed to add task");
            }

        } else {

            // UPDATE
            const response = await fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    task: task
                })
            });

            if (!response.ok) {
                throw new Error("Failed to update task");
            }

            editId = null;
            addBtn.textContent = "Add Task";
        }

        taskInput.value = "";

        // Display updated list
        loadTasks();

    } catch (error) {

        console.error(error);

        alert("Cannot connect to the server. Make sure Node.js is running.");

    }

});


// READ
async function loadTasks() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const tasks = await response.json();

        list.innerHTML = "";

        tasks.forEach(function (item) {

            const taskDiv = document.createElement("div");

            taskDiv.className = "task";

            taskDiv.innerHTML = `
                <span>${item.task}</span>

                <div class="buttons">

                    <button onclick="editTask(${item.id}, '${item.task.replace(/'/g, "\\'")}')">
                        Update
                    </button>

                    <button onclick="deleteTask(${item.id})">
                        Delete
                    </button>

                </div>
            `;

            list.appendChild(taskDiv);

        });

    } catch (error) {

        console.error(error);

        list.innerHTML = `
            <p class="error">
                Cannot connect to server.
            </p>
        `;

    }

}


// UPDATE
window.editTask = function (id, task) {

    taskInput.value = task;

    editId = id;

    addBtn.textContent = "Save";

    taskInput.focus();

};


// DELETE
window.deleteTask = async function (id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        loadTasks();

    } catch (error) {

        console.error(error);

        alert("Failed to delete task");

    }

};