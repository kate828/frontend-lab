import { Link } from 'react-router';
import { useTrafficLights } from '../context/TrafficLightsContext';

export default function HomePage() {
  const { savedSignal, loadStatus } = useTrafficLights();

  return (
    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h1>Лабораторна робота №5: Асинхронні дані та GAS API</h1>
      <p>
        Застосунок завантажує початковий стан світлофора із Google Таблиці через Google Apps Script Web App
        та дозволяє явно зберігати зміни на сервері.
      </p>
      {loadStatus === 'success' && (
        <p>
          <strong>Поточний запис main на сервері:</strong> {savedSignal}
        </p>
      )}
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' }}>
        <Link to="/traffic-light" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
          Перейти до світлофора
        </Link>
        <Link to="/stats" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
          Переглянути статистику
        </Link>
      </div>
    </div>
  );
}