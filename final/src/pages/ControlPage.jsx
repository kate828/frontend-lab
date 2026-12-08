import { useTrafficLights } from '../context/TrafficLightsContext';
import TrafficLights from '../components/TrafficLights';

export default function ControlPage() {
  const {
    activeColor,
    savedSignal,
    orientation,
    isAutomatic,
    saveStatus,
    saveError,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    saveCurrentSignal,
  } = useTrafficLights();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Керування світлофором</h1>
        <p className="text-sm text-base-content/70">
          Захищена панель керування: змінюйте сигнал, перемикайте режим і зберігайте стан у GAS.
        </p>
      </div>

      <TrafficLights
        activeColor={activeColor}
        savedSignal={savedSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
        saveStatus={saveStatus}
        saveError={saveError}
        onSelectSignal={selectSignal}
        onStart={startAutomatic}
        onStop={stopAutomatic}
        onToggleOrientation={toggleOrientation}
        onSaveSignal={saveCurrentSignal}
      />
    </div>
  );
}