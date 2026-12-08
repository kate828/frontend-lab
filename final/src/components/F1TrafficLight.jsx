import PropTypes from 'prop-types';

const F1_LAMPS = [1, 2, 3, 4, 5];

export default function F1TrafficLight({ signal }) {
  const isStop = signal === 'stop';

  return (
    <div
      role="status"
      aria-label={`Світлофор Формули-1: ${isStop ? 'Стоп' : 'Старт'}`}
      className="flex flex-col items-center gap-4"
    >
      {/* Стартовий портал F1 */}
      <div className="rounded-2xl border-4 border-neutral-800 bg-neutral p-4 shadow-inner">
        <div className="grid grid-cols-5 gap-3">
          {F1_LAMPS.map((lamp) => (
            <div
              key={lamp}
              className="flex flex-col gap-3 rounded-xl border border-neutral-700 bg-neutral-900 p-2"
            >
              {/* Верхня лампа — СТОП (червона) */}
              <span
                aria-hidden="true"
                className={`size-8 rounded-full border transition-all duration-300 sm:size-10 ${
                  isStop
                    ? 'border-red-200 bg-red-500 shadow-lg shadow-red-500/60 scale-105'
                    : 'border-neutral-700 bg-red-950/40 opacity-35'
                }`}
              />
              {/* Нижня лампа — СТАРТ (зелена) */}
              <span
                aria-hidden="true"
                className={`size-8 rounded-full border transition-all duration-300 sm:size-10 ${
                  !isStop
                    ? 'border-green-200 bg-green-500 shadow-lg shadow-green-500/60 scale-105'
                    : 'border-neutral-700 bg-green-950/40 opacity-35'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Текстовий індикатор стану (не лише колір) */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-base-content/70">Поточний сигнал F1:</span>
        <span
          className={`badge badge-lg font-bold ${
            isStop ? 'badge-error text-error-content' : 'badge-success text-success-content'
          }`}
        >
          {isStop ? 'Стоп (червоне світло)' : 'Старт (зелене світло)'}
        </span>
      </div>
    </div>
  );
}

F1TrafficLight.propTypes = {
  signal: PropTypes.oneOf(['stop', 'start']).isRequired,
};