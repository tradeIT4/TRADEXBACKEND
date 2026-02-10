const KEY = "tradex_admin_auth";

export function saveAdminAuth(payload) {
  localStorage.setItem(KEY, JSON.stringify(payload));
}

export function readAdminAuth() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function clearAdminAuth() {
  localStorage.removeItem(KEY);
}
