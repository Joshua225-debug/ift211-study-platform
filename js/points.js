/* points.js – Important Points (definitions, formulas, facts, exam tips) by topic. */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  const TYPES = { definition: 'Definition', formula: 'Formula / rule', term: 'Technical term', concept: 'Key concept', classification: 'Classification', memorise: 'Memorise', tip: 'Exam tip' };

  App.Views.points = function (el, args, params) {
    const D = App.Data, UI = App.UI;
    const st = { topic: params.topic || 'all', type: 'all', q: '' };
    el.innerHTML = `
      <div class="page-head"><h1>Important Points</h1><p>Quick-revision facts taken from the notes, organised by the course outline. Use this the night before the exam.</p></div>
      <div class="card" style="margin-bottom:12px"><div class="filters" style="grid-template-columns:2fr 1fr 2fr">
        <div><label for="pTopic">Topic</label><select id="pTopic"><option value="all">All topics</option>${D.topics.map(t => `<option value="${t.id}">${t.number}. ${UI.esc(t.title)}</option>`).join('')}</select></div>
        <div><label for="pType">Type</label><select id="pType"><option value="all">All types</option>${Object.keys(TYPES).map(k => `<option value="${k}">${TYPES[k]}</option>`).join('')}</select></div>
        <div><label for="pQ">Search</label><input type="search" id="pQ" placeholder="e.g. De Morgan"></div>
      </div></div>
      <div id="pList"></div>`;
    const $ = id => document.getElementById(id);
    $('pTopic').value = st.topic;
    const render = () => {
      const ql = st.q.toLowerCase();
      $('pList').innerHTML = D.topics.filter(t => st.topic === 'all' || t.id === st.topic).map(t => {
        const items = (D.points[t.id] || []).filter(p => (st.type === 'all' || p.type === st.type) && (!ql || (p.title + ' ' + p.text).toLowerCase().includes(ql)));
        if (!items.length) return '';
        return `<h2 class="q-group-title"><span class="topic-num">${t.number}</span>${UI.esc(t.title)} <a class="badge" href="#/notes/${t.id}">Open notes</a></h2>
          <div class="grid grid-2">${items.map(p => `<div class="point pt-${p.type}"><div class="pt-type">${TYPES[p.type]}</div><h4>${UI.esc(p.title)}</h4><p>${UI.esc(p.text)}</p></div>`).join('')}</div>`;
      }).join('') || '<div class="card empty">No points match.</div>';
    };
    $('pTopic').addEventListener('change', e => { st.topic = e.target.value; render(); });
    $('pType').addEventListener('change', e => { st.type = e.target.value; render(); });
    $('pQ').addEventListener('input', e => { st.q = e.target.value; render(); });
    render();
  };
})();
