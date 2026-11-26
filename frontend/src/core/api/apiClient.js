const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function postContacto(payload) {
  const response = await fetch(`${API_BASE}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await response.json();
  if (!response.ok) {
    throw new Error(json?.message || 'No se pudo enviar tu registro.');
  }
  return json;
}
