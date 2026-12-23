/* progress.js – study progress, practice sessions and CBT history. */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  App.Views.progress = function (el) {
    const D = App.Data, UI = App.UI, S = App.Store;
    const attempts = S.getCbtAttempts();
    const sessions = S.getStudySessions();
    const visited = S.getVisited();
    const seen = D.sections.filter(s => visited[s.id]).length;
    const tbSeen = D.tbSections.filter(s => visited[s.id]).length;
    const studied = D.topics.filter(t => App.topicProgress(t).studied).length;
    const best = attempts.reduce((m, a) => Math.max(m, a.percent), 0);
    const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.percent, 0) / attempts.length) : 0;
    const chron = attempts.slice(0, 15).reverse();
    let trend = '';
    if (attempts.length >= 2) {
      const diff = attempts[0].percent - attempts[attempts.length - 1].percent;
      trend = diff > 0 ? `Up ${diff} points since your first attempt.` : diff < 0 ? `Down ${-diff} points since your first attempt.` : 'Same as your first attempt.';
    }

    el.innerHTML = `
      <div class="page-head"><h1>Progress</h1><p>Everything here is saved in this browser only (localStorage). It stays when you close and reopen the site on the same device and browser.</p></div>
      <div class="grid grid-4">
        ${stat(studied + ' / ' + D.topics.length, 'Topics marked studied')}
        ${stat(seen + ' / ' + D.sections.length, 'Note sections opened · textbook ' + tbSeen + ' / ' + D.tbSections.length)}
        ${stat(sessions.length, 'Study Mode sessions')}
        ${stat(attempts.length ? best + '%' : '–', 'Best CBT score' + (attempts.length ? ' (average ' + avg + '%)' : ''))}
      </div>

      <div class="card" style="margin-top:16px">
        <h2>CBT score history</h2>
        ${attempts.length ? `<div class="bar-chart" aria-label="CBT scores, oldest to newest">${chron.map(a => `<div class="bar" style="height:${Math.max(4, a.percent)}%;background:${a.percent >= 50 ? 'var(--success)' : 'var(--danger)'}" title="${UI.fmtDate(a.date)}: ${a.percent}%"><span>${a.percent}%</span></div>`).join('')}</div>
          <p class="muted small">Oldest → newest (last ${chron.length}). ${trend}</p>
          <table class="data"><thead><tr><th>Date</th><th>Questions</th><th>Score</th><th>Time used</th><th></th></tr></thead><tbody>
          ${attempts.map(a => `<tr><td>${UI.fmtDate(a.date)}</td><td>${a.total}</td><td><span class="badge ${a.percent >= 50 ? 'badge-success' : 'badge-danger'}">${a.correct}/${a.total} · ${a.percent}%</span></td><td>${UI.fmtTime(a.timeUsed)}</td><td><a href="#/cbt/review/${a.id}">Review</a></td></tr>`).join('')}
          </tbody></table>`
          : '<div class="empty">' + App.icon('cbt') + '<div>No CBT attempts yet. <a href="#/cbt">Start one</a>.</div></div>'}
      </div>

      <div class="grid grid-2" style="margin-top:16px">
        <div class="card">
          <h2>Topics</h2>
          ${D.topics.map(t => { const p = App.topicProgress(t); return `<div style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><a href="#/notes/${t.id}">${t.number}. ${UI.esc(t.title)}</a>
            <label class="check" style="padding:2px 8px;font-size:12.5px"><input type="checkbox" data-topic="${t.id}" ${p.studied ? 'checked' : ''}> studied</label></div>
            <div class="progress"><span style="width:${p.pct}%"></span></div><div class="muted small">${p.seen} of ${p.total} sections opened</div></div>`; }).join('')}
        </div>
        <div class="card">
          <h2>Completed Study Mode sessions</h2>
          ${sessions.length ? '<ul class="list-plain">' + sessions.slice(0, 20).map(s => `<li><span>${UI.esc(s.label)}<br><span class="muted small">${UI.fmtDate(s.date)} · ${s.attempted} of ${s.total} questions worked · ${s.minutes} min</span></span>
            ${s.mcqChecked ? `<span class="badge badge-study">${s.mcqCorrect}/${s.mcqChecked} MCQ correct</span>` : '<span class="badge">theory</span>'}</li>`).join('') + '</ul>'
            : '<div class="empty">' + App.icon('study') + '<div>No sessions yet. <a href="#/study">Open Study Mode</a>.</div></div>'}
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h2>Reset</h2>
        <p class="muted small">Clears bookmarks, progress, study sessions and CBT history from this browser. Your theme choice is kept.</p>
        <button class="btn btn-danger" id="resetBtn">${App.icon('trash')} Reset all my data</button>
      </div>`;

    el.querySelectorAll('[data-topic]').forEach(c => c.addEventListener('change', () => { S.setTopicStudied(c.dataset.topic, c.checked); App.Nav.render(); }));
    document.getElementById('resetBtn').addEventListener('click', async () => {
      if (await UI.confirm('Reset all data?', 'This permanently deletes your bookmarks, progress and exam history in this browser.', 'Reset', true)) {
        S.resetAll(); UI.toast('All data cleared'); App.Nav.render();
      }
    });
    function stat(n, l) { return `<div class="card"><div class="stat"><span class="num">${n}</span><span class="lbl">${l}</span></div></div>`; }
  };
})();
