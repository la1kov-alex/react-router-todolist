import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Home } from './pages/Home/Home';
import { TaskDetail } from './pages/TaskDetail/TaskDetail';
import { NotFound } from './pages/NotFound/NotFound';
import styles from './App.module.css';

export const App = () => {
	return (
		<Router>
			<div className={styles.app}>
				<Layout>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/task/:id" element={<TaskDetail />} />
						<Route path="/404" element={<NotFound />} />
						<Route path="*" element={<NotFound />} />
					</Routes>
				</Layout>
			</div>
		</Router>
	);
};
