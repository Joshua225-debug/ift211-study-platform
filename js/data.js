/* ==========================================================================
   data.js – loads the course content from /data and prepares it.
   - course-outline.json : official topics, in order
   - notes/*.md          : one Markdown file per topic; each "## Title {#id}"
                           heading starts a new section (a page in the Notes)
   - textbook/*.md       : same format – the Mano & Ciletti textbook notes
                           (Dr. Fasina's PDF), shown in the Textbook section
   - questions.json      : past questions
   - important-points.json
   ========================================================================== */
window.App = window.App || {};
(function () {
  const D = {
    course: null, topics: [], sections: [], sectionById: {}, topicById: {},
    questions: [], questionById: {}, papers: {}, answerKeyNote: '', points: {},
    tbSections: [], tbById: {}   // textbook (Mano & Ciletti) sections
  };

  async function getJSON(url) {
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error('Could not load ' + url + ' (' + r.status + ')');
    return r.json();
  }
  async function getText(url) {
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error('Could not load ' + url + ' (' + r.status + ')');
    return r.text();
  }

  /* Split a topic's Markdown into sections at each level-2 heading. */
  function splitSections(topic, md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let cur = null;
    const re = /^##\s+(.+?)\s*(?:\{#([\w-]+)\})?\s*$/;
    for (const line of lines) {
      const m = line.match(re);
      if (m) {
        if (cur) out.push(cur);
        const title = m[1].trim();
        const id = m[2] || (topic.id + '-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
        cur = { id, title, topicId: topic.id, md: '' };
      } else if (cur) {
        cur.md += line + '\n';
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  /* Plain text version of Markdown, used for searching. */
  function plain(md) {
    return md.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[!(\w+)\]/g, ' ')
      .replace(/[#>*_`|]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  D.load = async function () {
    const [outline, qdata, points] = await Promise.all([
      getJSON('data/course-outline.json'),
      getJSON('data/questions.json'),
      getJSON('data/important-points.json')
    ]);
    D.course = outline.course;
    D.topics = outline.topics;
    D.topics.forEach(t => { D.topicById[t.id] = t; });
    const [mds, tbs] = await Promise.all([
      Promise.all(D.topics.map(t => getText(t.file))),
      Promise.all(D.topics.map(t => t.textbookFile ? getText(t.textbookFile) : ''))
    ]);
    D.topics.forEach((t, i) => {
      t.sections = splitSections(t, mds[i]);
      t.sections.forEach(s => {
        s.text = plain(s.md);
        D.sections.push(s);
        D.sectionById[s.id] = s;
      });
      t.tbSections = splitSections(t, tbs[i]);
      t.tbSections.forEach(s => {
        s.book = true;
        s.text = plain(s.md);
        D.tbSections.push(s);
        D.tbById[s.id] = s;
        D.sectionById[s.id] = s; // so bookmarks and "recent" work for both
      });
    });
    D.papers = qdata.papers;
    D.answerKeyNote = qdata.answerKeyNote;
    D.questions = qdata.questions;
    D.questions.forEach(q => { D.questionById[q.id] = q; });
    D.points = points;
  };

  /* Helpers */
  D.topicLabel = function (topicId) {
    if (topicId === 'unclassified') return 'Unclassified Questions';
    const t = D.topicById[topicId];
    return t ? t.number + '. ' + t.title : topicId;
  };
  D.questionsForTopic = function (topicId) { return D.questions.filter(q => q.topic === topicId); };
  D.sectionIndex = function (id) { return D.sections.findIndex(s => s.id === id); };
  /* Link to a section in the Notes or in the Textbook, whichever it belongs to. */
  D.sectionHref = function (s) { return '#/' + (s.book ? 'textbook' : 'notes') + '/' + s.topicId + '/' + s.id; };
  D.paperLabel = function (pid) { const p = D.papers[pid]; return p ? p.year + (pid === 'test' ? ' (class test)' : '') : pid; };
  D.paperShort = function (pid) {
    const p = D.papers[pid];
    if (!p) return pid;
    if (pid === 'test') return 'CSC 313 Test';
    if (pid === '2026') return 'IFT 211 · ' + p.year;
    return 'CSC303 · ' + p.year;
  };

  /* ---- Markdown rendering ---- */
  const CALLOUTS = {
    def: ['Definition', 'book'], exam: ['Exam point', 'target'], example: ['Example', 'pen'],
    note: ['Note', 'info'], source: ['Source of this section', 'layers'],
    extra: ['Extra explanation – not from the uploaded materials', 'alert'],
    warning: ['Missing material', 'alert'],
    important: ['Important', 'alert']
  };
  if (window.marked) marked.setOptions({ gfm: true, breaks: false });

  /* ---- LaTeX maths (KaTeX) ----
     Maths is taken out BEFORE marked runs, because marked would otherwise eat the
     backslashes in \[ \] and treat _ as italics. Supported delimiters:
       display:  $$ ... $$   or   \[ ... \]
       inline:   \( ... \)   or   $ ... $   (on one line; a lone $ sign is left alone)
     Code blocks and `inline code` are never touched. */
  const MATH_RE = [
    [/\$\$([\s\S]+?)\$\$/g, true],
    [/\\\[([\s\S]+?)\\\]/g, true],
    [/\\\(([\s\S]+?)\\\)/g, false],
    [/(?<![\\$\w*])\$(?=[^\s*),.$])([^$\n]+?)(?<=[^\s*(,$])\$(?![\d$*\w])/g, false]
  ];
  function protectMath(md) {
    const store = [];
    const parts = md.split(/(```[\s\S]*?```|`[^`\n]*`)/);
    for (let i = 0; i < parts.length; i += 2) {
      for (const [re, display] of MATH_RE) {
        parts[i] = parts[i].replace(re, (whole, tex) => {
          store.push({ tex: tex.trim(), display, whole });
          return 'KXMATH' + (store.length - 1) + 'XK';
        });
      }
    }
    return { md: parts.join(''), store };
  }
  function restoreMath(html, store) {
    return html.replace(/KXMATH(\d+)XK/g, (m, i) => {
      const item = store[+i];
      if (!item) return m;
      if (window.katex) {
        try { return katex.renderToString(item.tex, { displayMode: item.display, throwOnError: false, output: 'html' }); }
        catch (e) { /* fall through to plain text */ }
      }
      return '<code>' + item.whole.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</code>';
    });
  }

  D.renderMarkdown = function (md) {
    const pm = protectMath(md || '');
    const html = restoreMath(window.marked ? marked.parse(pm.md) : pm.md, pm.store);
    const box = document.createElement('div');
    box.innerHTML = html;
    // Callouts: blockquotes that start with [!type]
    box.querySelectorAll('blockquote').forEach(bq => {
      const first = bq.firstElementChild;
      if (!first) return;
      const m = first.innerHTML.match(/^\s*\[!(\w+)\]\s*/);
      if (!m || !CALLOUTS[m[1]]) return;
      const type = m[1];
      first.innerHTML = first.innerHTML.replace(m[0], '');
      const div = document.createElement('div');
      div.className = 'callout callout-' + type;
      div.innerHTML = '<div class="callout-label">' + App.icon(CALLOUTS[type][1]) + CALLOUTS[type][0] + '</div>' + bq.innerHTML;
      bq.replaceWith(div);
    });
    // Wrap tables so wide ones scroll on phones
    box.querySelectorAll('table').forEach(t => {
      const w = document.createElement('div'); w.className = 'table-wrap';
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });
    // Images: lazy load + alt text as caption tooltip
    box.querySelectorAll('img').forEach(img => { img.loading = 'lazy'; if (!img.title) img.title = img.alt || ''; });
    return box.innerHTML;
  };

  App.Data = D;
})();
