/* ui.js – small shared helpers: escaping, modal dialogs, toasts, formatting. */
window.App = window.App || {};
(function () {
  const UI = {};

  UI.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  };

  /* A confirm dialog that does not use window.confirm (which blocks the page). */
  UI.confirm = function (title, message, okText, danger) {
    return new Promise(resolve => {
      const back = document.createElement('div');
      back.className = 'modal-back';
      back.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><h3>' + UI.esc(title) + '</h3><p>' + UI.esc(message) + '</p>' +
        '<div class="btn-row" style="justify-content:flex-end"><button class="btn" data-a="no">Cancel</button>' +
        '<button class="btn ' + (danger ? 'btn-danger' : 'btn-primary') + '" data-a="yes">' + UI.esc(okText || 'OK') + '</button></div></div>';
      document.body.appendChild(back);
      const done = v => { back.remove(); resolve(v); };
      back.addEventListener('click', e => {
        if (e.target === back) done(false);
        const a = e.target.closest('[data-a]'); if (a) done(a.dataset.a === 'yes');
      });
      back.querySelector('[data-a="yes"]').focus();
    });
  };

  UI.toast = function (msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  };

  UI.fmtTime = function (secs) {
    secs = Math.max(0, Math.round(secs));
    const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
    const pad = n => String(n).padStart(2, '0');
    return (h ? h + ':' + pad(m) : pad(m)) + ':' + pad(s);
  };
  UI.fmtDate = function (ts) {
    const d = new Date(ts);
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' +
      d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  };
  UI.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  UI.pct = (n, d) => d ? Math.round((n / d) * 100) : 0;

  /* Badge describing how trustworthy an answer is. */
  UI.answerBadge = function (q) {
    if (q.answerStatus === 'official') return '<span class="badge badge-success">' + App.icon('check') + ' Official answer key</span>';
    if (q.answerStatus === 'inferred') return '<span class="badge badge-warning">Worked out independently – not from an official key</span>';
    return '<span class="badge">No verified answer</span>';
  };

  UI.paperBadge = function (q) {
    return '<span class="badge badge-primary">' + UI.esc(App.Data.paperShort(q.paper)) + '</span>';
  };

  App.UI = UI;
})();
