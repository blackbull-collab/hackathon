const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export const fetchAlarm = async () => {
  const response = await fetch(`${API_BASE}/alarm`);
  return response.json();
};

export const setAlarm = async (time) => {
  const response = await fetch(`${API_BASE}/alarm/set`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ time }),
  });
  return response.json();
};

export const stopAlarm = async () => {
  const response = await fetch(`${API_BASE}/alarm/stop`, {
    method: 'POST',
  });
  return response.json();
};

export const fetchRandomPopup = async () => {
  const response = await fetch(`${API_BASE}/popup/random`);
  const data = await response.json();
  return data.message;
};
