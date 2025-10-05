// Simple frontend authentication (localStorage-based, demo only)
const USER_STORAGE_KEY = 'movieAppUsers';
const AUTH_STORAGE_KEY = 'movieAppAuth';

export function signup({ name, username, password }) {
  const storedUsers = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || '[]');
  const existingUser = storedUsers.find(u => u.username === username);

  if (existingUser) {
    throw new Error('Username already taken');
  }

  storedUsers.push({ name, username, password });
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(storedUsers));
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ name, username }));
}

export function login({ username, password }) {
  const storedUsers = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || '[]');
  const userFound = storedUsers.find(u => u.username === username && u.password === password);

  if (!userFound) throw new Error('Invalid credentials');

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ name: userFound.name, username: userFound.username }));
}

export function logout() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null');
}
