import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { AuthProvider } from './auth/AuthContext';
import { TrafficLightsProvider } from './context/TrafficLightsContext';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TrafficLightsProvider>
          <App />
        </TrafficLightsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);