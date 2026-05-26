/*function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskValue = taskInput.value.trim();

    // Prevent empty tasks
    if (taskValue === "") {
        alert("Please enter a task");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create task text
    let span = document.createElement("span");
    span.textContent = taskValue;

    // Mark task as completed
    span.onclick = function () {
        li.classList.toggle("completed");
    };

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Delete task
    deleteBtn.onclick = function () {
        li.remove();
    };

    // Add elements inside li
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add li to task list
    document.getElementById("taskList").appendChild(li);

    // Clear input field
    taskInput.value = "";
}

// Add task when Enter key is pressed
document.getElementById("taskInput").addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});
function updateTaskCount() {
    let totalTasks = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").textContent =
        `Tasks: ${totalTasks}`;
}*/
function updateTaskCount() {

    let totalTasks = document.querySelectorAll("#taskList li").length;

    document.getElementById("taskCount").textContent =
        `Tasks: ${totalTasks}`;
}

function addTask() {

    let taskInput = document.getElementById("taskInput");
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
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();

        updateTaskCount(); // update after delete
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

    updateTaskCount(); // update after add
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});