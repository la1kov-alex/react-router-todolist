import { Link } from 'react-router-dom';
import styles from './TodoItem.module.css';

export const TodoItem = ({ todo, onToggleComplete }) => {
	const truncateText = (text, maxLength = 80) => {
		if (!text) return '';
		if (text.length <= maxLength) return text;
		return text.substring(0, maxLength) + '...';
	};

	return (
		<li className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggleComplete(todo.id, todo.completed)}
				className={styles.checkbox}
			/>

			<Link to={`/task/${todo.id}`} className={styles.todoLink}>
				<span className={styles.todoText}>{truncateText(todo.title)}</span>
			</Link>

			<div className={styles.status}>
				{todo.completed ? '✓ Выполнено' : '⏳ В процессе'}
			</div>
		</li>
	);
};
