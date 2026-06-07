// Get DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const themeToggle = document.getElementById('themeToggle');
const datetimeDisplay = document.getElementById('datetimeDisplay');

// Load todos and theme from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    loadTodos();
    updateDateTime();
    // Update time every second
    setInterval(updateDateTime, 1000);
});

// Add todo on button click
addBtn.addEventListener('click', addTodo);

// Theme toggle
themeToggle.addEventListener('click', toggleTheme);

// Add todo on Enter key press
todoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTodo();
    }
});

function toggleTheme() {
    // Toggle dark-theme class on body
    document.body.classList.toggle('dark-theme');
    
    // Update button icon - radio button style
    const isDarkTheme = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDarkTheme ? '○●' : '●○';
    
    // Save theme preference to localStorage
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
}

function loadTheme() {
    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '○●';
    } else {
        themeToggle.textContent = '●○';
    }
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true
    };
    const dateTimeString = now.toLocaleDateString('en-US', options);
    datetimeDisplay.textContent = dateTimeString;
}

function addTodo() {
    const todoText = todoInput.value.trim();

    // Validate input
    if (todoText === '') {
        alert('Please enter a todo item!');
        return;
    }

    // Create todo object
    const todo = {
        id: Date.now(),
        text: todoText,
        completed: false
    };

    // Add to DOM
    addTodoToDOM(todo);

    // Save to localStorage
    saveTodos();

    // Clear input
    todoInput.value = '';
    todoInput.focus();
}

function addTodoToDOM(todo) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.id = `todo-${todo.id}`;

    const span = document.createElement('span');
    span.className = 'todo-text';
    if (todo.completed) {
        span.classList.add('completed');
    }
    span.textContent = todo.text;
    span.style.cursor = 'pointer';
    span.addEventListener('click', () => toggleTodoComplete(todo.id, span));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

function deleteTodo(id) {
    const todoElement = document.getElementById(`todo-${id}`);
    if (todoElement) {
        todoElement.remove();
        saveTodos();
    }
}

function toggleTodoComplete(id, spanElement) {
    spanElement.classList.toggle('completed');
    saveTodos();
}

function saveTodos() {
    const todos = [];
    document.querySelectorAll('.todo-item').forEach(item => {
        const id = parseInt(item.id.replace('todo-', ''));
        const text = item.querySelector('.todo-text').textContent;
        const completed = item.querySelector('.todo-text').classList.contains('completed');
        todos.push({ id, text, completed });
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        const todos = JSON.parse(savedTodos);
        todos.forEach(todo => addTodoToDOM(todo));
    }
}
