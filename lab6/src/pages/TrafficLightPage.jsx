import { useTrafficLights } from '../context/TrafficLightsContext';
import TrafficLights from '../components/TrafficLights';

export default function TrafficLightPage() {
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
          Змінюйте сигнал вручну або запустіть автоматичний цикл та збережіть стан на сервері.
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