const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener('submit', function(e){
    e.preventDefault();
    addTodo();
});

function addTodo(){
   const todoText = todoInput.value.trim();

   if(todoText.length > 0){
        const todoObject = {
            text: todoText,
            completed: false
        };

        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = "";
   }
}

function updateTodoList(){
    todoListUL.innerHTML = "";

    allTodos.forEach((todo, todoIndex)=>{
        const todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    });
}

function createTodoItem(todo, todoIndex){
    const todoId = "todo-" + todoIndex;

    const todoLI = document.createElement("li");
    todoLI.className = "todo";

    todoLI.innerHTML = `
        <input type="checkbox" id="${todoId}">

        <label class="custom-checkbox" for="${todoId}">✔</label>

        <label for="${todoId}" class="todo-text">
            ${todo.text}
        </label>

        <button class="delete-button">
            <!-- WHITE DELETE ICON -->
            <svg viewBox="0 -960 960 960" width="24" height="24">
                <path fill="#F9F9F9"
                d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360Z"/>
            </svg>
        </button>
    `;

    const deleteButton = todoLI.querySelector(".delete-button");

    deleteButton.addEventListener("click", ()=>{

        // ✅ DONE ICON (WHITE CHECK)
        deleteButton.innerHTML = `
            <svg viewBox="0 -960 960 960" width="24" height="24">
                <path fill="#F9F9F9"
                d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/>
            </svg>
        `;

        setTimeout(()=>{
            deleteTodoItem(todoIndex);
        }, 500);
    });

    const checkbox = todoLI.querySelector("input");
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", ()=>{
        allTodos[todoIndex].completed = checkbox.checked;
        saveTodos();
    });

    return todoLI;
}

function deleteTodoItem(todoIndex){
    allTodos = allTodos.filter((_, i)=> i !== todoIndex);
    saveTodos();
    updateTodoList();
}

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(allTodos));
}

function getTodos(){
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}