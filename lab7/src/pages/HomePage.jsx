import { Link } from 'react-router';
import { useTrafficLights } from '../context/TrafficLightsContext';
import { useAuth } from '../auth/AuthContext';

const SIGNAL_LABELS = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
};

export default function HomePage() {
  const { savedSignal, loadStatus } = useTrafficLights();
  const { isAuthenticated, user } = useAuth();

  return (
    <section className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center sm:p-8">
        <span className="badge badge-primary badge-outline">Контрольна точка CP7</span>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Автентифікація та контроль доступу
        </h1>
        <p className="max-w-2xl text-base-content/80">
          Публічні маршрути дозволяють переглядати поточний стан світлофора і статистику,
          а захищений маршрут <code className="font-mono font-semibold">/control</code> надає
          доступ до керування та збереження стану на сервері після входу.
        </p>

        {loadStatus === 'success' && savedSignal && (
          <div className="rounded-xl border border-base-200 bg-base-200/50 px-4 py-2 text-sm">
            Поточний запис <code className="font-mono font-semibold">main</code> на сервері:{' '}
            <span className="badge badge-neutral ml-1">
              {SIGNAL_LABELS[savedSignal] || savedSignal}
            </span>
          </div>
        )}

        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link to="/traffic-light" className="btn btn-outline">
            Переглянути світлофор
          </Link>
          <Link to="/stats" className="btn btn-outline">
            Статистика
          </Link>
          {isAuthenticated ? (
            <Link to="/control" className="btn btn-primary">
              Керування ({user.name})
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Увійти
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}