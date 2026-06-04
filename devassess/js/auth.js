// auth.js — shared user store & session helpers

const Auth = (() => {
  // In-memory user store (persists via sessionStorage for page reloads)
  const STORE_KEY = 'devassess_users';
  const SESSION_KEY = 'devassess_session';

  function getUsers() {
    try {
      return JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}');
    } catch { return {}; }
  }

  function saveUsers(users) {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(users));
  }

  function register(first, last, email, password) {
    const users = getUsers();
    if (users[email]) return { ok: false, error: 'Email already registered' };
    users[email] = { first, last, email, password };
    saveUsers(users);
    setSession({ first, last, email });
    return { ok: true };
  }

  function login(email, password) {
    // Demo shortcut
    if (email === 'demo@devassess.io' && password === 'demo') {
      setSession({ first: 'Demo', last: 'User', email });
      return { ok: true };
    }
    const users = getUsers();
    const user = users[email];
    if (!user || user.password !== password) {
      return { ok: false, error: 'Invalid email or password' };
    }
    setSession({ first: user.first, last: user.last, email });
    return { ok: true };
  }

  function setSession(user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function getSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    } catch { return null; }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  return { register, login, getSession, logout };
})();
