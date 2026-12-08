import { NavLink, Outlet } from 'react-router';
import { useTrafficLights } from '../context/TrafficLightsContext';
import './AppLayout.css';

export default function AppLayout() {
  const { loadStatus, loadError, reloadTrafficLights } = useTrafficLights();

  return (
    <div className="app-layout">
      <nav className="navbar">
        <NavLink to="/" end className="nav-link">
          Головна
        </NavLink>
        <NavLink to="/traffic-light" className="nav-link">
          Світлофор
        </NavLink>
        <NavLink to="/stats" className="nav-link">
          Статистика
        </NavLink>
      </nav>

      {loadStatus === 'loading' && (
        <div className="status-banner loading">
          <span>Завантаження даних світлофора…</span>
        </div>
      )}

      {loadStatus === 'error' && (
        <div className="status-banner error">
          <span>
            Не вдалося завантажити збережений серверний стан. ({loadError})
          </span>
          <button className="retry-btn" onClick={reloadTrafficLights}>
            Повторити
          </button>
        </div>
      )}

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}