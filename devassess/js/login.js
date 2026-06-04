// login.js — login form logic

(function () {
  // Redirect if already logged in
  if (Auth.getSession()) {
    window.location.href = 'dashboard.html';
    return;
  }

  function showErr(id, visible, msg) {
    const el = document.getElementById(id);
    el.style.display = visible ? 'block' : 'none';
    if (msg) el.textContent = msg;
  }

  function handleLogin() {
    showErr('err-general', false);

    const email = document.getElementById('login-email').value.trim();
    const pass  = document.getElementById('login-pass').value;

    let ok = true;
    showErr('err-email', !email); if (!email) ok = false;
    showErr('err-pass', !pass);   if (!pass)  ok = false;
    if (!ok) return;

    const result = Auth.login(email, pass);
    if (!result.ok) {
      showErr('err-general', true, result.error);
      return;
    }

    window.location.href = 'dashboard.html';
  }

  function handleDemo() {
    Auth.login('demo@devassess.io', 'demo');
    window.location.href = 'dashboard.html';
  }

  document.getElementById('login-btn').addEventListener('click', handleLogin);
  document.getElementById('demo-btn').addEventListener('click', handleDemo);

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleLogin();
  });
})();
