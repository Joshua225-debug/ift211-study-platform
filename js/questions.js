/* ==========================================================================
   questions.js – the Past Questions bank, organised by the course outline.
   Filters: topic, section (subtopic), paper/year, question type, keyword.
   ========================================================================== */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  /* Renders one question card. Used here and in Bookmarks. */
  App.questionCard = function (q, opts) {
    const D = App.Data, UI = App.UI, S = App.Store;
    opts = opts || {};
    const bm = S.isBookmarked('questions', q.id);
    const sec = q.section && D.sectionById[q.section];
    const hasAnswer = q.answerStatus !== 'none' || q.explanation || q.note;
    return `<div class="q-card" data-qid="${q.id}">
      <div class="q-meta">
        ${UI.paperBadge(q)}
        <span class="badge">${UI.esc(q.number.startsWith('Q') || q.number.startsWith('S') || q.number.startsWith('T') ? q.number : 'Q' + q.number)}</span>
        ${q.marks ? `<span class="badge">${UI.esc(q.marks)} marks</span>` : ''}
        <span class="badge ${q.type === 'mcq' ? 'badge-study' : ''}">${q.type === 'mcq' ? 'Objective (MCQ)' : 'Theory'}</span>
        ${opts.showTopic ? `<span class="badge">${UI.esc(D.topicLabel(q.topic))}</span>` : ''}
        ${sec ? `<a class="badge" href="#/notes/${sec.topicId}/${sec.id}" title="Open the related notes">${App.icon('notes')} ${UI.esc(sec.title)}</a>` : ''}
        <span class="spacer"></span>
        <button class="icon-btn q-bm ${bm ? 'on' : ''}" data-qid="${q.id}" title="${bm ? 'Remove from saved questions' : 'Save this question'}" aria-pressed="${bm}">${App.icon('bookmark')}</button>
      </div>
      <div class="q-text md">${D.renderMarkdown(q.question)}</div>
      ${q.image ? `<img class="q-img" src="${q.image}" alt="Figure for ${UI.esc(q.id)}" loading="lazy">` : ''}
      ${q.options.length ? `<ul class="q-options">${q.options.map(o => `<li data-key="${o.key}"><span class="key">${o.key}.</span><span>${UI.esc(o.text)}</span></li>`).join('')}</ul>` : ''}
      ${hasAnswer ? `<button class="btn btn-sm q-toggle" data-qid="${q.id}">${App.icon('eye')} Show answer</button>` : ''}
      <div class="answer-box" hidden>
        <div class="answer-status">${UI.answerBadge(q)}</div>
        ${q.type === 'mcq' && q.answer ? `<p><strong>Answer: (${q.answer}) ${UI.esc(q.options.find(o => o.key === q.answer).text)}</strong></p>` : ''}
        ${q.explanation ? `<div class="md">${D.renderMarkdown(q.explanation)}</div>` : '<p class="muted">No worked answer is given for this question.</p>'}
        ${q.othersWrong ? `<div class="md"><p><strong>Why the other options are wrong:</strong></p>${D.renderMarkdown(q.othersWrong)}</div>` : ''}
        ${q.note ? `<div class="q-note">${App.icon('info')} ${UI.esc(q.note)}</div>` : ''}
      </div>
    </div>`;
  };

  /* Wires up the bookmark and show-answer buttons inside a container. */
  App.bindQuestionCards = function (root) {
    root.addEventListener('click', e => {
      const bm = e.target.closest('.q-bm');
      if (bm) {
        const on = App.Store.toggleBookmark('questions', bm.dataset.qid);
        bm.classList.toggle('on', on); bm.setAttribute('aria-pressed', on);
        App.UI.toast(on ? 'Question saved' : 'Removed from saved questions');
        return;
      }
      const tg = e.target.closest('.q-toggle');
      if (tg) {
        const card = tg.closest('.q-card');
        const box = card.querySelector('.answer-box');
        const q = App.Data.questionById[tg.dataset.qid];
        box.hidden = !box.hidden;
        tg.innerHTML = App.icon('eye') + (box.hidden ? ' Show answer' : ' Hide answer');
        card.querySelectorAll('.q-options li').forEach(li => li.classList.toggle('correct', !box.hidden && li.dataset.key === q.answer));
      }
    });
  };

  App.Views.questions = function (el, args, params) {
    const D = App.Data, UI = App.UI;
    const state = {
      topic: params.topic || 'all', section: params.section || 'all', paper: params.paper || 'all',
      type: params.type || 'all', q: params.q || ''
    };
    const papers = Object.keys(D.papers);

    el.innerHTML = `
      <div class="page-head"><h1>Past Questions</h1>
        <p>${D.questions.length} questions from ${papers.length} papers, organised by the official course outline. Questions that could not be placed under an outline topic are in <em>Unclassified Questions</em>.</p></div>
      <div class="notice" style="margin-bottom:16px">${UI.esc(D.answerKeyNote)}</div>
      <div class="card" style="margin-bottom:6px">
        <div class="filters">
          <div><label for="fTopic">Topic</label><select id="fTopic"><option value="all">All topics</option>
            ${D.topics.map(t => `<option value="${t.id}">${t.number}. ${UI.esc(t.title)} (${D.questionsForTopic(t.id).length})</option>`).join('')}
            <option value="unclassified">Unclassified (${D.questionsForTopic('unclassified').length})</option></select></div>
          <div><label for="fSection">Subtopic (section)</label><select id="fSection"></select></div>
          <div><label for="fPaper">Exam / year</label><select id="fPaper"><option value="all">All papers</option>
            ${papers.map(p => `<option value="${p}">${UI.esc(D.papers[p].year)} – ${UI.esc(D.paperShort(p))}</option>`).join('')}</select></div>
          <div><label for="fType">Type</label><select id="fType"><option value="all">All types</option><option value="mcq">Objective (MCQ)</option><option value="theory">Theory</option></select></div>
          <div><label for="fQ">Keyword</label><input type="search" id="fQ" placeholder="e.g. decoder"></div>
        </div>
      </div>
      <div id="qList"></div>
      <div class="card" style="margin-top:22px"><h2>Papers in the question bank</h2>
        <table class="data"><thead><tr><th>Paper</th><th>Date</th><th>Instructions</th></tr></thead><tbody>
        ${papers.map(p => `<tr><td><strong>${UI.esc(D.papers[p].title)}</strong><div class="muted small">${UI.esc(D.papers[p].course)}</div></td><td>${UI.esc(D.papers[p].date)}</td><td class="small">${UI.esc(D.papers[p].instruction)}</td></tr>`).join('')}
        </tbody></table></div>`;

    const $ = id => document.getElementById(id);
    $('fTopic').value = state.topic; $('fPaper').value = state.paper; $('fType').value = state.type; $('fQ').value = state.q;
    fillSections();
    $('fSection').value = state.section;

    function fillSections() {
      const t = D.topicById[state.topic];
      $('fSection').innerHTML = '<option value="all">All subtopics</option>' +
        (t ? t.sections.map(s => {
          const n = D.questions.filter(q => q.section === s.id).length;
          return n ? `<option value="${s.id}">${UI.esc(s.title)} (${n})</option>` : '';
        }).join('') : '');
      $('fSection').disabled = !t;
    }

    function render() {
      const ql = state.q.trim().toLowerCase();
      const list = D.questions.filter(q =>
        (state.topic === 'all' || q.topic === state.topic) &&
        (state.section === 'all' || q.section === state.section) &&
        (state.paper === 'all' || q.paper === state.paper) &&
        (state.type === 'all' || q.type === state.type) &&
        (!ql || (q.question + ' ' + q.options.map(o => o.text).join(' ')).toLowerCase().includes(ql)));
      const groups = D.topics.map(t => ({ id: t.id, num: t.number, title: t.title })).concat([{ id: 'unclassified', num: '?', title: 'Unclassified Questions' }]);
      let html = `<p class="muted small" style="margin:10px 2px">Showing ${list.length} question${list.length === 1 ? '' : 's'}.</p>`;
      groups.forEach(g => {
        const qs = list.filter(q => q.topic === g.id);
        if (!qs.length) {
          if (state.topic === g.id) html += `<h2 class="q-group-title"><span class="topic-num">${g.num}</span>${UI.esc(g.title)}</h2><div class="card empty">No past questions${state.paper !== 'all' || state.type !== 'all' || ql ? ' match these filters' : ' were found for this topic in the uploaded materials'}.</div>`;
          return;
        }
        html += `<h2 class="q-group-title"><span class="topic-num">${g.num}</span>${UI.esc(g.title)} <span class="badge">${qs.length}</span></h2>`;
        html += qs.map(q => App.questionCard(q)).join('');
      });
      if (!list.length && state.topic === 'all') html += '<div class="card empty">No questions match these filters.</div>';
      $('qList').innerHTML = html;
    }

    $('fTopic').addEventListener('change', e => { state.topic = e.target.value; state.section = 'all'; fillSections(); render(); });
    $('fSection').addEventListener('change', e => { state.section = e.target.value; render(); });
    $('fPaper').addEventListener('change', e => { state.paper = e.target.value; render(); });
    $('fType').addEventListener('change', e => { state.type = e.target.value; render(); });
    $('fQ').addEventListener('input', e => { state.q = e.target.value; render(); });
    App.bindQuestionCards($('qList'));
    render();
  };
})();
