import { useTrafficLights } from '../context/TrafficLightsContext';
import Light from '../components/Light';
import F1TrafficLight from '../components/F1TrafficLight';

const AUTO_SIGNAL_LABELS = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
};

export default function F1TrafficLightPage() {
  const {
    activeColor,
    isAutomatic,
    f1Signal,
    isF1Disabled,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleF1Signal,
  } = useTrafficLights();

  const nextF1ActionText =
    f1Signal === 'stop' ? 'Перемкнути F1 на «Старт»' : 'Перемкнути F1 на «Стоп»';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Світлофор Формули-1 (синхронізація)</h1>
        <p className="text-sm text-base-content/70">
          Світлофор F1 автоматично змінює стан кожні 10 секунд або вручну, але примусово
          блокується у стані «Стоп», коли автомобільний світлофор зелений.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Картка автомобільного світлофора */}
        <section className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="card-title">Автомобільний світлофор</h2>
                <span className={`badge ${isAutomatic ? 'badge-primary' : 'badge-ghost'}`}>
                  {isAutomatic ? 'Автоматичний режим' : 'Ручний режим'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 rounded-3xl border-4 border-neutral-800 bg-neutral p-4 shadow-inner">
                <Light
                  color="red"
                  isActive={activeColor === 'red'}
                  disabled={isAutomatic}
                  onClick={selectSignal}
                />
                <Light
                  color="yellow"
                  isActive={activeColor === 'yellow'}
                  disabled={isAutomatic}
                  onClick={selectSignal}
                />
                <Light
                  color="green"
                  isActive={activeColor === 'green'}
                  disabled={isAutomatic}
                  onClick={selectSignal}
                />
              </div>

              <div className="rounded-xl border border-base-200 bg-base-200/50 p-3 text-sm text-left">
                <p>
                  <strong>Поточний стан:</strong>{' '}
                  <span className="badge badge-neutral ml-1">
                    {AUTO_SIGNAL_LABELS[activeColor] || activeColor}
                  </span>
                </p>
                <p className="mt-1 text-base-content/75">
                  {activeColor === 'green'
                    ? 'Рух автомобілів дозволено — виїзд на трек F1 заблоковано.'
                    : 'Автомобілі зупиняються або очікують — керування світлофором F1 дозволено.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-sm btn-primary flex-1"
                onClick={startAutomatic}
                disabled={isAutomatic}
              >
                Авто-цикл авто-світлофора
              </button>
              <button
                type="button"
                className="btn btn-sm btn-error btn-outline flex-1"
                onClick={stopAutomatic}
                disabled={!isAutomatic}
              >
                Зупинити цикл
              </button>
            </div>
          </div>
        </section>

        {/* Картка світлофора Формули-1 */}
        <section className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="card-title">Світлофор F1</h2>
                <span className="badge badge-outline">Автозміна: 10 с</span>
              </div>

              <div className="py-2">
                <F1TrafficLight signal={f1Signal} />
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                className="btn btn-primary w-full"
                onClick={toggleF1Signal}
                disabled={isF1Disabled}
              >
                {nextF1ActionText}
              </button>

              {isF1Disabled ? (
                <div role="alert" className="alert alert-warning text-left text-sm">
                  <span>
                    Не можна змінювати, коли авто-світлофор зелений. Світлофор F1 примусово
                    переведено у стан «Стоп».
                  </span>
                </div>
              ) : (
                <p className="text-center text-xs text-base-content/70">
                  Кнопка активна. Автоматичне перемикання F1 відбувається кожні 10 секунд.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}