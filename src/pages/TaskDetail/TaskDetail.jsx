import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { todoApi } from '../../services/todoApi';
import styles from './TaskDetail.module.css';

export const TaskDetail = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [task, setTask] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isEditing, setIsEditing] = useState(false);
	const [editText, setEditText] = useState('');

	useEffect(() => {
		loadTask();
	}, [id]);

	const loadTask = () => {
		setIsLoading(true);
		todoApi
			.getById(id)
			.then(setTask)
			.catch((error) => {
				console.error('Ошибка загрузки задачи:', error);
				navigate('/404');
			})
			.finally(() => setIsLoading(false));
	};

	const handleSave = () => {
		if (!editText.trim()) return;

		todoApi
			.update(id, { title: editText.trim() })
			.then((updatedTask) => {
				setTask(updatedTask);
				setIsEditing(false);
			})
			.catch((error) => console.error('Ошибка сохранения:', error));
	};

	const handleDelete = () => {
		if (window.confirm('Вы уверены, что хотите удалить эту задачу?')) {
			todoApi
				.delete(id)
				.then(() => {
					navigate('/');
				})
				.catch((error) => console.error('Ошибка удаления:', error));
		}
	};

	const toggleComplete = () => {
		todoApi
			.update(id, { completed: !task.completed })
			.then((updatedTask) => {
				setTask(updatedTask);
			})
			.catch((error) => console.error('Ошибка обновления:', error));
	};

	const startEditing = () => {
		setEditText(task.title);
		setIsEditing(true);
	};

	const cancelEditing = () => {
		setIsEditing(false);
		setEditText('');
	};

	if (isLoading) {
		return <div className={styles.loading}>Загрузка задачи...</div>;
	}

	if (!task) {
		return <div className={styles.error}>Задача не найдена</div>;
	}

	return (
		<div className={styles.taskDetail}>
			<button onClick={() => navigate(-1)} className={styles.backButton}>
				← Назад
			</button>

			<div className={styles.taskCard}>
				<div className={styles.header}>
					<h1 className={styles.title}>Задача #{id}</h1>
					<div
						className={`${styles.status} ${
							task.completed ? styles.completed : ''
						}`}
					>
						{task.completed ? '✓ Выполнена' : '⏳ В процессе'}
					</div>
				</div>

				<div className={styles.content}>
					<div className={styles.field}>
						<label className={styles.label}>Описание:</label>
						{isEditing ? (
							<textarea
								value={editText}
								onChange={(e) => setEditText(e.target.value)}
								className={styles.editTextarea}
								rows="4"
								autoFocus
							/>
						) : (
							<div className={styles.descriptionContainer}>
								<p className={styles.description}>{task.title}</p>
							</div>
						)}
					</div>

					<div className={styles.field}>
						<label className={styles.label}>Статус:</label>
						<div className={styles.checkboxContainer}>
							<input
								type="checkbox"
								checked={task.completed}
								onChange={toggleComplete}
								className={styles.checkbox}
								id="complete-checkbox"
							/>
							<label
								htmlFor="complete-checkbox"
								className={styles.checkboxLabel}
							>
								{task.completed
									? 'Задача выполнена'
									: 'Отметить как выполненную'}
							</label>
						</div>
					</div>

					{task.createdAt && (
						<div className={styles.field}>
							<label className={styles.label}>Создана:</label>
							<p className={styles.date}>
								{new Date(task.createdAt).toLocaleString('ru-RU')}
							</p>
						</div>
					)}
				</div>

				<div className={styles.actions}>
					{isEditing ? (
						<>
							<button
								onClick={handleSave}
								className={styles.saveButton}
								disabled={!editText.trim()}
							>
								Сохранить
							</button>
							<button
								onClick={cancelEditing}
								className={styles.cancelButton}
							>
								Отменить
							</button>
						</>
					) : (
						<>
							<button onClick={startEditing} className={styles.editButton}>
								Редактировать
							</button>
							<button
								onClick={handleDelete}
								className={styles.deleteButton}
							>
								Удалить
							</button>
						</>
					)}
				</div>
			</div>
		</div>
	);
};
