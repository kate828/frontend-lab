import PropTypes from 'prop-types';
import Light from './Light';
import './TrafficLights.css';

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
    <div className="traffic-lights-wrapper">
      <div className={`traffic-light-container ${orientation}`}>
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

      <div className="control-panel">
        <h3>Керування світлофором</h3>
        <p><strong>Сигнал у пам&apos;яті:</strong> {activeColor}</p>
        <p><strong>Збережено на сервері:</strong> {savedSignal || 'не завантажено'}</p>
        <p><strong>Режим роботи:</strong> {modeText}</p>
        <p><strong>Орієнтація:</strong> {orientationText}</p>

        <div className="control-buttons">
          <button className="btn btn-start" onClick={onStart} disabled={isAutomatic}>
            Запустити
          </button>
          <button className="btn btn-stop" onClick={onStop} disabled={!isAutomatic}>
            Зупинити
          </button>
        </div>

        <button className="btn btn-toggle" onClick={onToggleOrientation}>
          Змінити орієнтацію
        </button>

        <hr />

        <button
          className="btn btn-save"
          onClick={onSaveSignal}
          disabled={isSaving}
        >
          {isSaving ? 'Збереження на сервер...' : 'Зберегти поточний сигнал'}
        </button>

        {saveStatus === 'success' && (
          <div className="save-feedback success">
            Підтверджено сервером: збережено сигнал <strong>{savedSignal}</strong>.
          </div>
        )}

        {saveStatus === 'error' && (
          <div className="save-feedback error">
            Помилка збереження: {saveError}
          </div>
        )}
      </div>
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