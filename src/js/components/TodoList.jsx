import React, { useState } from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, onAddTodo, onDeleteTodo }) => {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onAddTodo(inputValue);
      setInputValue(""); 
    }
  };

  return (
    <div className="todo-container position-relative bg-white shadow-sm border">
      
      <input
        type="text"
        className="form-control border-0 border-bottom rounded-0 py-3 px-4 fs-4 fw-light text-muted"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      
      <ul className="list-group list-group-flush">
        {todos.length === 0 ? (
          <li className="list-group-item py-3 px-4 text-muted fs-5 fw-light">
            No hay tareas, añadir tareas
          </li>
        ) : (
          todos.map((todo, index) => (
            <TodoItem
              key={index}
              text={todo}
              onDelete={() => onDeleteTodo(index)}
            />
          ))
        )}
      </ul>

      
      <div className="card-footer bg-white border-top py-2 px-3 text-muted fs-7 fw-light d-flex justify-content-between position-relative z-1">
        <span>
          {todos.length} {todos.length === 1 ? "item" : "items"} left
        </span>
      </div>

      
      <div className="paper-stack-1 border position-absolute bg-white"></div>
      <div className="paper-stack-2 border position-absolute bg-white"></div>
    </div>
  );
};

export default TodoList;