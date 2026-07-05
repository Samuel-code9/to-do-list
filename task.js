const tasks = document.querySelector("#task");
const btn = document.querySelector("#btn");
const taskList = document.querySelector("#taskList");
let task = [];

function displayTasks() {

    taskList.innerHTML = "";

    task.forEach((item, index) => {

        taskList.innerHTML += `

            <div>

                ${item}

                <button onclick="deleteTask(${index})">Delete</button>

            </div>

        `;

    });

}

btn.addEventListener("click", (e) => {

    e.preventDefault();

    const value = tasks.value.trim();

    if (value === "") return;

    task.push(value);

    tasks.value = "";

    taskList.innerHTML = "Loading task..."

    setTimeout(() =>{
      displayTasks();
    }, 2000);

});

function deleteTask(index) {

    task.splice(index, 1);

    displayTasks();

}



