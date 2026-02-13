// Static in-memory AuthStore — persists as long as Metro/app is running (no backend)
// Session lasts 60 minutes from login time

const SESSION_DURATION_MS = 60 * 60 * 1000; // 60 minutes

let currentUser = null;
let sessionExpiry = null;
let listeners = [];

// ── Static demo credentials ───────────────────────────────
const STATIC_USERS = {
  'demo@travel.com': {
    password: 'demo123',
    name: 'Vaibhav Sharma',
    email: 'demo@travel.com',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  },
  'admin@travel.com': {
    password: 'admin123',
    name: 'Admin User',
    email: 'admin@travel.com',
    phone: '+91 91234 56789',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
  },
  'test@travel.com': {
    password: 'test123',
    name: 'Test Traveler',
    email: 'test@travel.com',
    phone: '+91 99887 76655',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd9c?w=200',
  },
};

// ── Helpers ────────────────────────────────────────────────
const notify = () => listeners.forEach((fn) => fn(currentUser));

const isSessionValid = () => {
  if (!currentUser || !sessionExpiry) return false;
  if (Date.now() > sessionExpiry) {
    // Session expired — auto-logout
    currentUser = null;
    sessionExpiry = null;
    notify();
    return false;
  }
  return true;
};

// ── Public API ─────────────────────────────────────────────

/**
 * Login with email + password against the static user list.
 * Accepts ANY valid-looking email/password (>= 6 chars) as a fallback
 * so the UI never hard-blocks.
 * Returns { success, user?, error? }
 */
export const login = (email, password) => {
  const key = email.toLowerCase().trim();
  const staticUser = STATIC_USERS[key];

  if (staticUser) {
    if (staticUser.password !== password) {
      return { success: false, error: 'Incorrect password' };
    }
    const { password: _pw, ...userData } = staticUser;
    currentUser = { ...userData };
  } else {
    // Fallback: accept any email / password >= 6 chars
    if (!email || password.length < 6) {
      return { success: false, error: 'Invalid credentials' };
    }
    currentUser = {
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email.trim(),
      phone: '',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    };
  }

  sessionExpiry = Date.now() + SESSION_DURATION_MS;
  notify();
  return { success: true, user: { ...currentUser } };
};

/**
 * Register a new user (static — just stores in memory).
 */
export const signUp = (name, email, password) => {
  currentUser = {
    name,
    email: email.trim(),
    phone: '',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  };
  sessionExpiry = Date.now() + SESSION_DURATION_MS;
  notify();
  return { success: true, user: { ...currentUser } };
};

/**
 * Google/social sign-in shortcut — logs in with preset data.
 */
export const socialLogin = (provider = 'Google') => {
  currentUser = {
    name: `${provider} User`,
    email: `user@${provider.toLowerCase()}.com`,
    phone: '',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  };
  sessionExpiry = Date.now() + SESSION_DURATION_MS;
  notify();
  return { success: true, user: { ...currentUser } };
};

export const logout = () => {
  currentUser = null;
  sessionExpiry = null;
  notify();
};

/** Update profile fields (name, email, phone, avatar). */
export const updateUser = (updates) => {
  if (!currentUser) return;
  currentUser = { ...currentUser, ...updates };
  // Refresh session on activity
  sessionExpiry = Date.now() + SESSION_DURATION_MS;
  notify();
};

/** Get current user (null if not logged in or session expired). */
export const getUser = () => {
  isSessionValid();
  return currentUser ? { ...currentUser } : null;
};

/** Boolean helper */
export const isLoggedIn = () => {
  return isSessionValid();
};

/** Minutes remaining in session */
export const getSessionMinutesLeft = () => {
  if (!isSessionValid()) return 0;
  return Math.round((sessionExpiry - Date.now()) / 60000);
};

/** Subscribe to auth changes — returns unsubscribe function */
export const subscribe = (fn) => {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter((l) => l !== fn);
  };
};
