// register.js — registration form logic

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

  function validate() {
    const first = document.getElementById('reg-first').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass  = document.getElementById('reg-pass').value;
    const pass2 = document.getElementById('reg-pass2').value;

    let ok = true;

    showErr('err-first', !first);           if (!first) ok = false;
    const emailOk = /\S+@\S+\.\S+/.test(email);
    showErr('err-email', !emailOk);         if (!emailOk) ok = false;
    showErr('err-pass', pass.length < 6);   if (pass.length < 6) ok = false;
    showErr('err-pass2', pass !== pass2);   if (pass !== pass2) ok = false;

    return ok ? { first, last: document.getElementById('reg-last').value.trim(), email, pass } : null;
  }

  function handleRegister() {
    showErr('err-general', false);
    const data = validate();
    if (!data) return;

    const result = Auth.register(data.first, data.last, data.email, data.pass);
    if (!result.ok) {
      showErr('err-general', true, result.error);
      return;
    }

    window.location.href = 'dashboard.html';
  }

  document.getElementById('reg-btn').addEventListener('click', handleRegister);

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleRegister();
  });
})();
