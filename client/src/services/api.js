// client/src/services/api.js

const API_BASE = "http://localhost:3000";

export async function apiRequest(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: options.method || "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: options.body,
  });

  // Try to parse JSON safely
  const data = await res.json().catch(() => null);

  // If backend returned error code, throw message
  if (!res.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}
