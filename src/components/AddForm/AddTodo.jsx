import styles from './AddTodo.module.css';

export const AddTodo = ({ addTodo, newTodo, setNewTodo }) => {
	const handleSubmit = (e) => {
		e.preventDefault();
		addTodo(newTodo);
	};

	return (
		<form onSubmit={handleSubmit} className={styles.addForm}>
			<input
				type="text"
				value={newTodo}
				onChange={(e) => setNewTodo(e.target.value)}
				placeholder="Добавьте новое дело"
				className={styles.input}
			/>
			<button type="submit" className={styles.button}>
				Добавить дело
			</button>
		</form>
	);
};
