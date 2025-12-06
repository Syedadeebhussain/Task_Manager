    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    let editIndex = -1;

    const form = document.getElementById("taskForm");
    const list = document.getElementById("taskList");
    const search = document.getElementById("search");
    let status = document.getElementById("status");

    function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    }
    function showTasks(filter = "") {
    list.innerHTML = "";

    tasks
        .filter(t => t.title.toLowerCase().includes(filter.toLowerCase()))
        .forEach((t, i) => {
        list.innerHTML += `
            <tr>
            <td>${t.title}</td>
            <td>${t.description}</td>
            <td>${t.priority}</td>
            <td>${t.dueDate || "-"}</td>
            <td>${t.status}</td>
            <td>
             <button class="edit-btn" onclick="editTask(${i})">Edit</button>
            <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
            <button class="status-btn" onclick="changeStatus(${i})">Toggle</button>
            </td>
            </tr>`;
        });
    }

    form.addEventListener("submit", e => {
    e.preventDefault();

    let newTask = {
        title: title.value,
        description: description.value,
        priority: priority.value,
        dueDate: dueDate.value,
        status: status.value
    };

    if (editIndex === -1) tasks.push(newTask);
    else tasks[editIndex] = newTask;

    editIndex = -1;
    save();
    showTasks();
    form.reset();
    });

    function editTask(i) {
    const t = tasks[i];
    title.value = t.title;
    description.value = t.description;
    priority.value = t.priority;
    dueDate.value = t.dueDate;
    status.value = t.status;
    editIndex = i;
    }

    function deleteTask(i) {
    tasks.splice(i, 1);
    save();
    showTasks();
    }

    function changeStatus(i) {
    tasks[i].status = tasks[i].status === "Pending" ? "Completed" : "Pending";
    save();
    showTasks();
    }

    search.addEventListener("input", () => showTasks(search.value));
    showTasks();
