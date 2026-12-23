/* ==========================================================================
   cbt-mode.js – timed computer-based test simulation.
   - Only objective questions that have an answer are used.
   - Answers/explanations are hidden until the exam is submitted.
   - The exam auto-submits when the countdown reaches zero.
   - An exam in progress is saved, so it can be resumed after leaving the page.
   ========================================================================== */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  const LETTERS = 'ABCDE';
  // Options that refer to other options must keep their order.
  const FIXED = /(all|none) of the above|both|^option [a-e]/i;

  App.Views.cbt = function (el, args) {
    const D = App.Data, UI = App.UI, S = App.Store;
    const pool = D.questions.filter(q => q.cbt);
    const banner = `<div class="mode-banner mode-cbt">${App.icon('cbt')}<div class="mb-text"><h1>CBT Mode</h1>
      <p>Exam simulation: timed, one question at a time, no answers until you submit. Your score and a full review appear at the end.</p></div></div>`;

    if (args[0] === 'review' && args[1]) {
      const att = S.getCbtAttempts().find(a => String(a.id) === args[1]);
      if (att) return results(att, true);
    }
    const active = S.getActiveExam();
    if (active) return resumePrompt(active);
    setup();

    /* ---------------- Setup ---------------- */
    function setup() {
      const byTopic = D.topics.map(t => ({ id: t.id, label: t.number + '. ' + t.title, n: pool.filter(q => q.topic === t.id).length }))
        .concat([{ id: 'unclassified', label: 'Unclassified', n: pool.filter(q => q.topic === 'unclassified').length }])
        .filter(x => x.n > 0);
      el.innerHTML = banner + `
        <div class="card">
          <h2>Set up your examination</h2>
          <div class="notice info" style="margin-bottom:14px">The question bank has <strong>${pool.length}</strong> objective questions suitable for CBT (all from the 2016/2017 paper – the other papers are theory only). Questions with unreadable options or no verifiable answer are left out. Answers were worked out independently because no official key was provided.</div>
          <div class="field"><label>Practice type</label>
            <div class="btn-row" id="presetRow">
              <button class="btn btn-sm" data-p="one">One topic</button>
              <button class="btn btn-sm" data-p="sel">Selected topics</button>
              <button class="btn btn-sm" data-p="all">Whole course</button>
              <button class="btn btn-sm" data-p="rand">Random 20</button>
            </div></div>
          <div class="field"><label>Topics included</label><div class="check-grid" id="topicChecks">
            ${byTopic.map(t => `<label class="check"><input type="checkbox" value="${t.id}" checked> ${UI.esc(t.label)} <span class="count">${t.n}</span></label>`).join('')}
          </div></div>
          <div class="grid grid-3">
            <div class="field"><label for="cN">Number of questions</label><input type="number" id="cN" min="1"></div>
            <div class="field"><label for="cMin">Time allowed (minutes)</label><input type="number" id="cMin" min="1" max="300"></div>
            <div class="field"><label>&nbsp;</label>
              <label class="check" style="margin-bottom:6px"><input type="checkbox" id="cShuffleQ" checked> Randomise question order</label>
              <label class="check"><input type="checkbox" id="cShuffleO" checked> Randomise answer options</label></div>
          </div>
          <p class="muted small" id="cInfo"></p>
          <button class="btn btn-cbt" id="cStart">${App.icon('clock')} Start examination</button>
        </div>`;
      const $ = id => document.getElementById(id);
      const checks = () => [...el.querySelectorAll('#topicChecks input')];
      const available = () => pool.filter(q => checks().some(c => c.checked && c.value === q.topic));
      const sync = (setN) => {
        const n = available().length;
        $('cN').max = n;
        if (setN || +$('cN').value > n || !+$('cN').value) $('cN').value = n;
        if (setN || !+$('cMin').value) $('cMin').value = Math.max(1, Math.ceil(+$('cN').value * 1));
        $('cInfo').textContent = n + ' question' + (n === 1 ? '' : 's') + ' available from the selected topics. Suggested time: about 1 minute per question.';
        $('cStart').disabled = !n || +$('cN').value < 1;
      };
      checks().forEach(c => c.addEventListener('change', () => sync(true)));
      $('cN').addEventListener('input', () => { $('cMin').value = Math.max(1, Math.ceil(+$('cN').value || 1)); sync(false); });
      $('cMin').addEventListener('input', () => sync(false));
      $('presetRow').addEventListener('click', e => {
        const b = e.target.closest('[data-p]'); if (!b) return;
        const p = b.dataset.p;
        if (p === 'all' || p === 'rand') checks().forEach(c => c.checked = true);
        if (p === 'one') { const first = checks().find(c => c.checked) || checks()[0]; checks().forEach(c => c.checked = c === first); UI.toast('Tick the one topic you want'); }
        if (p === 'sel') { checks().forEach(c => c.checked = false); UI.toast('Tick the topics you want'); }
        sync(true);
        if (p === 'rand') { $('cN').value = Math.min(20, available().length); $('cMin').value = Math.min(20, available().length); $('cShuffleQ').checked = true; sync(false); }
      });
      sync(true);
      $('cStart').addEventListener('click', () => {
        let qs = available();
        const n = Math.min(Math.max(1, Math.floor(+$('cN').value || 1)), qs.length);
        qs = $('cShuffleQ').checked ? UI.shuffle(qs).slice(0, n) : qs.slice(0, n);
        const order = {};
        qs.forEach(q => {
          const keys = q.options.map(o => o.key);
          const fixed = q.options.some(o => FIXED.test(o.text));
          order[q.id] = ($('cShuffleO').checked && !fixed) ? UI.shuffle(keys) : keys;
        });
        const mins = Math.max(1, Math.min(300, Math.floor(+$('cMin').value || n)));
        const exam = {
          id: Date.now(), qids: qs.map(q => q.id), order, answers: {}, flagged: {}, current: 0,
          start: Date.now(), end: Date.now() + mins * 60000, duration: mins * 60,
          topics: checks().filter(c => c.checked).map(c => c.value)
        };
        S.setActiveExam(exam);
        examView(exam);
      });
    }

    function resumePrompt(exam) {
      const left = Math.round((exam.end - Date.now()) / 1000);
      if (left <= 0) { UI.toast('Time ran out – your exam was submitted'); return submit(exam); }
      el.innerHTML = banner + `<div class="card"><h2>You have an examination in progress</h2>
        <p>${exam.qids.length} questions · ${Object.keys(exam.answers).length} answered · <strong>${UI.fmtTime(left)}</strong> remaining. The timer kept running while you were away.</p>
        <div class="btn-row"><button class="btn btn-cbt" id="resBtn">Resume examination</button><button class="btn btn-danger" id="subBtn">Submit now</button></div></div>`;
      document.getElementById('resBtn').addEventListener('click', () => examView(exam));
      document.getElementById('subBtn').addEventListener('click', async () => {
        if (await UI.confirm('Submit examination?', 'Your answers so far will be marked.', 'Submit')) submit(exam);
      });
    }

    /* ---------------- Exam ---------------- */
    function examView(exam) {
      let timer = null;
      const save = () => S.setActiveExam(exam);
      App.cleanup = () => { if (timer) clearInterval(timer); };

      function draw() {
        const q = D.questionById[exam.qids[exam.current]];
        const order = exam.order[q.id];
        const answered = Object.keys(exam.answers).length;
        el.innerHTML = `
          <div class="cbt-top">
            <div><div class="cbt-title">IFT 211 – CBT Practice Examination</div><div class="cbt-sub">Question ${exam.current + 1} of ${exam.qids.length} · ${answered} answered · ${exam.qids.length - answered} unanswered</div></div>
            <div class="timer" id="timer">--:--</div>
          </div>
          <div class="cbt-exam">
            <div class="card">
              <div class="q-meta"><span class="badge badge-cbt">Question ${exam.current + 1}</span><span class="spacer"></span>
                <button class="btn btn-sm ${exam.flagged[q.id] ? 'btn-primary' : ''}" id="flagBtn">${App.icon('flag')} ${exam.flagged[q.id] ? 'Flagged' : 'Flag for review'}</button></div>
              <div class="q-text md">${D.renderMarkdown(q.question)}</div>
              ${q.image ? `<img class="q-img" src="${q.image}" alt="Figure for this question">` : ''}
              <ul class="opt-list">${order.map((k, i) => {
                const o = q.options.find(x => x.key === k);
                return `<li><button class="opt ${exam.answers[q.id] === k ? 'selected' : ''}" data-key="${k}"><span class="ok">${LETTERS[i]}</span><span>${UI.esc(o.text)}</span></button></li>`;
              }).join('')}</ul>
              ${exam.answers[q.id] ? '<button class="btn btn-sm btn-ghost" id="clearBtn">Clear my answer</button>' : ''}
              <div class="btn-row" style="justify-content:space-between;margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                <button class="btn" id="prevBtn" ${exam.current === 0 ? 'disabled' : ''}>${App.icon('left')} Previous</button>
                <button class="btn btn-primary" id="nextBtn" ${exam.current === exam.qids.length - 1 ? 'disabled' : ''}>Next ${App.icon('right')}</button>
              </div>
            </div>
            <div class="card">
              <h3>Question navigator</h3>
              <div class="q-nav-grid">${exam.qids.map((id, i) => `<button class="${exam.answers[id] ? 'answered' : ''} ${i === exam.current ? 'current' : ''} ${exam.flagged[id] ? 'flagged' : ''}" data-i="${i}" aria-label="Question ${i + 1}${exam.answers[id] ? ', answered' : ', unanswered'}">${i + 1}</button>`).join('')}</div>
              <div class="legend"><span><i class="a"></i>Answered</span><span><i></i>Unanswered</span><span>⚑ Flagged</span></div>
              <button class="btn btn-cbt" id="submitBtn" style="width:100%;margin-top:16px">Submit examination</button>
            </div>
          </div>`;
        const $ = id => document.getElementById(id);
        el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => { exam.answers[q.id] = b.dataset.key; save(); draw(); }));
        if ($('clearBtn')) $('clearBtn').addEventListener('click', () => { delete exam.answers[q.id]; save(); draw(); });
        $('flagBtn').addEventListener('click', () => { if (exam.flagged[q.id]) delete exam.flagged[q.id]; else exam.flagged[q.id] = true; save(); draw(); });
        $('prevBtn').addEventListener('click', () => { exam.current--; save(); draw(); });
        $('nextBtn').addEventListener('click', () => { exam.current++; save(); draw(); });
        el.querySelectorAll('.q-nav-grid button').forEach(b => b.addEventListener('click', () => { exam.current = +b.dataset.i; save(); draw(); }));
        $('submitBtn').addEventListener('click', async () => {
          const un = exam.qids.length - Object.keys(exam.answers).length;
          const ok = await UI.confirm('Submit examination?', un ? 'You still have ' + un + ' unanswered question' + (un === 1 ? '' : 's') + '. Once submitted you cannot change your answers.' : 'Once submitted you cannot change your answers.', 'Submit');
          if (ok) { clearInterval(timer); submit(exam); }
        });
        tick();
      }

      function tick() {
        const left = (exam.end - Date.now()) / 1000;
        const t = document.getElementById('timer');
        if (t) { t.textContent = UI.fmtTime(left); t.classList.toggle('low', left <= 60); }
        if (left <= 0) { clearInterval(timer); UI.toast('Time is up – examination submitted automatically'); submit(exam); }
      }
      draw();
      timer = setInterval(tick, 250);
    }

    /* ---------------- Marking ---------------- */
    function submit(exam) {
      if (App.cleanup) { App.cleanup(); App.cleanup = null; }
      S.setActiveExam(null);
      const used = Math.min(exam.duration, Math.round((Date.now() - exam.start) / 1000));
      const review = exam.qids.map(id => ({ id, pick: exam.answers[id] || null, order: exam.order[id] }));
      const correct = review.filter(r => r.pick && r.pick === D.questionById[r.id].answer).length;
      const answered = review.filter(r => r.pick).length;
      const perTopic = {};
      review.forEach(r => {
        const t = D.questionById[r.id].topic;
        perTopic[t] = perTopic[t] || { total: 0, correct: 0 };
        perTopic[t].total++;
        if (r.pick === D.questionById[r.id].answer) perTopic[t].correct++;
      });
      const att = {
        id: exam.id, date: Date.now(), total: review.length, answered, correct,
        wrong: answered - correct, unanswered: review.length - answered,
        percent: UI.pct(correct, review.length), timeUsed: used, timeAllowed: exam.duration,
        autoSubmitted: Date.now() >= exam.end, perTopic, review
      };
      S.addCbtAttempt(att);
      results(att, false);
    }

    /* ---------------- Results & review ---------------- */
    function results(att, fromHistory) {
      const pct = att.percent;
      const summary = pct >= 70 ? 'Excellent – you are well prepared on these topics.'
        : pct >= 50 ? 'Good pass. Review the questions you missed and the weaker topics below.'
        : pct >= 40 ? 'Borderline. Revisit the notes for the weaker topics, then try again.'
        : 'Needs more work. Study the related notes in Study Mode before your next attempt.';
      const topicRows = Object.keys(att.perTopic).map(t => ({ t, ...att.perTopic[t], p: UI.pct(att.perTopic[t].correct, att.perTopic[t].total) }))
        .sort((a, b) => a.p - b.p);
      el.innerHTML = banner + `
        <div class="card">
          <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center">
            <div><h2 style="margin:0">${fromHistory ? 'Past attempt' : 'Examination submitted'}${att.autoSubmitted ? ' <span class="badge badge-warning">auto-submitted at time-out</span>' : ''}</h2>
              <p class="muted" style="margin:4px 0 0">${UI.fmtDate(att.date)}</p></div>
            <div style="text-align:right"><div class="result-score" style="color:${pct >= 50 ? 'var(--success)' : 'var(--danger)'}">${pct}%</div><div class="muted small">Score: ${att.correct} / ${att.total}</div></div>
          </div>
          <div class="grid grid-4" style="margin-top:18px">
            ${box('Total questions', att.total)}${box('Answered', att.answered)}${box('Correct', att.correct)}${box('Incorrect', att.wrong)}
            ${box('Unanswered', att.unanswered)}${box('Final score', att.correct + ' / ' + att.total)}${box('Percentage', pct + '%')}${box('Time used', UI.fmtTime(att.timeUsed) + ' of ' + UI.fmtTime(att.timeAllowed))}
          </div>
          <div class="notice ${pct >= 50 ? 'info' : ''}" style="margin-top:16px"><strong>Performance summary:</strong> ${summary}</div>
          <h3 style="margin-top:18px">Score by topic</h3>
          <table class="data"><thead><tr><th>Topic</th><th>Correct</th><th>%</th><th></th></tr></thead><tbody>
            ${topicRows.map(r => `<tr><td>${UI.esc(D.topicLabel(r.t))}</td><td>${r.correct} / ${r.total}</td><td>${r.p}%</td><td>${r.t !== 'unclassified' ? `<a href="#/notes/${r.t}">Notes</a>` : ''}</td></tr>`).join('')}
          </tbody></table>
          <div class="btn-row" style="margin-top:16px"><a class="btn btn-cbt" href="#/cbt" id="newExam">New examination</a><a class="btn" href="#/progress">All attempts</a><a class="btn btn-study" href="#/study">Study Mode</a></div>
        </div>
        <h2 style="margin:24px 0 10px">Review</h2>
        <p class="muted small">${UI.esc(D.answerKeyNote)}</p>
        ${att.review.map((r, i) => {
          const q = D.questionById[r.id];
          if (!q) return '';
          const status = !r.pick ? 'blank' : r.pick === q.answer ? 'correct' : 'wrong';
          const letterOf = k => LETTERS[r.order.indexOf(k)];
          const textOf = k => (q.options.find(o => o.key === k) || {}).text;
          return `<div class="q-card review-item r-${status}">
            <div class="q-meta"><span class="badge">Question ${i + 1}</span>${UI.paperBadge(q)}<span class="badge">Original Q${UI.esc(q.number)}</span>
              <span class="badge ${status === 'correct' ? 'badge-success' : status === 'wrong' ? 'badge-danger' : 'badge-warning'}">${status === 'correct' ? 'Correct' : status === 'wrong' ? 'Incorrect' : 'Not answered'}</span></div>
            <div class="q-text md">${D.renderMarkdown(q.question)}</div>
            ${q.image ? `<img class="q-img" src="${q.image}" alt="Figure">` : ''}
            <ul class="q-options">${r.order.map((k, j) => `<li class="${k === q.answer ? 'correct' : ''}"><span class="key">${LETTERS[j]}.</span><span>${UI.esc(textOf(k))}${k === r.pick ? ' <span class="badge">' + (k === q.answer ? 'your answer ✓' : 'your answer ✗') + '</span>' : ''}</span></li>`).join('')}</ul>
            <p><strong>Your answer:</strong> ${r.pick ? letterOf(r.pick) + '. ' + UI.esc(textOf(r.pick)) : '—'} &nbsp; <strong>Correct answer:</strong> ${letterOf(q.answer)}. ${UI.esc(textOf(q.answer))}</p>
            <details><summary class="small" style="cursor:pointer">Explanation</summary><div class="answer-box"><div class="answer-status">${UI.answerBadge(q)}</div><div class="md">${D.renderMarkdown(q.explanation)}</div>
              ${q.othersWrong ? `<div class="md"><p><strong>Why the other options are wrong:</strong></p>${D.renderMarkdown(q.othersWrong)}</div>` : ''}
              ${q.note ? `<p class="q-note">${UI.esc(q.note)}</p>` : ''}</div></details>
          </div>`;
        }).join('')}`;
      const n = document.getElementById('newExam');
      if (n) n.addEventListener('click', e => { if (location.hash === '#/cbt') { e.preventDefault(); App.Nav.render(); } });
      window.scrollTo(0, 0);
      function box(l, v) { return `<div class="card" style="padding:14px"><div class="stat"><span class="num" style="font-size:22px">${v}</span><span class="lbl">${l}</span></div></div>`; }
    }
  };
})();
