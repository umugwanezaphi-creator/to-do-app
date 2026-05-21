const formEl = document.querySelector("form");
const formInput = document.querySelector("form input");
const todosEl = document.querySelector(".todos");
const add = document.querySelector(".add");

let selectedTodo = null;

// LOAD FROM LOCAL STORAGE
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// DISPLAY TODOS
function displayTodos() {
  todosEl.innerHTML = "";

  for (const todo of todos) {
    const htm = `
        <li class="todo">

            <span class="todo__text">
                ${todo.text}
            </span>

            <div>

                <button class="btn todo__update" type="button">
                    Update
                </button>

                <button class="btn todo__delete" type="button">
                    Delete
                </button>

            </div>

        </li>
        `;

    todosEl.insertAdjacentHTML("beforeend", htm);
  }

  formInput.value = "";
}

// SHOW ON PAGE LOAD
displayTodos();

// ADD / UPDATE TODO
formEl.addEventListener("submit", function (event) {
  event.preventDefault();

  if (formInput.value.trim() === "") {
    alert("Please enter a todo");
    return;
  }

  // UPDATE
  if (selectedTodo) {
    const oldText = selectedTodo
      .querySelector(".todo__text")
      .textContent.trim();

    for (const todo of todos) {
      if (todo.text === oldText) {
        todo.text = formInput.value;
      }
    }

    localStorage.setItem("todos", JSON.stringify(todos));

    add.textContent = "ADD";

    selectedTodo = null;

    displayTodos();

    return;
  }

  // ADD
  todos.push({
    text: formInput.value,
  });

  localStorage.setItem("todos", JSON.stringify(todos));

  displayTodos();
});

// DELETE TODO
todosEl.addEventListener("click", function (event) {
  if (!event.target.classList.contains("todo__delete")) return;

  const todoEl = event.target.closest(".todo");

  if (!todoEl) return;

  const text = todoEl.querySelector(".todo__text").textContent.trim();

  todos = todos.filter(function (todo) {
    return todo.text !== text;
  });

  localStorage.setItem("todos", JSON.stringify(todos));

  displayTodos();
});

// STRIKE TODO
todosEl.addEventListener("click", function (event) {
  if (!event.target.classList.contains("todo__text")) return;

  event.target.classList.toggle("line");
});

// PREPARE UPDATE
todosEl.addEventListener("click", function (event) {
  const todo = event.target.closest(".todo");

  if (!todo || !event.target.classList.contains("todo__update")) return;

  selectedTodo = todo;

  formInput.value = todo.querySelector(".todo__text").textContent.trim();

  add.textContent = "UPDATE";
});
