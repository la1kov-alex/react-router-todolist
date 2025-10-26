import styles from './EmptyState.module.css';

export const EmptyState = ({ isEmpty, hasSearchTerm }) => {
	if (!isEmpty) return null;

	return (
		<div className={styles.empty}>
			{hasSearchTerm ? 'Задачи не найдены' : 'Пока нет задач'}
		</div>
	);
};
