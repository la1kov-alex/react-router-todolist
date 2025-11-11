import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export const NotFound = () => {
	return (
		<div className={styles.notFound}>
			<div className={styles.content}>
				<h1 className={styles.title}>404</h1>
				<h2 className={styles.subtitle}>Страница не найдена</h2>
				<p className={styles.message}>
					Извините, запрашиваемая страница не существует.
				</p>
				<Link to="/" className={styles.homeLink}>
					Вернуться на главную
				</Link>
			</div>
		</div>
	);
};
