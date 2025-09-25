const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");

// Load tasks dari localStorage saat awal buka
window.onload = loadTasks;

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = createTaskElement(taskText);
  taskList.appendChild(li);

  saveTask(taskText);
  taskInput.value = "";
}

// Buat element <li>
function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;

  // Toggle selesai
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateStorage();
  });

  // Tombol hapus
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => {
    li.style.opacity = "0";
    setTimeout(() => {
      li.remove();
      updateStorage();
    }, 300);
  };

  li.appendChild(deleteBtn);
  return li;
}

// Simpan ke localStorage
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update localStorage setelah edit/hapus
function updateStorage() {
  const tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.childNodes[0].nodeValue,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load data dari localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    const li = createTaskElement(task.text);
    if (task.completed) li.classList.add("completed");
    taskList.appendChild(li);
  });
}

// Hapus semua
clearBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
  localStorage.removeItem("tasks");
});

// Shortcut keyboard
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

document.addEventListener("keydown", e => {
  if (e.ctrlKey && e.key === "Backspace") {
    taskList.innerHTML = "";
    localStorage.removeItem("tasks");
  }
});