// ── Astra Air · API Client ──────────────────────────────────────────
const BASE = 'http://localhost:5000/api';

function getToken() { return localStorage.getItem('astra_token'); }
function setToken(t) { localStorage.setItem('astra_token', t); }
function clearToken() { localStorage.removeItem('astra_token'); }

async function req(method, path, body) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

const API = {
  // Auth
  register: (name, email, password) => req('POST', '/auth/register', { name, email, password }),
  login:    (email, password)        => req('POST', '/auth/login',    { email, password }),
  getMe:    ()                       => req('GET',  '/auth/me'),

  // Flights
  getFlights:   ()   => req('GET', '/flights'),
  getFlightById: (id) => req('GET', `/flights/${id}`),

  // Bookings
  getBookings:   ()               => req('GET',    '/bookings'),
  createBooking: (flightId, name) => req('POST',   '/bookings', { flightId, passengerName: name }),
  cancelBooking: (id)             => req('DELETE', `/bookings/${id}`),

  setToken,
  clearToken,
  getToken,
};
