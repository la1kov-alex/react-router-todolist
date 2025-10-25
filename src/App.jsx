import { useEffect, useState } from 'react';
import styles from './App.module.css';

export const App = () => {
	const [todos, setTodos] = useState([]);

	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/todos')
			.then((loadedData) => loadedData.json())
			.then((loadedTodo) => {
				setTodos(loadedTodo);
			});
	}, []);

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>ToDo List</h1>
			<ul className={styles.todoList}>
				{todos.map((todo) => (
					<li
						key={todo.id}
						className={`${styles.todoItem} ${
							todo.completed ? styles.completed : ''
						}`}
					>
						<span className={styles.todoText}>{todo.title}</span>
					</li>
				))}
			</ul>
		</div>
	);
};
