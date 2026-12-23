# IFT 211 Digital Logic Design – Personal Exam Prep Website

A static study website built from my IFT 211 (UNILAG, 2025/2026) course materials. It has:

- **Dashboard** – course overview, progress, recent topics and recent CBT results
- **Course Outline** – the 14 official topics in their original order, plus a report on the uploaded materials (what was found, what was missing, duplicates)
- **Notes** – detailed notes for every outline topic, split into sections, with search, bookmarks, previous/next navigation and "mark as studied"
- **Textbook (Mano)** – a separate section for the PDF Dr. Fasina teaches from: M. Morris Mano & Michael D. Ciletti, _Digital Design_, 5th ed. Detailed notes for each outline topic, in the book's own order (every subsection, worked example and table), with book section and PDF page numbers. HDL/Verilog sections are left out. Each Notes page links to the matching Textbook pages and back.
- **Past Questions** – 135 questions from 6 papers, organised by outline topic and section, with filters for topic, subtopic, paper/year, type and keyword
- **Study Mode** – one question at a time; answers and explanations appear only after _Check answer_ (MCQ) or _Show worked solution_ (theory); previous/next/retry
- **CBT Mode** – timed exam: choose one topic, several topics, the whole course or a random 20; countdown timer, question navigator, flagging, auto-submit at zero, full results and review
- **Important Points** – quick-revision definitions, formulas and exam tips per topic
- **Bookmarks** and **Progress** – saved notes/questions, topics studied, study sessions, CBT history with a score chart
- **Dark mode**, mobile layout, and offline use after the first visit

> **About the answers:** no official answer keys or marking schemes were in the uploaded materials. Every answer is labelled _"Worked out independently – not from an official key"_ or _"No verified answer"_. Where the scan was unreadable or an answer could not be determined, the site says so instead of guessing.

## Technologies

Plain **HTML, CSS and vanilla JavaScript**. Course content is stored as **JSON** and **Markdown** files. No frameworks, no build step, no backend, no accounts. The only third-party file is a local copy of the small `marked` Markdown parser (`js/vendor/marked.min.js`, MIT licence). Bookmarks, progress and exam history are saved in the browser's **localStorage**.

## Folder structure

```
ift211-study-platform/
├── index.html                 page shell (sidebar + content area)
├── sw.js                      offline cache (service worker)
├── README.md
├── css/style.css              all styling (light + dark themes)
├── js/
│   ├── app.js                 starts the app
│   ├── data.js                loads JSON/Markdown, splits notes into sections, renders Markdown
│   ├── navigation.js          sidebar, router (#/notes/t2/...), theme toggle, mobile menu
│   ├── storage.js             all localStorage reads/writes
│   ├── ui.js                  helpers (dialogs, toasts, formatting)
│   ├── icons.js               inline SVG icons
│   ├── dashboard.js  outline.js  notes.js  questions.js
│   ├── study-mode.js  cbt-mode.js  points.js  bookmarks.js  progress.js
│   └── vendor/marked.min.js
├── data/
│   ├── course-outline.json    course info + the 14 topics (order, title, notes file, textbook file, coverage)
│   ├── notes/01-…md … 14-…md  one Markdown file per topic (lecture materials)
│   ├── textbook/01-…md … 14-…md  one Markdown file per topic (Mano & Ciletti textbook)
│   ├── questions.json         past papers + questions + answers
│   └── important-points.json
└── assets/
    ├── images/notes/          diagrams from the lecture notes (and two drawn SVGs)
    ├── images/questions/      figures cropped from the past-question scans
    └── icons/favicon.svg
```

## Run it locally

Browsers block a page opened straight from disk (`file://…`) from reading its data files, so use a tiny local server:

```bash
cd ift211-study-platform
python -m http.server 8000      # or: python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to Netlify

1. Unzip the download.
2. Go to <https://app.netlify.com/drop> (or _Sites → Add new site → Deploy manually_).
3. Drag the **`ift211-study-platform`** folder onto the page.

No build command, no publish settings and no environment variables are needed – the folder itself is the site.

## How the notes are organised

Each topic in `data/course-outline.json` points to one Markdown file in `data/notes/`. Inside that file, **every level-2 heading becomes one section (one page)**:

```markdown
## Binary Codes: Gray Code {#t2-gray}
```

The text in `{#…}` is the section's permanent id (used by bookmarks, progress and questions). Special boxes are written as quote blocks that start with a tag:

| Tag            | Shows as                                              |
| -------------- | ----------------------------------------------------- |
| `> [!def]`     | Definition                                            |
| `> [!exam]`    | Exam point                                            |
| `> [!example]` | Example                                               |
| `> [!note]`    | Note                                                  |
| `> [!source]`  | Where this section's content came from                |
| `> [!extra]`   | Extra explanation not found in the uploaded materials |
| `> [!warning]` | Missing material                                      |

The **Textbook** section works the same way: each topic's `textbookFile` in `data/course-outline.json` points to a Markdown file in `data/textbook/`, and its headings use ids such as `{#m5-4}` (Mano section 5.4). Each textbook section starts with a `> [!source]` box giving the book section, book page and PDF page. Section ids must be unique across _both_ folders, because bookmarks share one list.

Tables, lists, bold text, code blocks and images (`![caption](assets/images/notes/file.png)`) use normal Markdown.

## Add or edit topics

- **Edit notes:** open the topic's `.md` file and edit the text. Keep each section heading's `{#id}` unchanged so bookmarks and question links keep working.
- **Add a section:** add a new `## Title {#unique-id}` heading where you want it.
- **Edit the textbook notes:** open the topic's file in `data/textbook/` – same rules as the notes.
- **Add a topic:** create a new `.md` file in `data/notes/` (and optionally one in `data/textbook/`), then add an entry to the `topics` array in `data/course-outline.json` (`id`, `number`, `title`, `file`, `textbookFile`, `textbookSections`, `coverage` = `full`/`partial`/`none`, `materials`). Topics appear in the order of that array.

## Add new past questions

Add an object to the `questions` array in `data/questions.json`. Example MCQ:

```json
{
  "id": "2027-q1",
  "paper": "2027",
  "number": "1",
  "topic": "t4",
  "section": "t4-derived-gates",
  "type": "mcq",
  "marks": null,
  "question": "The NAND gate output is 0 when the inputs are ____",
  "image": null,
  "options": [
    { "key": "a", "text": "00" },
    { "key": "b", "text": "01" },
    { "key": "c", "text": "11" }
  ],
  "answer": "c",
  "answerStatus": "official",
  "explanation": "A NAND gate outputs 0 only when all inputs are 1.",
  "othersWrong": "",
  "cbt": true,
  "note": ""
}
```

- `paper` must match a key in the `papers` object at the top of the file (add a new paper there with its title, date, course, year, file and instruction).
- `topic` is `t1`–`t14`, or `unclassified` if it does not fit the outline. `section` is a section id from the notes (or `null`).
- `type` is `mcq` or `theory` (theory questions have an empty `options` list).
- `image` is a path such as `assets/images/questions/fig.jpg` (or `null`).
- Question and explanation text can use Markdown (tables, bold, lists).
- `cbt: true` puts an MCQ into CBT Mode – only do this when `answer` is set.

## Update answer keys and explanations

For any question, set:

- `answer` – the correct option key (`"a"`, `"b"`, …) for MCQs
- `answerStatus` – `"official"` (from a lecturer's key/marking scheme), `"inferred"` (worked out yourself), or `"none"`
- `explanation` – why the answer is correct (Markdown)
- `othersWrong` – optional: why the other options are wrong
- `note` – optional warning (e.g. "scan unclear")

If you get an official answer key later, change `answerStatus` to `"official"` and the site will show the green _Official answer key_ label.

## Offline use and updates

After the first visit the service worker (`sw.js`) caches the site so it opens without internet. It always tries the network first, so edits appear on the next online visit. If an old version seems stuck, change `CACHE_VERSION` in `sw.js` (e.g. `ift211-v2`) and redeploy.

## Your data

Progress, bookmarks and exam history live only in your browser on that device (localStorage). Clearing browser data, or _Progress → Reset all my data_, removes them.

## Writing maths (LaTeX)

Notes can contain LaTeX, rendered by KaTeX (bundled in `js/vendor/katex`, works offline):

| Type                        | Write                      | Example                 |
| --------------------------- | -------------------------- | ----------------------- |
| Display (own line, centred) | `\[ ... \]` or `$$ ... $$` | `\[ 0111_2 = 7_{10} \]` |
| Inline (inside a sentence)  | `\( ... \)` or `$ ... $`   | `\(F = \overline{A}B\)` |

A lone `$` sign (e.g. "special symbols such as $") stays as normal text, and anything inside `code` is never touched.
After editing notes, bump `CACHE_VERSION` in `sw.js` so browsers fetch the new files.
Last updated via GitHub and Vercel: 23 December 2026
