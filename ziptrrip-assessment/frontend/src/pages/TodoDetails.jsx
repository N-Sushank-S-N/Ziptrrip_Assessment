import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../services/api";

function TodoDetails() {

    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");

    const [todo, setTodo] = useState(null);

    useEffect(() => {

        async function fetchTodo() {

            const res = await api.get(`/todos/${id}`);

            setTodo(res.data);
        }

        fetchTodo();

    }, [id]);

    if (!todo)
        return <h2>Loading...</h2>;

    return (
        <div style={{ padding: "30px" }}>

            <h1>Todo Details</h1>

            <h2>{todo.title}</h2>

<p><strong>ID:</strong> {todo.id}</p>

<p>
    <strong>Status:</strong>
    {todo.completed ? " ✅ Completed" : " ❌ Pending"}
</p>

<p>
    <strong>Description:</strong>
    {todo.description || "No Description"}
</p>

<p>
    <strong>Created:</strong>
    {new Date(todo.createdAt).toLocaleString()}
</p>

            <br />

            <Link to="/">
                Back
            </Link>

        </div>
    );
}

export default TodoDetails;