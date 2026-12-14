import { API_URL } from "./config";

const TOKEN_KEY = "partner_token";

export const getToken = () =>
  typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY);
export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// Logged-out state: forget the token and show the login screen.
export function goToLogin() {
  clearToken();
  window.location.href = "/?login=1";
}

// Fetch with the Bearer token. A missing token or any 401 sends the user to login.
export async function authFetch(path: string, init: RequestInit = {}) {
  const token = getToken();
  if (!token) {
    goToLogin();
    throw new Error("Please log in");
  }
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    goToLogin();
    throw new Error("Session expired. Please log in again.");
  }
  return res;
}

// Joins a Nest error body's message (string or array) into one string.
export const errorMessage = (body: { message?: string | string[] } | null, fallback: string) =>
  Array.isArray(body?.message) ? body.message.join(", ") : body?.message || fallback;
