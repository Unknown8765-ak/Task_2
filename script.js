
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();
    const level = priority.value;
    const date = dueDate.value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }
const today = new Date().toISOString().split("T")[0];

if (date && date < today) {
    alert("Past date is not allowed.");
    return;
}
    const li = document.createElement("li");
    li.classList.add("task-item");

    li.innerHTML = `
        <div>
            <h3>${task}</h3>
            <p><strong>Priority:</strong> ${level || "Not Selected"}</p>
            <p><strong>Due Date:</strong> ${date || "Not Selected"}</p>
        </div>

        <div class="buttons">
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
    priority.value = "";
    dueDate.value = "";

});

taskList.addEventListener("click", function (e) {

    if (e.target.classList.contains("complete-btn")) {

        const task = e.target.parentElement.parentElement;

        task.style.textDecoration = "line-through";
        task.style.opacity = "0.6";

    }

    if (e.target.classList.contains("delete-btn")) {

        e.target.parentElement.parentElement.remove();

    }

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email.");
        return;
    }

    if (message === "") {
        alert("Please enter your message.");
        return;
    }

    alert("Form Submitted Successfully!");

    contactForm.reset();

});