/* ==========================================================================
   study-mode.js – learn from past questions one at a time.
   Answers and explanations appear only after "Check answer".
   ========================================================================== */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  App.Views.study = function (el, args, params) {
    const D = App.Data, UI = App.UI, S = App.Store;

    const banner = `<div class="mode-banner mode-study">${App.icon('study')}<div class="mb-text"><h1>Study Mode</h1>
      <p>Learn at your own pace: pick a topic, answer one question at a time, then check the answer and read the explanation. No timer, no score pressure.</p></div></div>`;

    setup();

    /* ---------------- Setup screen ---------------- */
    function setup() {
      el.innerHTML = banner + `
        <div class="card">
          <h2>Choose what to study</h2>
          <div class="grid grid-2">
            <div class="field"><label for="sTopic">Topic</label><select id="sTopic"><option value="all">All topics</option>
              ${D.topics.map(t => { const n = D.questionsForTopic(t.id).length; return `<option value="${t.id}" ${n ? '' : 'disabled'}>${t.number}. ${UI.esc(t.title)} (${n})</option>`; }).join('')}
              <option value="unclassified">Unclassified (${D.questionsForTopic('unclassified').length})</option></select></div>
            <div class="field"><label for="sSection">Subtopic (section)</label><select id="sSection"></select></div>
            <div class="field"><label for="sType">Question type</label><select id="sType">
              <option value="all">Objective and theory</option><option value="mcq">Objective (MCQ) only</option><option value="theory">Theory only</option></select></div>
            <div class="field"><label for="sOrder">Order</label><select id="sOrder"><option value="paper">As in the papers</option><option value="shuffle">Shuffled</option></select></div>
          </div>
          <p class="muted small" id="sCount"></p>
          <button class="btn btn-study" id="sStart">${App.icon('study')} Start studying</button>
        </div>
        <div class="card"><h3>How answers are marked</h3><p class="small" style="margin:0">${UI.esc(D.answerKeyNote)} Each answer shows a label saying whether it is official, worked out independently, or not available.</p></div>`;
      const $ = id => document.getElementById(id);
      if (params.topic && (D.topicById[params.topic] || params.topic === 'unclassified')) $('sTopic').value = params.topic;
      const fill = () => {
        const t = D.topicById[$('sTopic').value];
        $('sSection').innerHTML = '<option value="all">All subtopics</option>' + (t ? t.sections.map(s => {
          const n = D.questions.filter(q => q.section === s.id).length;
          return n ? `<option value="${s.id}">${UI.esc(s.title)} (${n})</option>` : '';
        }).join('') : '');
        $('sSection').disabled = !t; count();
      };
      const pick = () => D.questions.filter(q =>
        ($('sTopic').value === 'all' || q.topic === $('sTopic').value) &&
        ($('sSection').value === 'all' || q.section === $('sSection').value) &&
        ($('sType').value === 'all' || q.type === $('sType').value));
      const count = () => { const n = pick().length; $('sCount').textContent = n + ' question' + (n === 1 ? '' : 's') + ' selected.'; $('sStart').disabled = !n; };
      $('sTopic').addEventListener('change', fill);
      ['sSection', 'sType'].forEach(id => $(id).addEventListener('change', count));
      fill();
      $('sStart').addEventListener('click', () => {
        let list = pick();
        if ($('sOrder').value === 'shuffle') list = UI.shuffle(list);
        const label = $('sTopic').value === 'all' ? 'All topics' : D.topicLabel($('sTopic').value) +
          ($('sSection').value !== 'all' ? ' – ' + D.sectionById[$('sSection').value].title : '');
        run(list, label);
      });
    }

    /* ---------------- Session ---------------- */
    function run(list, label) {
      const st = { i: 0, picks: {}, checked: {}, revealed: {}, attempts: {}, started: Date.now(), saved: false };

      const save = () => {
        const checkedIds = Object.keys(st.checked);
        if (st.saved || (!checkedIds.length && !Object.keys(st.revealed).length)) return;
        st.saved = true;
        const mcqChecked = checkedIds.filter(id => D.questionById[id].type === 'mcq' && D.questionById[id].answer);
        S.addStudySession({
          date: Date.now(), label, total: list.length,
          attempted: checkedIds.length + Object.keys(st.revealed).length,
          mcqChecked: mcqChecked.length,
          mcqCorrect: mcqChecked.filter(id => st.checked[id] === D.questionById[id].answer).length,
          minutes: Math.max(1, Math.round((Date.now() - st.started) / 60000))
        });
      };
      App.cleanup = save;

      function draw() {
        const q = list[st.i];
        const sec = q.section && D.sectionById[q.section];
        const isMcq = q.type === 'mcq';
        const checked = st.checked[q.id] !== undefined;
        const revealed = !!st.revealed[q.id];
        const pick = st.picks[q.id];
        el.innerHTML = banner + `
          <div class="study-progress"><span>Question ${st.i + 1} of ${list.length}</span><div class="progress study"><span style="width:${UI.pct(st.i + 1, list.length)}%"></span></div><span>${UI.esc(label)}</span></div>
          <div class="card">
            <div class="q-meta">${UI.paperBadge(q)}<span class="badge">${UI.esc(/^[QST]/.test(q.number) ? q.number : 'Q' + q.number)}</span>${q.marks ? `<span class="badge">${UI.esc(q.marks)} marks</span>` : ''}
              <span class="badge">${UI.esc(D.topicLabel(q.topic))}</span><span class="spacer"></span>
              <button class="icon-btn q-bm ${S.isBookmarked('questions', q.id) ? 'on' : ''}" data-qid="${q.id}" title="Save this question">${App.icon('bookmark')}</button></div>
            <div class="q-text md">${D.renderMarkdown(q.question)}</div>
            ${q.image ? `<img class="q-img" src="${q.image}" alt="Figure for this question">` : ''}
            ${isMcq ? `<ul class="opt-list">${q.options.map(o => {
              let cls = '';
              if (checked) { if (o.key === q.answer) cls = 'correct'; else if (o.key === pick) cls = 'wrong'; }
              else if (o.key === pick) cls = 'selected';
              return `<li><button class="opt ${cls}" data-key="${o.key}" ${checked ? 'disabled' : ''}><span class="ok">${o.key}</span><span>${UI.esc(o.text)}</span></button></li>`;
            }).join('')}</ul>`
              : `<label for="attempt" style="margin-top:10px">Your attempt (optional – write your working, then reveal the solution)</label><textarea id="attempt" class="attempt-area" placeholder="Type or plan your answer here…"></textarea>`}
            <div class="btn-row" style="margin-top:12px">
              ${isMcq ? (!checked ? `<button class="btn btn-study" id="checkBtn" ${pick ? '' : 'disabled'}>${App.icon('check')} Check answer</button>` : `<button class="btn" id="retryBtn">${App.icon('retry')} Retry</button>`)
                : (!revealed ? `<button class="btn btn-study" id="revealBtn">${App.icon('eye')} Show worked solution</button>` : `<button class="btn" id="hideBtn">${App.icon('retry')} Hide solution and retry</button>`)}
            </div>
            <div id="fb">${(isMcq && checked) || (!isMcq && revealed) ? feedback(q, pick) : ''}</div>
            <div class="btn-row" style="justify-content:space-between;margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
              <button class="btn" id="prevBtn" ${st.i === 0 ? 'disabled' : ''}>${App.icon('left')} Previous</button>
              ${sec ? `<a class="btn btn-ghost" href="#/notes/${sec.topicId}/${sec.id}">${App.icon('notes')} Related notes</a>` : ''}
              ${st.i < list.length - 1 ? `<button class="btn btn-primary" id="nextBtn">Next ${App.icon('right')}</button>` : `<button class="btn btn-primary" id="finishBtn">Finish session</button>`}
            </div>
          </div>`;

        const $ = id => document.getElementById(id);
        if ($('attempt')) { $('attempt').value = st.attempts[q.id] || ''; $('attempt').addEventListener('input', e => { st.attempts[q.id] = e.target.value; }); }
        el.querySelectorAll('.opt:not([disabled])').forEach(b => b.addEventListener('click', () => { st.picks[q.id] = b.dataset.key; draw(); }));
        if ($('checkBtn')) $('checkBtn').addEventListener('click', () => { st.checked[q.id] = st.picks[q.id]; draw(); });
        if ($('retryBtn')) $('retryBtn').addEventListener('click', () => { delete st.checked[q.id]; delete st.picks[q.id]; draw(); });
        if ($('revealBtn')) $('revealBtn').addEventListener('click', () => { st.revealed[q.id] = true; draw(); });
        if ($('hideBtn')) $('hideBtn').addEventListener('click', () => { delete st.revealed[q.id]; draw(); });
        if ($('prevBtn')) $('prevBtn').addEventListener('click', () => { st.i--; draw(); window.scrollTo(0, 0); });
        if ($('nextBtn')) $('nextBtn').addEventListener('click', () => { st.i++; draw(); window.scrollTo(0, 0); });
        if ($('finishBtn')) $('finishBtn').addEventListener('click', summary);
        el.querySelector('.q-bm').addEventListener('click', e => {
          const on = S.toggleBookmark('questions', q.id); e.currentTarget.classList.toggle('on', on); UI.toast(on ? 'Question saved' : 'Removed from saved questions');
        });
      }

      function feedback(q, pick) {
        let head = '', cls = 'neutral';
        if (q.type === 'mcq') {
          if (!q.answer) head = '<h3>No verified answer for this question</h3>';
          else if (pick === q.answer) { cls = 'good'; head = '<h3>' + App.icon('check') + ' Correct!</h3>'; }
          else { cls = 'bad'; head = `<h3>Not quite. The answer is (${q.answer}) ${UI.esc(q.options.find(o => o.key === q.answer).text)}</h3>`; }
        } else head = '<h3>Worked solution</h3>';
        return `<div class="feedback ${cls}">${head}<div class="answer-status">${UI.answerBadge(q)}</div>
          ${q.explanation ? `<div class="md">${D.renderMarkdown(q.explanation)}</div>` : '<p>No worked solution is given for this question.</p>'}
          ${q.othersWrong ? `<div class="md"><p><strong>Why the other options are wrong:</strong></p>${D.renderMarkdown(q.othersWrong)}</div>` : ''}
          ${q.note ? `<p class="q-note">${App.icon('info')} ${UI.esc(q.note)}</p>` : ''}</div>`;
      }

      function summary() {
        save();
        const ids = Object.keys(st.checked).filter(id => D.questionById[id].answer);
        const correct = ids.filter(id => st.checked[id] === D.questionById[id].answer).length;
        el.innerHTML = banner + `<div class="card" style="text-align:center">
          <h2>Session complete</h2>
          <p class="muted">${UI.esc(label)} · ${list.length} questions</p>
          <p>You checked <strong>${ids.length}</strong> objective question${ids.length === 1 ? '' : 's'} and got <strong>${correct}</strong> right${ids.length ? ' (' + UI.pct(correct, ids.length) + '%)' : ''}. You viewed <strong>${Object.keys(st.revealed).length}</strong> worked solution${Object.keys(st.revealed).length === 1 ? '' : 's'}.</p>
          <div class="btn-row" style="justify-content:center">
            <button class="btn btn-study" id="againBtn">${App.icon('retry')} Study again</button>
            <a class="btn" href="#/progress">View progress</a>
            <a class="btn btn-cbt" href="#/cbt">Try CBT Mode</a>
          </div></div>`;
        document.getElementById('againBtn').addEventListener('click', () => { App.cleanup = null; setup(); });
      }

      draw();
    }
  };
})();
