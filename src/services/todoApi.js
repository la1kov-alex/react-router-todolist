const API_URL = 'http://localhost:3000/todos';

export const todoApi = {
	getAll: () => {
		return fetch(API_URL).then((response) => {
			if (!response.ok) {
				throw new Error('Ошибка загрузки данных');
			}
			return response.json();
		});
	},

	getById: (id) => {
		return fetch(`${API_URL}/${id}`).then((response) => {
			if (!response.ok) {
				throw new Error('Задача не найдена');
			}
			return response.json();
		});
	},

	create: (todoData) => {
		return fetch(API_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json;charset=utf-8',
			},
			body: JSON.stringify({
				...todoData,
				createdAt: new Date(),
			}),
		}).then((response) => {
			if (!response.ok) {
				throw new Error('Ошибка создания задачи');
			}
			return response.json();
		});
	},

	update: (id, updates) => {
		return fetch(`${API_URL}/${id}`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(updates),
		}).then((response) => {
			if (!response.ok) {
				throw new Error('Ошибка обновления задачи');
			}
			return response.json();
		});
	},

	delete: (id) => {
		return fetch(`${API_URL}/${id}`, {
			method: 'DELETE',
		}).then((response) => {
			if (!response.ok) {
				throw new Error('Ошибка удаления задачи');
			}
			return response;
		});
	},
};
