import { useTrafficLights } from '../context/TrafficLightsContext';
import StatsBar from '../components/StatsBar';

export default function StatsPage() {
  const { clicks, activeColor, savedSignal, orientation, isAutomatic } = useTrafficLights();

  return (
    <div>
      <h2>Статистика взаємодій (лише для читання)</h2>
      <StatsBar
        clicks={clicks}
        activeColor={activeColor}
        savedSignal={savedSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
      />
    </div>
  );
}