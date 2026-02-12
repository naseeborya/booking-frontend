export function saveUserToSession(user) {
  if (typeof window !== "undefined") {
    sessionStorage.setItem("user", JSON.stringify(user));
  }
}

export function getUserFromSession() {
  if (typeof window !== "undefined") {
    const user = sessionStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }
  return null;
}

export function clearSession() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("user");
  }
}
