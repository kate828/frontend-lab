import PropTypes from 'prop-types';
import Light from './Light';
import AsyncStatus from './AsyncStatus';

const SIGNAL_LABELS = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
};

export default function TrafficLights({
  activeColor,
  savedSignal,
  orientation,
  isAutomatic,
  saveStatus,
  saveError,
  onSelectSignal,
  onStart,
  onStop,
  onToggleOrientation,
  onSaveSignal,
}) {
  const orientationText = orientation === 'vertical' ? 'Вертикальна' : 'Горизонтальна';
  const modeText = isAutomatic ? 'Автоматичний' : 'Ручний';
  const isSaving = saveStatus === 'loading';

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Секція візуалізації світлофора */}
      <section className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body items-center justify-center gap-4">
          <div className="flex w-full items-center justify-between">
            <h2 className="card-title">Світлофор</h2>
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
              disabled={isAutomatic}
              onClick={onSelectSignal}
            />
            <Light
              color="yellow"
              isActive={activeColor === 'yellow'}
              disabled={isAutomatic}
              onClick={onSelectSignal}
            />
            <Light
              color="green"
              isActive={activeColor === 'green'}
              disabled={isAutomatic}
              onClick={onSelectSignal}
            />
          </div>

          {isAutomatic && (
            <p className="text-center text-sm text-base-content/70">
              Ручний вибір сигналу недоступний, поки працює автоматичний режим.
            </p>
          )}
        </div>
      </section>

      {/* Секція керування та синхронізації з сервером */}
      <section className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4 text-left">
          <h2 className="card-title">Керування та стан</h2>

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

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary flex-1"
              onClick={onStart}
              disabled={isAutomatic}
            >
              Запустити
            </button>
            <button
              type="button"
              className="btn btn-error btn-outline flex-1"
              onClick={onStop}
              disabled={!isAutomatic}
            >
              Зупинити
            </button>
          </div>

          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={onToggleOrientation}
          >
            Змінити орієнтацію ({orientationText.toLowerCase()})
          </button>

          <div className="divider my-0">Серверне сховище (GAS)</div>

          <button
            type="button"
            className="btn btn-secondary w-full"
            onClick={onSaveSignal}
            disabled={isSaving}
            aria-busy={isSaving}
          >
            {isSaving && <span className="loading loading-spinner loading-xs" aria-hidden="true" />}
            {isSaving ? 'Збереження…' : 'Зберегти поточний сигнал'}
          </button>

          {isSaving && (
            <p className="text-sm text-base-content/70">
              Кнопка тимчасово заблокована до завершення запиту на сервер.
            </p>
          )}

          <AsyncStatus
            status={saveStatus === 'loading' ? 'idle' : saveStatus}
            errorTitle="Не вдалося зберегти поточний сигнал."
            errorMessage={saveError}
            successText={
              savedSignal
                ? `Підтверджено сервером: збережено сигнал «${SIGNAL_LABELS[savedSignal] || savedSignal}».`
                : ''
            }
          />
        </div>
      </section>
    </div>
  );
}

TrafficLights.propTypes = {
  activeColor: PropTypes.string.isRequired,
  savedSignal: PropTypes.string,
  orientation: PropTypes.string.isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  saveStatus: PropTypes.string.isRequired,
  saveError: PropTypes.string,
  onSelectSignal: PropTypes.func.isRequired,
  onStart: PropTypes.func.isRequired,
  onStop: PropTypes.func.isRequired,
  onToggleOrientation: PropTypes.func.isRequired,
  onSaveSignal: PropTypes.func.isRequired,
};