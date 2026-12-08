import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { listTrafficLights, updateTrafficLightState } from '../api/trafficLightsApi';

const PHASES = ['red', 'yellow', 'green', 'yellow'];

const SIGNAL_TO_PHASE = {
  red: 0,
  yellow: 1,
  green: 2,
};

const TrafficLightsContext = createContext(null);

export function TrafficLightsProvider({ children }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [clicks, setClicks] = useState({ red: 0, yellow: 0, green: 0 });
  const [orientation, setOrientation] = useState('vertical');

  // Стан світлофора Формули-1 ('stop' | 'start')
  const [f1Signal, setF1Signal] = useState('stop');

  const [serverTrafficLights, setServerTrafficLights] = useState([]);
  const [loadStatus, setLoadStatus] = useState('idle');
  const [loadError, setLoadError] = useState(null);

  const [saveStatus, setSaveStatus] = useState('idle');
  const [saveError, setSaveError] = useState(null);

  const activeColor = PHASES[phaseIndex];
  const mainServerRecord = serverTrafficLights.find((item) => item.id === 'main') || null;
  const savedSignal = mainServerRecord ? mainServerRecord.currentSignal : null;

  // Синхронізація: коли авто-світлофор зелений, F1 примусово в стані 'stop', а кнопка заблокована
  const isF1Disabled = activeColor === 'green';
  const effectiveF1Signal = isF1Disabled ? 'stop' : f1Signal;

  const reloadTrafficLights = useCallback(async () => {
    setLoadStatus('loading');
    setLoadError(null);

    try {
      const list = await listTrafficLights();
      setServerTrafficLights(list);

      const mainItem = list.find((item) => item.id === 'main');
      if (mainItem && SIGNAL_TO_PHASE[mainItem.currentSignal] !== undefined) {
        setPhaseIndex(SIGNAL_TO_PHASE[mainItem.currentSignal]);
      }

      setLoadStatus('success');
    } catch (error) {
      setLoadError(error.message || 'Не вдалося завантажити збережений серверний стан.');
      setLoadStatus('error');
    }
  }, []);

  useEffect(() => {
    reloadTrafficLights();
  }, [reloadTrafficLights]);

  // Автоматичний таймер автомобільного світлофора (1.5 с)
  useEffect(() => {
    if (!isAutomatic) return;

    const timerId = setInterval(() => {
      setPhaseIndex((prevIndex) => (prevIndex + 1) % PHASES.length);
    }, 1500);

    return () => clearInterval(timerId);
  }, [isAutomatic]);

  // Примусове встановлення 'stop' для F1 при зеленому сигналі авто-світлофора
  useEffect(() => {
    if (isF1Disabled) {
      setF1Signal('stop');
    }
  }, [isF1Disabled]);

  // Автоматична зміна стану F1 кожні 10 секунд (коли авто-світлофор не зелений)
  useEffect(() => {
    if (isF1Disabled) return;

    const f1TimerId = setInterval(() => {
      setF1Signal((prev) => (prev === 'stop' ? 'start' : 'stop'));
    }, 10000);

    return () => clearInterval(f1TimerId);
  }, [isF1Disabled, f1Signal]);

  const selectSignal = (color) => {
    if (isAutomatic) return;

    const newIndex = SIGNAL_TO_PHASE[color] ?? 0;
    setPhaseIndex(newIndex);
    setClicks((prev) => ({
      ...prev,
      [color]: prev[color] + 1,
    }));

    if (saveStatus !== 'loading') {
      setSaveStatus('idle');
      setSaveError(null);
    }
  };

  const startAutomatic = () => setIsAutomatic(true);
  const stopAutomatic = () => setIsAutomatic(false);
  const toggleOrientation = () => {
    setOrientation((prev) => (prev === 'vertical' ? 'horizontal' : 'vertical'));
  };

  const toggleF1Signal = () => {
    if (isF1Disabled) return;
    setF1Signal((prev) => (prev === 'stop' ? 'start' : 'stop'));
  };

  const saveCurrentSignal = async () => {
    if (saveStatus === 'loading') return;

    setSaveStatus('loading');
    setSaveError(null);

    try {
      const updatedRecord = await updateTrafficLightState('main', activeColor);
      setServerTrafficLights((prev) => {
        const exists = prev.some((item) => item.id === updatedRecord.id);
        if (exists) {
          return prev.map((item) => (item.id === updatedRecord.id ? updatedRecord : item));
        }
        return [...prev, updatedRecord];
      });
      setSaveStatus('success');
    } catch (error) {
      setSaveError(error.message || 'Не вдалося зберегти поточний сигнал на сервері.');
      setSaveStatus('error');
    }
  };

  const value = {
    activeColor,
    clicks,
    orientation,
    isAutomatic,
    f1Signal: effectiveF1Signal,
    isF1Disabled,
    serverTrafficLights,
    savedSignal,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    toggleF1Signal,
    reloadTrafficLights,
    saveCurrentSignal,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

TrafficLightsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useTrafficLights() {
  const context = useContext(TrafficLightsContext);
  if (!context) {
    throw new Error('useTrafficLights має використовуватися всередині TrafficLightsProvider');
  }
  return context;
}