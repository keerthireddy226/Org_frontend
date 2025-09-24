// /app/auth.js or /utils/auth.js

export function setAuth(token, role, id) {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
  localStorage.setItem("id", id);
}

export function getAuth() {
  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
    id: parseInt(localStorage.getItem("id")),
  };
}

// Updated fetchWithAuth to handle FormData
export async function fetchWithAuth(url, options = {}) {
  const { token } = getAuth();

  const headers = options.body instanceof FormData
    ? { Authorization: `Bearer ${token}`, ...options.headers }
    : { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...options.headers };

  return fetch(url, { ...options, headers });
}
