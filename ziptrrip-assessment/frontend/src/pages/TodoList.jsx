import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);

    const loadTodos = async () => {
        const res = await api.get("/todos");
        setTodos(res.data);
    };

    useEffect(() => {
        loadTodos();
    }, []);

    const addTodo = async () => {
        if (title.trim() === "") return;

        await api.post("/todos", {
            title: title
        });

        setTitle("");
        loadTodos();
    };

    const deleteTodo = async (id) => {
        await api.delete(`/todos/${id}`);
        loadTodos();
    };

    const toggleTodo = async (todo) => {
        await api.put(`/todos/${todo.id}`, {
            completed: !todo.completed
        });

        loadTodos();
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>Todo List</h1>

            <input
                type="text"
                placeholder="Enter Todo"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button onClick={addTodo}>
                Add
            </button>

            <hr />

            {todos.map(todo => (

                <div
                    key={todo.id}
                    style={{
                        marginBottom: "15px",
                        border: "1px solid gray",
                        padding: "10px"
                    }}
                >
                    <h3>{todo.title}</h3>

                    <p>
                        Status :
                        {todo.completed ? " ✅ Completed" : " ❌ Pending"}
                    </p>

                    <button onClick={() => toggleTodo(todo)}>
                        Toggle
                    </button>

                    <button
                        onClick={() => deleteTodo(todo.id)}
                        style={{ marginLeft: "10px" }}
                    >
                        Delete
                    </button>

                    <Link
                        style={{ marginLeft: "10px" }}
                        to={`/todo?id=${todo.id}`}
                    >
                        Details
                    </Link>

                </div>

            ))}

        </div>
    );
}

export default TodoList;