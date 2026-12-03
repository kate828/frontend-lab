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
    <div>
      <h2>Інтерактивний світлофор (GAS Sync)</h2>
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