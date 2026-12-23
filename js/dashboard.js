/* dashboard.js – the home page. */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  App.topicProgress = function (topic) {
    const visited = App.Store.getVisited();
    const total = topic.sections.length;
    const seen = topic.sections.filter(s => visited[s.id]).length;
    const studied = !!App.Store.getStudiedTopics()[topic.id];
    return { total, seen, studied, pct: studied ? 100 : App.UI.pct(seen, total) };
  };

  App.Views.dashboard = function (el) {
    const D = App.Data, UI = App.UI, S = App.Store;
    const c = D.course;
    const studied = D.topics.filter(t => App.topicProgress(t).studied).length;
    const allSections = D.sections.length;
    const visited = S.getVisited();
    const seen = D.sections.filter(s => visited[s.id]).length;
    const overall = UI.pct(D.topics.reduce((a, t) => a + App.topicProgress(t).pct, 0), D.topics.length * 100);
    const cbtCount = D.questions.filter(q => q.cbt).length;
    const recent = S.getRecent().map(id => D.sectionById[id]).filter(Boolean).slice(0, 5);
    const attempts = S.getCbtAttempts().slice(0, 4);

    el.innerHTML = `
      <section class="hero">
        <div class="eyebrow">${UI.esc(c.code)} · ${UI.esc(c.session)}</div>
        <h1>${UI.esc(c.title)}</h1>
        <p>${UI.esc(c.overview)}</p>
        <div class="hero-meta"><span>${c.credits} credit units</span><span>${UI.esc(c.institution.split('–')[0].trim())}</span><span>Textbook: Mano &amp; Ciletti, 5th ed.</span></div>
      </section>

      <div class="grid grid-4">
        ${stat('outline', D.topics.length, 'Topics in the official outline')}
        ${stat('questions', D.questions.length, 'Past questions (' + cbtCount + ' usable in CBT)')}
        ${stat('check', studied + ' / ' + D.topics.length, 'Topics marked as studied')}
        ${stat('progress', overall + '%', 'Overall study progress')}
      </div>

      <div class="grid grid-2" style="margin-top:16px">
        <a class="quick" href="#/notes">${'<div class="qi qi-notes">' + App.icon('notes') + '</div>'}<div><h3>Read the Notes</h3><p>Detailed notes for all 14 outline topics, one section at a time.</p></div></a>
        <a class="quick" href="#/textbook"><div class="qi qi-book">${App.icon('book')}</div><div><h3>Textbook (Mano)</h3><p>Detailed notes from Dr. Fasina's PDF – Mano &amp; Ciletti, <em>Digital Design</em> – with page numbers.</p></div></a>
        <a class="quick" href="#/study"><div class="qi qi-study">${App.icon('study')}</div><div><h3>Study Mode</h3><p>Learn from past questions with answers and explanations.</p></div></a>
        <a class="quick" href="#/cbt"><div class="qi qi-cbt">${App.icon('cbt')}</div><div><h3>CBT Mode</h3><p>Timed exam simulation. Answers shown only after you submit.</p></div></a>
      </div>

      <div class="grid grid-2" style="margin-top:16px">
        <div class="card">
          <h2>Study progress</h2>
          <p class="muted small" style="margin-top:-6px">${seen} of ${allSections} note sections opened</p>
          ${D.topics.map(t => { const p = App.topicProgress(t); return `
            <div style="margin-bottom:9px">
              <div style="display:flex;justify-content:space-between;font-size:13.5px"><a href="#/notes/${t.id}">${t.number}. ${UI.esc(t.title)}</a><span class="muted">${p.studied ? '✓ studied' : p.seen + '/' + p.total}</span></div>
              <div class="progress"><span style="width:${p.pct}%"></span></div>
            </div>`; }).join('')}
        </div>
        <div>
          <div class="card">
            <h2>Recently studied</h2>
            ${recent.length ? '<ul class="list-plain">' + recent.map(s => `<li><a href="${D.sectionHref(s)}">${s.book ? '<span class="badge badge-book">Textbook</span> ' : ''}${UI.esc(s.title)}</a><span class="badge">Topic ${D.topicById[s.topicId].number}</span></li>`).join('') + '</ul>'
              : '<p class="muted">Nothing yet – start with <a href="#/notes/t1">Topic 1: General Introduction</a>.</p>'}
          </div>
          <div class="card">
            <h2>Recent CBT results</h2>
            ${attempts.length ? '<ul class="list-plain">' + attempts.map(a => `<li><span>${UI.fmtDate(a.date)}<br><span class="muted small">${a.total} questions · ${UI.fmtTime(a.timeUsed)}</span></span><span class="badge ${a.percent >= 50 ? 'badge-success' : 'badge-danger'}">${a.correct}/${a.total} · ${a.percent}%</span></li>`).join('') + '</ul><p style="margin:10px 0 0"><a href="#/progress">See all attempts →</a></p>'
              : '<p class="muted">No CBT attempts yet. <a href="#/cbt">Take a practice exam</a>.</p>'}
          </div>
          <div class="card">
            <h2>About the answers</h2>
            <p class="small" style="margin:0">${UI.esc(D.answerKeyNote)}</p>
          </div>
        </div>
      </div>`;

    function stat(icon, num, lbl) {
      return `<div class="card stat-card"><div class="stat-icon">${App.icon(icon)}</div><div class="stat"><span class="num">${num}</span><span class="lbl">${lbl}</span></div></div>`;
    }
  };
})();
