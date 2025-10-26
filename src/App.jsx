import { useState } from 'react';
import styles from './App.module.css';
import { useTodos } from './hooks/useTodos';
import { filterAndSortTodos } from './utils/todoFilters';
import { AddTodo } from './components/AddForm/AddTodo';
import { ControlPanel } from './components/ControlPanel/ControlPanel';
import { ListOfTask } from './components/ListOfTask/ListOfTask';
import { EmptyState } from './components/EmptyState/EmptyState';

export const App = () => {
	const [newTodo, setNewTodo] = useState('');
	const [searchTerm, setSearchTerm] = useState('');
	const [sorting, setSorting] = useState(false);
	const [editingId, setEditingId] = useState(null);
	const [editingText, setEditingText] = useState('');

	const { todos, isLoading, addTodo, deleteTodo, updateTodo, toggleComplete } =
		useTodos();

	const handleAddTodo = (todoText) => {
		if (!todoText.trim()) return;

		addTodo(todoText)
			.then(() => setNewTodo(''))
			.catch((error) => console.error('Ошибка добавления:', error));
	};

	const handleSaveEdit = (id) => {
		if (!editingText.trim()) return;

		updateTodo(id, { title: editingText.trim() })
			.then(() => {
				setEditingId(null);
				setEditingText('');
			})
			.catch((error) => console.error('Ошибка сохранения:', error));
	};

	const handleStartEditing = (todo) => {
		setEditingId(todo.id);
		setEditingText(todo.title);
	};

	const handleCancelEdit = () => {
		setEditingId(null);
		setEditingText('');
	};

	const filteredAndSortedTodos = filterAndSortTodos(todos, searchTerm, sorting);

	if (isLoading) {
		return <div className={styles.loading}>Загрузка...</div>;
	}

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Список дел</h1>

			<AddTodo addTodo={handleAddTodo} newTodo={newTodo} setNewTodo={setNewTodo} />

			<ControlPanel
				searchTerm={searchTerm}
				setSearchTerm={setSearchTerm}
				sorting={sorting}
				setSorting={setSorting}
			/>

			<ListOfTask
				filteredAndSortedTodos={filteredAndSortedTodos}
				toggleComplete={toggleComplete}
				editingId={editingId}
				editingText={editingText}
				setEditingText={setEditingText}
				saveEdit={handleSaveEdit}
				cancelEdit={handleCancelEdit}
				startEditing={handleStartEditing}
				deleteTodo={deleteTodo}
			/>

			<EmptyState
				isEmpty={filteredAndSortedTodos.length === 0}
				hasSearchTerm={!!searchTerm}
			/>
		</div>
	);
};
