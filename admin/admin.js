(function() {
  const LOGIN = "123";
  const PASS = "123";
  function isAuthed() { return localStorage.getItem('admin_authed') === '1'; }
  function gate() {
    document.getElementById('login-section').classList.toggle('hidden', isAuthed());
    document.getElementById('panel').classList.toggle('hidden', !isAuthed());
  }
  document.addEventListener('DOMContentLoaded', () => {
    gate();
    const form = document.getElementById('admin-login-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        if (fd.get('login') === LOGIN && fd.get('password') === PASS) {
          localStorage.setItem('admin_authed', '1');
          gate();
        } else {
          alert('Błędny login lub hasło.');
        }
      });
    }
    const limitEl = document.getElementById('limit');
    const refreshBtn = document.getElementById('refresh');
    const thead = document.getElementById('thead');
    const tbody = document.getElementById('tbody');

    async function load() {
      const limit = Math.max(1, Math.min(parseInt(limitEl.value || '50', 10), 500));
      const res = await fetch(`/api/${window.__SLUG__}?limit=${limit}`);
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Błąd pobierania');
      const items = data.items || [];
      const keys = items[0] ? Object.keys(items[0]) : [];
      thead.innerHTML = `<tr>${keys.map(k => `<th>${k}</th>`).join('')}</tr>`;
      tbody.innerHTML = items.map(row => `<tr>${keys.map(k => `<td>${(row[k] ?? '')}</td>`).join('')}</tr>`).join('');
    }

    refreshBtn && refreshBtn.addEventListener('click', () => load().catch(err => alert(err.message)));
    if (isAuthed()) load().catch(err => console.error(err));
  });
})();