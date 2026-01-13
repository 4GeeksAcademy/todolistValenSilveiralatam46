
import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";

const TodoList = () => {
    const [todos, setTodos] = useState([]);

    const addTodo = (text) => {
        if (text.trim() === "") return;
        setTodos([...todos, text]);
    };

    const deleteTodo = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };

    return (
        <div className="todo-wrapper">
            <h1 className="todo-title">todos</h1>

            <div className="card todo-card">
                <TodoInput onAdd={addTodo} />

                <ul className="list-group list-group-flush">
                    {todos.length === 0 ? (
                        <li className="list-group-item text-muted text-center">
                            No hay tareas pendientes
                        </li>
                    ) : (
                        todos.map((todo, index) => (
                            <TodoItem
                                key={index}
                                text={todo}
                                onDelete={() => deleteTodo(index)}
                            />
                        ))
                    )}
                </ul>
                <div className="todo-footer">
                    {todos.length} item{todos.length !== 1 && "s"} left
                </div>
            </div>
        </div>
    );
};

export default TodoList;
