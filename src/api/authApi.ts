/**
 * API Layer — authApi.ts
 * All raw persistence logic: localStorage access, password hashing.
 * No UI, no Zustand, no React — pure data functions.
 */

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export type SessionUser = Omit<UserRecord, 'passwordHash'>;

const USERS_KEY = 'finance_users';
const SESSION_KEY = 'finance_session';

// ─── Password hashing (client-side only, not production-grade) ───────────────
export function hashPassword(password: string): string {
  return btoa(encodeURIComponent(password));
}

// ─── User registry ────────────────────────────────────────────────────────────
export function getUsers(): UserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: UserRecord[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ─── Session persistence ─────────────────────────────────────────────────────
export function getSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user: SessionUser | null): void {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

// ─── Auth operations ──────────────────────────────────────────────────────────
export function attemptLogin(
  email: string,
  password: string
): { success: true; user: SessionUser } | { success: false; error: string } {
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return { success: false, error: 'No account found with this email.' };
  if (user.passwordHash !== hashPassword(password)) {
    return { success: false, error: 'Incorrect password.' };
  }
  const sessionUser: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
  saveSession(sessionUser);
  return { success: true, user: sessionUser };
}

export function attemptSignup(
  name: string,
  email: string,
  password: string
): { success: true; user: SessionUser } | { success: false; error: string } {
  const users = getUsers();
  const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) return { success: false, error: 'An account with this email already exists.' };
  const newUser: UserRecord = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, newUser]);
  const sessionUser: SessionUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    createdAt: newUser.createdAt,
  };
  saveSession(sessionUser);
  return { success: true, user: sessionUser };
}
