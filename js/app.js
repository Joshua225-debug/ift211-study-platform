/* app.js – starts the application once the page has loaded. */
window.App = window.App || {};
(function () {
  async function start() {
    App.Nav.buildSidebar();
    const view = document.getElementById('view');
    try {
      await App.Data.load();
    } catch (err) {
      const fileMode = location.protocol === 'file:';
      view.innerHTML = '<div class="card"><h2>Could not load the course content</h2>' +
        (fileMode
          ? '<p>You opened <code>index.html</code> directly from your computer. Browsers block the site from reading its data files that way.</p>' +
            '<p><strong>Fix:</strong> open a terminal in the project folder and run <code>python -m http.server 8000</code>, then visit <code>http://localhost:8000</code>. On Netlify it works automatically.</p>'
          : '<p>' + App.UI.esc(err.message) + '</p><p>Check your connection and reload the page.</p>') + '</div>';
      return;
    }
    window.addEventListener('hashchange', App.Nav.render);
    App.Nav.render();
  }

  // Offline support: cache files after the first visit (only on http/https).
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }

  document.addEventListener('DOMContentLoaded', start);
})();
