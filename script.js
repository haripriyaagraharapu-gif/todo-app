
function updateTaskCount() {

    let totalTasks = document.querySelectorAll("#taskList li").length;

    document.getElementById("taskCount").textContent =
        `Tasks: ${totalTasks}`;
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        document.getElementById("taskList").innerHTML
    );
}

function loadTasks() {

    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";

    attachEvents();

    updateTaskCount();
}

function attachEvents() {

    let allTasks = document.querySelectorAll("#taskList li");

    allTasks.forEach(li => {

        let span = li.querySelector("span");
        let buttons = li.querySelectorAll("button");

        // Complete task
        span.onclick = function () {
            li.classList.toggle("completed");
            saveTasks();
        };

        // Edit button
        buttons[0].onclick = function () {

            let updatedTask = prompt(
                "Edit task:",
                span.textContent
            );

            if (updatedTask !== null &&
                updatedTask.trim() !== "") {

                span.textContent = updatedTask;

                saveTasks();
            }
        };

        // Delete button
        buttons[1].onclick = function () {

            li.remove();

            updateTaskCount();

            saveTasks();
        };
    });
}

function addTask() {

    let taskInput =
        document.getElementById("taskInput");

    let taskValue = taskInput.value.trim();

    if (taskValue === "") {

        alert("Please enter a task");

        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");

    span.textContent = taskValue;

    // Complete task
    span.onclick = function () {

        li.classList.toggle("completed");

        saveTasks();
    };

    // Edit button
    let editBtn = document.createElement("button");

    editBtn.textContent = "Edit";

    editBtn.onclick = function () {

        let updatedTask = prompt(
            "Edit task:",
            span.textContent
        );

        if (updatedTask !== null &&
            updatedTask.trim() !== "") {

            span.textContent = updatedTask;

            saveTasks();
        }
    };

    // Delete button
    let deleteBtn =
        document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {

        li.remove();

        updateTaskCount();

        saveTasks();
    };

    li.appendChild(span);

    li.appendChild(editBtn);

    li.appendChild(deleteBtn);

    document.getElementById("taskList")
        .appendChild(li);

    taskInput.value = "";

    updateTaskCount();

    saveTasks();
}

// Enter key support
document.getElementById("taskInput")
    .addEventListener("keypress",
        function (event) {

            if (event.key === "Enter") {

                addTask();
            }
        });

// Dark / Light Mode
document.getElementById("themeToggle")
    .onclick = function () {

        document.body
            .classList.toggle("light-mode");
    };

// Filter Tasks
function filterTasks(type) {

    let tasks =
        document.querySelectorAll("#taskList li");

    tasks.forEach(task => {

        if (type === "all") {

            task.style.display = "flex";
        }

        else if (type === "completed") {

            task.style.display =
                task.classList.contains("completed")
                    ? "flex"
                    : "none";
        }

        else if (type === "pending") {

            task.style.display =
                !task.classList.contains("completed")
                    ? "flex"
                    : "none";
        }
    });
}

// Load saved tasks
loadTasks();
