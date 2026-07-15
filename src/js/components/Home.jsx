import React, { useState } from "react";
import TodoList from "./TodoList";

const Home = () => {
	const [todos, setTodos] = useState([]);

	const addTodo = (text) => {
		if (text.trim() === "") return;
		setTodos([...todos, text]);
	};

	const deleteTodo = (indexToDelete) => {
		setTodos(todos.filter((_, index) => index !== indexToDelete));
	};

	return (
		<div className="container-fluid d-flex flex-column align-items-center min-vh-100 bg-light py-5">
			<h1 className="display-1 text-danger text-opacity-25 fw-light mb-4">todos</h1>
			<TodoList todos={todos} onAddTodo={addTodo} onDeleteTodo={deleteTodo} />
		</div>
	);
};

export default Home;