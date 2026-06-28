const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../todos.json");

// Read Todos
function readTodos() {
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
}

// Save Todos
function saveTodos(todos) {
    fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}

// GET ALL TODOS
exports.getTodos = (req, res) => {
    const todos = readTodos();
    res.json(todos);
};

// GET TODO BY ID
exports.getTodoById = (req, res) => {
    const todos = readTodos();

    const todo = todos.find(
        t => t.id === Number(req.params.id)
    );

    if (!todo) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    res.json(todo);
};

// CREATE TODO
exports.createTodo = (req, res) => {

    const todos = readTodos();

    const newTodo = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description || "",
    completed: false,
    createdAt: new Date().toISOString()
};

    todos.push(newTodo);

    saveTodos(todos);

    res.status(201).json(newTodo);
};

// UPDATE TODO
exports.updateTodo = (req, res) => {

    const todos = readTodos();

    const index = todos.findIndex(
        t => t.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    todos[index] = {
        ...todos[index],
        ...req.body
    };

    saveTodos(todos);

    res.json(todos[index]);
};

// DELETE TODO
exports.deleteTodo = (req, res) => {

    let todos = readTodos();

    const todoExists = todos.some(
        t => t.id === Number(req.params.id)
    );

    if (!todoExists) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    todos = todos.filter(
        t => t.id !== Number(req.params.id)
    );

    saveTodos(todos);

    res.json({
        message: "Todo deleted successfully"
    });
};