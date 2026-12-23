const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
let authToken = null;

export function setToken(token) { authToken = token; }

export async function apiRequest(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && path !== "/auth/login" && path !== "/auth/signup") {
      setToken(null);
      window.dispatchEvent(new Event("auth-expired"));
    }
    throw new Error(data.message || `Request failed (${response.status}).`);
  }
  return data;
}
