import { useTrafficLights } from '../context/TrafficLightsContext';
import StatsBar from '../components/StatsBar';

export default function StatsPage() {
  const { clicks, activeColor, savedSignal, orientation, isAutomatic } = useTrafficLights();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Статистика взаємодій</h1>
        <p className="text-sm text-base-content/70">
          Відображення спільного стану світлофора та ручних перемикань лише для читання.
        </p>
      </div>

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