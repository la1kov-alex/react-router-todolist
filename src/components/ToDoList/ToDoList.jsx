import { TodoItem } from '../TodoItem/TodoItem';
import styles from './TodoList.module.css';

export const TodoList = ({ todos, onToggleComplete }) => {
	return (
		<ul className={styles.todoList}>
			{todos.map((todo) => (
				<TodoItem key={todo.id} todo={todo} onToggleComplete={onToggleComplete} />
			))}
		</ul>
	);
};
