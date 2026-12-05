import { Link } from 'react-router';
import { useTrafficLights } from '../context/TrafficLightsContext';

const SIGNAL_LABELS = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
};

export default function HomePage() {
  const { savedSignal, loadStatus } = useTrafficLights();

  return (
    <section className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center sm:p-8">
        <span className="badge badge-primary badge-outline">Контрольна точка CP6</span>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Система інтерфейсу та якість взаємодії
        </h1>
        <p className="max-w-2xl text-base-content/80">
          Застосунок поєднує SPA-маршрутизацію, спільний стан у React Context,
          асинхронне збереження у Google Apps Script та послідовну адаптивну систему
          інтерфейсу на базі Tailwind CSS і DaisyUI.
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
          <Link to="/traffic-light" className="btn btn-primary">
            Перейти до світлофора
          </Link>
          <Link to="/stats" className="btn btn-outline">
            Переглянути статистику
          </Link>
        </div>
      </div>
    </section>
  );
}