import { useState } from 'react';
import { useTodos } from '../../hooks/useTodos';
import { filterAndSortTodos } from '../../utils/todoFilters';
import { AddTodo } from '../../components/AddForm/AddTodo';
import { ControlPanel } from '../../components/ControlPanel/ControlPanel';
import { TodoList } from '../../components/ToDoList/ToDoList';
import styles from './Home.module.css';

export const Home = () => {
	const [newTodo, setNewTodo] = useState('');
	const [searchTerm, setSearchTerm] = useState('');
	const [sorting, setSorting] = useState(false);

	const { todos, isLoading, addTodo, updateTodo } = useTodos();

	const handleAddTodo = (todoText) => {
		if (!todoText.trim()) return;

		addTodo(todoText)
			.then(() => setNewTodo(''))
			.catch((error) => console.error('Ошибка добавления:', error));
	};

	const handleToggleComplete = (id, completed) => {
		updateTodo(id, { completed: !completed }).catch((error) =>
			console.error('Ошибка обновления:', error),
		);
	};

	const filteredAndSortedTodos = filterAndSortTodos(todos, searchTerm, sorting);

	if (isLoading) {
		return <div className={styles.loading}>Загрузка...</div>;
	}

	return (
		<div className={styles.home}>
			<h1 className={styles.title}>Список дел</h1>

			<AddTodo addTodo={handleAddTodo} newTodo={newTodo} setNewTodo={setNewTodo} />

			<ControlPanel
				searchTerm={searchTerm}
				setSearchTerm={setSearchTerm}
				sorting={sorting}
				setSorting={setSorting}
			/>

			<TodoList
				todos={filteredAndSortedTodos}
				onToggleComplete={handleToggleComplete}
			/>

			{filteredAndSortedTodos.length === 0 && (
				<div className={styles.empty}>
					{searchTerm ? 'Задачи не найдены' : 'Пока нет задач'}
				</div>
			)}
		</div>
	);
};
