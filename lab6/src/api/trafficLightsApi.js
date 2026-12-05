const API_URL = 'https://script.google.com/macros/s/AKfycbymZbNsXeuedQJ4e2FzBs61KbutYccb9cj8djztxMeJ1dFQrdobr4XSx28iyEzo7RvR/exec';

async function parseEnvelope(response) {
  if (!response.ok) {
    throw new Error(`HTTP помилка: ${response.status}`);
  }

  const payload = await response.json();

  if (!payload.ok) {
    throw new Error(payload.error?.message || 'Помилка запиту до GAS');
  }

  return payload.data;
}

export async function listTrafficLights() {
  const response = await fetch(`${API_URL}?action=list`);
  const data = await parseEnvelope(response);
  return data.trafficLights;
}

export async function updateTrafficLightState(id, currentSignal) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'updateState',
      id,
      currentSignal,
    }),
  });

  const data = await parseEnvelope(response);
  return data.trafficLight;
}