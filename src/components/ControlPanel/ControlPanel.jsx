import styles from './ControlPanel.module.css';

export const ControlPanel = ({ searchTerm, setSearchTerm, sorting, setSorting }) => {
	return (
		<div className={styles.controls}>
			<input
				type="text"
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				placeholder="Поиск дела"
				className={styles.searchInput}
			/>
			<button
				onClick={() => setSorting(!sorting)}
				className={`${styles.sortButton} ${sorting ? styles.active : ''}`}
			>
				Сортировка А-Я {sorting ? '✓' : ''}
			</button>
		</div>
	);
};
