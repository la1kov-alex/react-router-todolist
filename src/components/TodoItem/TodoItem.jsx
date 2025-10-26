import styles from './TodoItem.module.css';

export const TodoItem = ({
	todo,
	isEditing,
	editingText,
	onToggleComplete,
	onStartEditing,
	onSaveEdit,
	onCancelEdit,
	onSetEditingText,
	onDelete,
}) => {
	return (
		<li className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggleComplete(todo.id, todo.completed)}
				className={styles.checkbox}
			/>

			{isEditing ? (
				<input
					type="text"
					value={editingText}
					onChange={(e) => onSetEditingText(e.target.value)}
					onKeyDown={(e) => {
						if (e.key === 'Enter') onSaveEdit(todo.id);
						if (e.key === 'Escape') onCancelEdit();
					}}
					className={styles.editInput}
					autoFocus
				/>
			) : (
				<span className={styles.todoText}>{todo.title}</span>
			)}

			<div className={styles.actions}>
				{isEditing ? (
					<>
						<button
							onClick={() => onSaveEdit(todo.id)}
							className={styles.saveButton}
						>
							Сохранить
						</button>
						<button onClick={onCancelEdit} className={styles.cancelButton}>
							Отменить
						</button>
					</>
				) : (
					<>
						<button
							onClick={() => onStartEditing(todo)}
							className={styles.editButton}
						>
							Изменить
						</button>
						<button
							onClick={() => onDelete(todo.id)}
							className={styles.deleteButton}
						>
							Удалить
						</button>
					</>
				)}
			</div>
		</li>
	);
};
