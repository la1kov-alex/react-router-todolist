import { useEffect, useState } from 'react';
import { todoApi } from '../services/todoApi';

export const useTodos = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		loadTodos();
	}, []);

	const loadTodos = () => {
		setIsLoading(true);
		setError(null);

		todoApi
			.getAll()
			.then((data) => {
				setTodos(data);
			})
			.catch((err) => {
				setError(err.message);
				console.error('Ошибка загрузки:', err);
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	const addTodo = (title) => {
		if (!title || !title.trim()) {
			return Promise.reject('Пустой заголовок задачи');
		}

		return todoApi
			.create({
				title: title.trim(),
				completed: false,
			})
			.then((newTodo) => {
				setTodos((prev) => [...prev, newTodo]);
				return newTodo;
			})
			.catch((err) => {
				setError(err.message);
				throw err;
			});
	};

	const updateTodo = (id, updates) => {
		return todoApi
			.update(id, updates)
			.then((updatedTodo) => {
				setTodos((prev) =>
					prev.map((todo) => (todo.id === id ? updatedTodo : todo)),
				);
				return updatedTodo;
			})
			.catch((err) => {
				setError(err.message);
				throw err;
			});
	};

	return {
		todos,
		isLoading,
		error,
		addTodo,
		updateTodo,
		refetch: loadTodos,
	};
};
