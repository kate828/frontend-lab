import { Routes, Route } from 'react-router';
import AppLayout from './layout/AppLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import TrafficLightPage from './pages/TrafficLightPage';
import StatsPage from './pages/StatsPage';
import ControlPage from './pages/ControlPage';
import F1TrafficLightPage from './pages/F1TrafficLightPage';
import NotFoundPage from './pages/NotFoundPage';
import RequireAuth from './auth/RequireAuth';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/traffic-light" element={<TrafficLightPage />} />
        <Route path="/stats" element={<StatsPage />} />

        <Route element={<RequireAuth />}>
          <Route path="/control" element={<ControlPage />} />
          <Route path="/f1-traffic-light" element={<F1TrafficLightPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}