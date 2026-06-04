// dashboard.js — dashboard logic

(function () {
  // Guard: must be logged in
  const session = Auth.getSession();
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  // Populate user info
  const initials = [session.first, session.last]
    .filter(Boolean)
    .map(w => w[0].toUpperCase())
    .join('');

  document.getElementById('dash-avatar').textContent = initials || '?';
  document.getElementById('dash-name').textContent = session.first;

  // Logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    Auth.logout();
    window.location.href = 'login.html';
  });

  // Task toggle
  document.querySelectorAll('.task-check').forEach(check => {
    check.addEventListener('click', () => {
      const taskId = check.dataset.task;
      const row    = document.getElementById(taskId);
      const text   = row.querySelector('.task-text');
      const badge  = row.querySelector('.badge');
      const done   = check.classList.toggle('done');

      text.classList.toggle('done', done);

      if (done) {
        badge.className  = 'badge badge-low';
        badge.textContent = 'Done';
      } else {
        // Restore original priority from data attribute (set on init)
        const origClass = check.dataset.origClass || 'badge badge-med';
        const origText  = check.dataset.origText  || 'Med';
        badge.className  = origClass;
        badge.textContent = origText;
      }
    });

    // Store original badge state so we can restore on un-check
    const row   = document.getElementById(check.dataset.task);
    const badge = row.querySelector('.badge');
    if (!check.classList.contains('done')) {
      check.dataset.origClass = badge.className;
      check.dataset.origText  = badge.textContent;
    }
  });
})();
