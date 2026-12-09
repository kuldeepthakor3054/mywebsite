
function sayHello() {
    alert("Welcome to Kuldeep's Website!");
}

function changeColor() {
    document.body.style.backgroundColor = "#32105e";
}

function updateClock() {

    let time = new Date();

    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").innerHTML =
        hours + ":" + minutes + ":" + seconds;
}

setInterval(updateClock, 1000);

updateClock();


function welcomeUser() {

    let name = prompt("What is your name?");

    if (name && name.trim() !== "") {
        document.getElementById("message").innerHTML =
            "Welcome to my website, " + name + "!";
    }
}
function toggleMode() {
    document.body.classList.toggle("light-mode");
}
function searchProjects() {
    let input = document.getElementById("searchBox").value.toLowerCase();

    let cards = document.querySelectorAll(".project-card");

    cards.forEach(function(card) {
        let name = card.innerText.toLowerCase();

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function sendMessage(event) {
    event.preventDefault();

    let name = document.getElementById("userName").value;

    document.getElementById("formResult").innerHTML =
        "Thank You " + name + "! Your form is submitted.";

    document.getElementById("contactForm").reset();
}

window.addEventListener("load", function() {
    document.getElementById("loader").style.display = "none";
});

let images = [
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1016/600/300",
    "https://picsum.photos/id/1018/600/300"
];

let currentSlide = 0;

function showSlide() {
    document.getElementById("slideImage").src =
        images[currentSlide];
}

function nextSlide() {
    currentSlide++;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }

    showSlide();
}

function previousSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }

    showSlide();
}

setInterval(function() {
    nextSlide();
}, 3000);

let projectCards = document.querySelectorAll(".project-card");

let cardObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

projectCards.forEach(function(card) {
    cardObserver.observe(card);
});

let typingText = "I'm Kuldeep - Web Developer";
let typingIndex = 0;

function typeWriter() {

    if (typingIndex < typingText.length) {

        document.getElementById("typing-text").innerHTML +=
            typingText.charAt(typingIndex);

        typingIndex++;

        setTimeout(typeWriter, 100);
    }
}

window.addEventListener("load", function() {
    typeWriter();
});

let count = Number(localStorage.getItem("myVisitors")) || 0;

count++;

localStorage.setItem("myVisitors", count);

document.getElementById("visitor-count").innerText = count;

function calculate(operator) {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result;

    if (document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === "") {
        document.getElementById("answer").innerText =
            "Please enter both numbers";
        return;
    }

    if (operator === "+") {
        result = a + b;
    }
    else if (operator === "-") {
        result = a - b;
    }
    else if (operator === "*") {
        result = a * b;
    }
    else if (operator === "/") {
        if (b === 0) {
            document.getElementById("answer").innerText =
                "Cannot divide by zero";
            return;
        }
        result = a / b;
    }

    document.getElementById("answer").innerText =
        "Answer: " + result;
}

function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerText = task;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function(li) {
        tasks.push(li.firstChild.textContent);
    });

    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


function createTask(task) {
    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = task;

    taskText.onclick = function() {
        li.classList.toggle("completed");
    };

    li.appendChild(taskText);

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
        saveTasks();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function(li) {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function createTask(task, completed = false) {
    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = task;

    if (completed) {
        li.classList.add("completed");
    }

    taskText.onclick = function() {
        li.classList.toggle("completed");
        saveTasks();
    };

    li.appendChild(taskText);

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
        saveTasks();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    tasks.forEach(function(task) {
        if (typeof task === "string") {
            createTask(task);
        } else {
            createTask(task.text, task.completed);
        }
    });
}

function createTask(task, completed = false) {
    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = task;

    if (completed) {
        li.classList.add("completed");
    }

    taskText.onclick = function() {
        li.classList.toggle("completed");
        saveTasks();
    };

    li.appendChild(taskText);

    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function() {
        let newTask = prompt("Edit your task:", taskText.innerText);

        if (newTask !== null && newTask.trim() !== "") {
            taskText.innerText = newTask.trim();
            saveTasks();
        }
    };

    li.appendChild(editBtn);

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
        saveTasks();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}
function loginUser(event) {
    event.preventDefault();

    let name = document.getElementById("loginName").value;

    let password = document.getElementById("loginPassword").value;

    if (password.length < 4) {
        alert("Demo Password must be at least 4 characters!");
        return;
    }

    document.getElementById("loginResult").innerText =
        "Welcome " + name + "! Demo Login Successful.";
}


