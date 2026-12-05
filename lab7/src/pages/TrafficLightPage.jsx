import { Link } from 'react-router';
import { useTrafficLights } from '../context/TrafficLightsContext';
import { useAuth } from '../auth/AuthContext';
import Light from '../components/Light';

const SIGNAL_LABELS = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
};

export default function TrafficLightPage() {
  const { activeColor, savedSignal, orientation, isAutomatic } = useTrafficLights();
  const { isAuthenticated } = useAuth();

  const orientationText = orientation === 'vertical' ? 'Вертикальна' : 'Горизонтальна';
  const modeText = isAutomatic ? 'Автоматичний' : 'Ручний';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Стан світлофора (перегляд)</h1>
        <p className="text-sm text-base-content/70">
          Публічний моніторинг активного сигналу, режиму роботи та серверного стану.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body items-center justify-center gap-4">
            <div className="flex w-full items-center justify-between">
              <h2 className="card-title">Поточний сигнал</h2>
              <span className="badge badge-outline">{orientationText}</span>
            </div>

            <div
              className={`flex items-center justify-center gap-4 rounded-3xl border-4 border-neutral-800 bg-neutral p-5 shadow-inner ${
                orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
              }`}
            >
              <Light
                color="red"
                isActive={activeColor === 'red'}
                disabled={true}
                onClick={() => {}}
              />
              <Light
                color="yellow"
                isActive={activeColor === 'yellow'}
                disabled={true}
                onClick={() => {}}
              />
              <Light
                color="green"
                isActive={activeColor === 'green'}
                disabled={true}
                onClick={() => {}}
              />
            </div>
          </div>
        </section>

        <section className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body justify-between gap-4 text-left">
            <div className="space-y-4">
              <h2 className="card-title">Інформація про стан</h2>

              <div className="divide-y divide-base-200 rounded-xl border border-base-200 bg-base-200/40 px-4 py-2 text-sm">
                <div className="flex items-center justify-between py-2">
                  <span className="text-base-content/70">Сигнал у пам&apos;яті:</span>
                  <span className="badge badge-neutral font-medium">
                    {SIGNAL_LABELS[activeColor] || activeColor}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-base-content/70">Збережено на сервері:</span>
                  <span className="badge badge-outline font-medium">
                    {savedSignal ? SIGNAL_LABELS[savedSignal] || savedSignal : 'не завантажено'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-base-content/70">Режим роботи:</span>
                  <span className={`badge ${isAutomatic ? 'badge-primary' : 'badge-ghost'}`}>
                    {modeText}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-base-300 bg-base-200/50 p-4 space-y-3">
              {isAuthenticated ? (
                <>
                  <p className="text-sm text-base-content/80">
                    Ви автентифіковані. Керування сигналами та збереження доступні на сторінці керування.
                  </p>
                  <Link to="/control" className="btn btn-primary btn-sm">
                    Перейти до керування
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-sm text-base-content/80">
                    Увійдіть, щоб керувати світлофором та змінювати збережений серверний стан.
                  </p>
                  <Link to="/login" state={{ from: { pathname: '/control' } }} className="btn btn-primary btn-sm">
                    Увійти для керування
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}