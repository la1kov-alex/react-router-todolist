export const filterAndSortTodos = (todos, searchTerm, sorting) => {
	const filtered = todos.filter((todo) => {
		if (!todo || typeof todo.title !== 'string') return false;

		const title = todo.title.toLowerCase();
		const search = searchTerm.toLowerCase();

		return title.includes(search);
	});

	if (!sorting) return filtered;

	return [...filtered].sort((a, b) => {
		const titleA = a.title || '';
		const titleB = b.title || '';
		return titleA.localeCompare(titleB);
	});
};
