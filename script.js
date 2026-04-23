let draggedTask = null;

function addTask(columnId) {
  const taskText = prompt("Enter task:");
  if (!taskText) return;

  const task = document.createElement("div");
  task.className = "task";
  task.innerText = taskText;
  task.draggable = true;

  task.addEventListener("dragstart", dragStart);

  document.querySelector(`#${columnId} .task-list`).appendChild(task);
}

function dragStart(e) {
  draggedTask = this;
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  if (draggedTask) {
    e.target.closest(".task-list").appendChild(draggedTask);
    draggedTask = null;
  }
}
