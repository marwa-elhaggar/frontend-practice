

let addBtn = document.querySelector("#add-btn");
let taskInput = document.querySelector("#task-input");
let taskList = document.querySelector("#task-list");

let itemList = JSON.parse(localStorage.getItem("itemList")) || [];

function saveTasks() {
  localStorage.setItem("itemList", JSON.stringify(itemList));
}

function displayTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < itemList.length; i++) {
    let doneClass = itemList[i].done ? "done" : "";

    taskList.innerHTML += `
      <li class="task ${doneClass}" data-index="${i}">
        <span>${itemList[i].text}</span>
        <button class="delete-btn">✕</button>
        <button class="done-btn">☑️</button>
      </li>
    `;
  }
}

addBtn.addEventListener("click", function () {
  let inputValue = taskInput.value.trim();

  if (inputValue === "") return;

  itemList.push({ text: inputValue, done: false });
  saveTasks();
  displayTasks();
  taskInput.value = "";
});

taskList.addEventListener("click", function (e) {
  let task = e.target.closest(".task");
  if (!task) return;

  let index = Number(task.dataset.index);

  if (e.target.classList.contains("delete-btn")) {
    itemList.splice(index, 1);
  } else if (e.target.classList.contains("done-btn")) {
    itemList[index].done = !itemList[index].done;
  } else {
    return;
  }

  saveTasks();
  displayTasks();
});

displayTasks();