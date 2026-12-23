/* outline.js – the official course outline and a report on the uploaded materials. */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  const COVERAGE = {
    full: ['badge-success', 'Covered by uploaded materials'],
    partial: ['badge-warning', 'Partly covered – textbook only'],
    none: ['badge-danger', 'No uploaded material']
  };

  App.Views.outline = function (el) {
    const D = App.Data, UI = App.UI;
    el.innerHTML = `
      <div class="page-head"><h1>Course Outline</h1>
        <p>${UI.esc(D.course.outlineTitle)} – the 14 topics exactly as listed in the official outline, in the same order. Notes, the Textbook section and past questions on this site all follow this structure.</p></div>
      <div class="notice info" style="margin-bottom:16px">${UI.esc(D.course.outlineSource)}</div>
      <div class="card">
        ${D.topics.map(t => {
          const qn = D.questionsForTopic(t.id).length;
          const cov = COVERAGE[t.coverage];
          return `<div class="outline-topic">
            <div class="topic-num">${t.number}</div>
            <div>
              <h3><a href="#/notes/${t.id}">${UI.esc(t.title)}</a></h3>
              <div class="muted small">${t.materials.map(UI.esc).join(' · ')}</div>
              <div class="section-links">${t.sections.map(s => `<a href="#/notes/${t.id}/${s.id}">${UI.esc(s.title)}</a>`).join('')}</div>
              <div class="muted small" style="margin-top:8px">${App.icon('book', '').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;color:var(--book)"')} Textbook (Mano & Ciletti)${t.textbookSections && t.textbookSections.length ? ' – sections ' + t.textbookSections.join(', ') : ' – not covered by the book'}:</div>
              <div class="section-links book">${t.tbSections.map(s => `<a href="#/textbook/${t.id}/${s.id}">${UI.esc(s.title)}</a>`).join('')}</div>
            </div>
            <div class="ot-side" style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
              <span class="badge ${cov[0]}">${cov[1]}</span>
              <a class="badge" href="#/questions?topic=${t.id}">${qn} past question${qn === 1 ? '' : 's'}</a>
            </div>
          </div>`;
        }).join('')}
      </div>

      <div class="card">
        <h2>Report on the uploaded materials</h2>
        <ul>
          <li><strong>Course outline:</strong> found twice (identical) in the SLIDES folder. It lists 14 topics with no subtopics.</li>
          <li><strong>Lecture slides/notes used:</strong> K-Map Lecture One (two copies), Dr. Alamu's <em>Boolean Algebra</em> and <em>Standard Boolean Expression Formats</em> slides, Combinational Logic Circuits Notes One–Three, IC Reference, and the Class 1 recording (Dr. E. Fasina, 98 minutes, viewed as screen frames – there is no transcript, so spoken explanations could not be captured).</li>
          <li><strong>Misleading file names:</strong> "06 - Lecture 05 - Synchronous Sequential Logic.pdf" actually contains the <em>Boolean Algebra</em> slides, and "07 - Lecture 06 - Registers and Counters.pdf" contains the <em>Standard Boolean Expression Formats</em> slides. They are used under the correct topics here.</li>
          <li><strong>Files listed in the ZIP's study guide but not present:</strong> "02 – Lecture 01 Binary Systems", "03 – Lecture 02 Boolean Algebra", "04 – Lecture 03 Gate-Level Minimization", "05 – Lecture 04 Combinational Logic", and the "March 2025 Exam" paper. Nothing on this site is based on them.</li>
          <li><strong>Topic notes (HTML/PDF):</strong> about 20 supplementary study notes (they do not appear to be the lecturer's own). They were used only as secondary sources. Some contain mistakes – for example an incorrect 2-to-1 MUX connection (pointed out in Topic 8) and a faulty algebraic "proof" in the <em>Analysis and Design of Digital Systems</em> note – so their worked answers were not copied.</li>
          <li><strong>Textbook:</strong> Mano &amp; Ciletti, <em>Digital Design</em> 5th ed. (uploaded twice) – the book Dr. Fasina teaches from. It has its own <a href="#/textbook">Textbook section</a> with detailed notes for each outline topic, in the book's order, with section and page numbers. In the Notes it is used to fill gaps, always labelled.</li>
          <li><strong>Past questions:</strong> 6 different papers after removing duplicates (many PDFs and photos were copies of the same pages): IFT 211 exam 2025/2026; CSC303 exams 2015/2016, 2016/2017, 2017/2018 (first page only) and 2018/2019; one CSC 313 class test. <strong>No official answer keys or marking schemes were found.</strong> Handwritten student answers on some scans were ignored.</li>
          <li><strong>Practice solutions docx</strong> ("21. CSC 313 PQ 18_19 practice") contains photos of a student's handwritten workings – not used as an answer key.</li>
          <li><strong>Not covered by any upload:</strong> Memory Hierarchy, Serial Protocol Basics, and lecture slides for Binary Operation Applications and Memory Organization. These topics have short notes clearly marked as extra explanation.</li>
          <li><strong>Other files:</strong> two documents only contain a YouTube playlist link (Neso Academy).</li>
        </ul>
      </div>`;
  };
})();
