import { NavLink, Outlet, useNavigate } from 'react-router';
import PropTypes from 'prop-types';
import { useTrafficLights } from '../context/TrafficLightsContext';
import { useAuth } from '../auth/AuthContext';
import AsyncStatus from '../components/AsyncStatus';

function NavItem({ to, end = false, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `btn btn-sm btn-ghost ${isActive ? 'btn-active' : ''}`
      }
    >
      {children}
    </NavLink>
  );
}

NavItem.propTypes = {
  to: PropTypes.string.isRequired,
  end: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

export default function AppLayout() {
  const { loadStatus, loadError, reloadTrafficLights } = useTrafficLights();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl flex-wrap gap-2 px-4">
          <div className="flex-1">
            <NavLink to="/" className="text-lg font-semibold tracking-tight">
              Traffic Lights SPA
            </NavLink>
          </div>

          <nav className="flex flex-wrap items-center gap-1" aria-label="Основна навігація">
            <NavItem to="/" end>
              Головна
            </NavItem>
            <NavItem to="/traffic-light">Світлофор</NavItem>
            <NavItem to="/stats">Статистика</NavItem>

            {isAuthenticated ? (
              <>
                <NavItem to="/control">Керування</NavItem>
                <NavItem to="/f1-traffic-light">Світлофор F1</NavItem>
                <span className="badge badge-outline mx-1 text-xs">{user.name}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline btn-error"
                >
                  Вийти
                </button>
              </>
            ) : (
              <NavItem to="/login">Увійти</NavItem>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6">
        {(loadStatus === 'loading' || loadStatus === 'error') && (
          <AsyncStatus
            status={loadStatus}
            loadingText="Завантажуємо стан світлофора із сервера…"
            errorTitle="Не вдалося завантажити збережений серверний стан."
            errorMessage={loadError}
            onRetry={reloadTrafficLights}
          />
        )}

        <Outlet />
      </main>
    </div>
  );
}