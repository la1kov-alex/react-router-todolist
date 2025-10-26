import { TodoItem } from '../TodoItem/TodoItem';
import styles from './ListOfTask.module.css';

export const ListOfTask = ({
	filteredAndSortedTodos,
	toggleComplete,
	editingId,
	editingText,
	setEditingText,
	saveEdit,
	cancelEdit,
	startEditing,
	deleteTodo,
}) => {
	return (
		<ul className={styles.todoList}>
			{filteredAndSortedTodos.map((todo) => (
				<TodoItem
					key={todo.id}
					todo={todo}
					isEditing={editingId === todo.id}
					editingText={editingText}
					onToggleComplete={toggleComplete}
					onStartEditing={startEditing}
					onSaveEdit={saveEdit}
					onCancelEdit={cancelEdit}
					onSetEditingText={setEditingText}
					onDelete={deleteTodo}
				/>
			))}
		</ul>
	);
};
