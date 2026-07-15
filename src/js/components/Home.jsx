import React, { useState, useEffect } from "react";
import TodoList from "./TodoList";

const Home = () => {
	const [todos, setTodos] = useState([]);
	const USER_NAME = "jesusech9";
	const API_URL = `https://playground.4geeks.com/todo`;


	const fetchTodos = () => {
		fetch(`${API_URL}/users/${USER_NAME}`)
			.then((resp) => {
				if (resp.status === 404) {

					createUser();
					return null;
				}
				if (!resp.ok) {
					throw new Error("No se pudo obtener la lista de tareas");
				}
				return resp.json();
			})
			.then((data) => {
				if (data && data.todos) {
					setTodos(data.todos);
				}
			})
			.catch((error) => console.error("Error cargando tareas:", error));
	};


	const createUser = () => {
		fetch(`${API_URL}/users/${USER_NAME}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" }
		})
			.then((resp) => {
				if (resp.ok) {
					console.log("Usuario creado con éxito");
					setTodos([]);
				}
			})
			.catch((error) => console.error("Error creando usuario:", error));
	};

	useEffect(() => {
		fetchTodos();
	}, []);


	const addTodo = (text) => {
		if (text.trim() === "") return;

		const newTask = {
			label: text,
			is_done: false
		};

		fetch(`${API_URL}/todos/${USER_NAME}`, {
			method: "POST",
			body: JSON.stringify(newTask),
			headers: {
				"Content-Type": "application/json"
			}
		})
			.then((resp) => {
				if (!resp.ok) throw new Error("Error al agregar tarea");
				return resp.json();
			})
			.then(() => {
				fetchTodos();
			})
			.catch((error) => console.error("Error agregando tarea:", error));
	};


	const deleteTodo = (todoId) => {
		fetch(`${API_URL}/todos/${todoId}`, {
			method: "DELETE"
		})
			.then((resp) => {
				if (!resp.ok) throw new Error("Error al eliminar la tarea");
				fetchTodos();
			})
			.catch((error) => console.error("Error eliminando tarea:", error));
	};


	const clearAllTodos = () => {
		fetch(`${API_URL}/users/${USER_NAME}`, {
			method: "DELETE"
		})
			.then((resp) => {
				if (!resp.ok) throw new Error("Error al limpiar las tareas");

				createUser();
			})
			.catch((error) => console.error("Error limpiando tareas:", error));
	};

	return (
		<div className="container-fluid d-flex flex-column align-items-center min-vh-100 bg-light py-5">
			<h1 className="display-1 text-danger text-opacity-25 fw-light mb-4">todos</h1>

			<TodoList
				todos={todos}
				onAddTodo={addTodo}
				onDeleteTodo={deleteTodo}
			/>


			<button
				className="btn mt-4 px-4 shadow-sm" id="ClearButton"
				onClick={clearAllTodos}
			>
				Clear
			</button>
		</div>
	);
};

export default Home;