const form = document.getElementById("form");
const input = document.getElementById("input");
const todosUL = document.getElementById("todos");
const themeToggle = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");
const todos = JSON.parse(localStorage.getItem("todos"));

if (todos) {
  todos.forEach((todo) => addTodo(todo));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo();
});

function addTodo(todo) {
  let todoText = input.value;

  if (todo) {
    todoText = todo.text;
  }

  if (todoText) {
    const todoEl = document.createElement("li");

    // Create text container
    const textSpan = document.createElement("span");
    textSpan.classList.add("todo-text");
    if (todo && todo.completed) {
      textSpan.classList.add("completed");
    }
    textSpan.innerText = todoText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.classList.add("delete-btn");

    // Toggle complete on text click
    textSpan.addEventListener("click", () => {
      textSpan.classList.toggle("completed");
      updateLS();
    });

    // Delete on button click
    deleteBtn.addEventListener("click", () => {
      todoEl.remove();
      updateLS();
    });

    // Maintain your original right-click delete feature
    todoEl.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      todoEl.remove();
      updateLS();
    });

    todoEl.appendChild(textSpan);
    todoEl.appendChild(deleteBtn);
    todosUL.appendChild(todoEl);

    input.value = "";
    updateLS();
  }
}

function updateLS() {
  const items = document.querySelectorAll("li");
  const todos = [];

  items.forEach((item) => {
    const text = item.querySelector(".todo-text");
    todos.push({
      text: text.innerText,
      completed: text.classList.contains("completed"),
    });
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}

function updateDateTime() {
  const dateTimeEl = document.getElementById("datetime");
  const now = new Date();

  // Format options for a clean look
  const dateOptions = { weekday: "short", month: "short", day: "numeric" };
  const timeOptions = { hour: "2-digit", minute: "2-digit", second: "2-digit" };

  const dateString = now.toLocaleDateString(undefined, dateOptions);
  const timeString = now.toLocaleTimeString(undefined, timeOptions);

  dateTimeEl.innerHTML = `${dateString} | ${timeString}`;
}

//Time and date update
setInterval(updateDateTime, 1000);
updateDateTime();

if (currentTheme) {
  document.documentElement.setAttribute("data-theme", currentTheme);
  if (currentTheme === "dark") {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
}

themeToggle.addEventListener("click", () => {
  let theme = document.documentElement.getAttribute("data-theme");

  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
});
