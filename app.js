// Page behavior: reads the form, shows the guide and the separate test, and renders LaTeX with KaTeX.

const MATH_OPTIONS = {
  delimiters: [
    { left: "$$", right: "$$", display: true },
    { left: "$", right: "$", display: false },
  ],
  throwOnError: false,
};

const SECTION_ICONS = {
  "Basics": "🌱",
  "Key ideas": "🔑",
  "Worked examples": "✏️",
  "Theory and proofs": "📐",
  "Theory and evidence": "🔬",
  "Theory and analysis": "🧠",
  "Theory and derivations": "📐",
  "Common mistakes": "⚠️",
  "Quick reference": "📌",
  "Your starting point": "📍",
};

const form = document.getElementById("topic-form");
const topicInput = document.getElementById("topic");
const knownWrap = document.getElementById("known-wrap");
const knownInput = document.getElementById("known");
const message = document.getElementById("message");
const guideView = document.getElementById("guide-view");
const testView = document.getElementById("test-view");
const readingBar = document.getElementById("reading-bar");

let activeSectionUpdate = () => {};

function renderMath(element) {
  if (typeof renderMathInElement === "function") renderMathInElement(element, MATH_OPTIONS);
}

// Adds text to `parent`: **bold** becomes <strong>, `code` becomes <code> and fenced blocks
// become <pre>. Uses text nodes only, so nothing in the text is ever treated as HTML.
function addText(parent, text) {
  for (const piece of parseRichText(text)) {
    if (piece.type === "text") {
      parent.appendChild(document.createTextNode(piece.text));
    } else if (piece.type === "block") {
      const pre = document.createElement("pre");
      pre.tabIndex = 0;
      pre.setAttribute("aria-label", "Code example");
      const code = document.createElement("code");
      code.textContent = piece.text;
      pre.appendChild(code);
      parent.appendChild(pre);
    } else if (piece.type === "bold") {
      const strong = document.createElement("strong");
      for (const child of piece.children) {
        if (child.type === "code") {
          const code = document.createElement("code");
          code.textContent = child.text;
          strong.appendChild(code);
        } else {
          strong.appendChild(document.createTextNode(child.text));
        }
      }
      parent.appendChild(strong);
    } else {
      const code = document.createElement("code");
      code.textContent = piece.text;
      parent.appendChild(code);
    }
  }
}

// A paragraph for ordinary text, or a plain container for a code block (a <pre> cannot sit in a <p>).
function makeParagraph(block) {
  const element = document.createElement(block.startsWith("```") ? "div" : "p");
  if (block.startsWith("$$")) element.className = "display-math";
  return element;
}

function makeButton(label, onClick, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  if (className) button.className = className;
  button.addEventListener("click", onClick);
  return button;
}

// Shows one screen: the form with the guide ("study"), or the test on its own ("test").
function showScreen(name) {
  form.hidden = name === "test";
  guideView.hidden = name !== "study";
  testView.hidden = name !== "test";
  window.scrollTo({ top: 0 });
  updateReadingBar();
}

// The bar across the top shows how far through the guide you have read.
function updateReadingBar() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = guideView.hidden || scrollable <= 0 ? 0 : window.scrollY / scrollable;
  readingBar.style.width = `${Math.min(100, Math.round(fraction * 100))}%`;
}

function reviewSection(heading) {
  showScreen("study");
  const section = document.getElementById(sectionId(heading));
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  section.classList.remove("flash");
  void section.offsetWidth; // restart the highlight animation
  section.classList.add("flash");
}

// Shown when a topic has no built-in guide and the AI is not available.
function showNoGuide(text) {
  const close = suggestTopics(text, TOPICS);
  guideView.replaceChildren();
  testView.replaceChildren();
  showMessage(
    close.length
      ? `No built-in guide for "${text}". Closest topics:`
      : `No built-in guide for "${text}". Open "Browse all topics" below the box to see what is available.`,
    close,
  );
}

function showMessage(text, suggestions = []) {
  message.replaceChildren(document.createTextNode(text));
  for (const topic of suggestions) {
    message.appendChild(makeButton(topic.title, () => {
      topicInput.value = topic.title;
      form.requestSubmit();
    }));
  }
  message.hidden = false;
}

function renderSection(section) {
  const card = document.createElement("div");
  card.className = "card guide-section";
  card.id = sectionId(section.heading);
  const heading = document.createElement("h2");
  const icon = document.createElement("span");
  icon.className = "icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = SECTION_ICONS[section.heading] || "";
  heading.append(icon, document.createTextNode(section.heading));
  card.appendChild(heading);

  let list = null;
  if (section.list) {
    list = document.createElement("ul");
    card.appendChild(list);
  }
  for (const block of section.blocks) {
    if (list) {
      const item = document.createElement("li");
      addText(item, block);
      list.appendChild(item);
    } else {
      const paragraph = makeParagraph(block);
      addText(paragraph, block);
      card.appendChild(paragraph);
    }
  }
  for (const figure of section.figures || []) card.appendChild(renderFigure(figure));
  return card;
}

// A diagram: the SVG is parsed into real elements, with its caption underneath.
function renderFigure(figure) {
  const wrapper = document.createElement("figure");
  wrapper.className = "figure";
  const parsed = new DOMParser().parseFromString(figure.svg, "image/svg+xml").documentElement;
  wrapper.appendChild(document.importNode(parsed, true));
  const caption = document.createElement("figcaption");
  caption.textContent = figure.caption;
  wrapper.appendChild(caption);
  return wrapper;
}

// Builds the end-of-test summary: the score for each guide section, with a review link
// for any section that had a miss.
function renderSummary(questions, results) {
  const summary = document.createElement("div");
  summary.className = "card";
  const total = results.filter(Boolean).length;
  const score = document.createElement("p");
  score.className = "summary-score";
  score.textContent = `${total} / ${questions.length}`;
  const verdict = document.createElement("p");
  const share = total / questions.length;
  verdict.textContent = share === 1 ? "All correct. Nice work." : share >= 0.7 ? "Solid. Review the sections below to close the gaps." : "Not there yet. Review the sections below, then try again.";
  summary.append(score, verdict);

  const sections = [...new Set(questions.map((question) => question.section))];
  for (const name of sections) {
    const indexes = questions.map((question, index) => (question.section === name ? index : -1)).filter((index) => index >= 0);
    const right = indexes.filter((index) => results[index]).length;
    const row = document.createElement("div");
    row.className = "summary-row";
    const top = document.createElement("div");
    top.className = "row-top";
    top.appendChild(document.createTextNode(`${SECTION_ICONS[name] || ""} ${name}: ${right} of ${indexes.length}`));
    if (right < indexes.length) top.appendChild(makeButton(`Review "${name}"`, () => reviewSection(name), "link-button"));
    const bar = document.createElement("div");
    bar.className = right / indexes.length < 0.5 ? "bar low" : "bar";
    const fill = document.createElement("span");
    fill.style.width = `${Math.round((right / indexes.length) * 100)}%`;
    bar.appendChild(fill);
    row.append(top, bar);
    summary.appendChild(row);
  }
  return summary;
}

// A free-response question: the student writes an answer in the box, then opens the panel to
// compare it with the reference answer. Not scored, and what they type stays on this page.
function renderOpenQuestion(question) {
  const card = document.createElement("div");
  card.className = "card question open-question";

  const tag = document.createElement("div");
  tag.className = "section-tag";
  tag.appendChild(document.createTextNode("Free response, not scored. From: "));
  tag.appendChild(makeButton(question.section, () => reviewSection(question.section), "link-button"));

  const prompt = document.createElement("div");
  prompt.className = "q-text";
  addText(prompt, question.q);

  const box = document.createElement("textarea");
  box.rows = 5;
  box.placeholder = "Write your own answer here first (it is not saved or sent anywhere).";
  box.setAttribute("aria-label", "Your answer");

  const details = document.createElement("details");
  details.className = "open-answer";
  const summary = document.createElement("summary");
  summary.textContent = "Reveal the answer to compare";
  const body = document.createElement("div");
  for (const block of question.answer) {
    const paragraph = makeParagraph(block);
    addText(paragraph, block);
    body.appendChild(paragraph);
  }
  body.appendChild(makeButton(`Review "${question.section}"`, () => reviewSection(question.section), "link-button"));
  details.append(summary, body);

  card.append(tag, prompt, box, details);
  return card;
}

function renderTest(allQuestions, guide) {
  const questions = allQuestions.filter((question) => question.kind !== "open");
  const results = new Array(questions.length).fill(null);
  const wrap = document.createElement("div");

  const toolbar = document.createElement("div");
  toolbar.className = "toolbar";
  const title = document.createElement("h2");
  title.textContent = `Test: ${guide.title}`;
  toolbar.append(title, makeButton("Back to the guide", () => showScreen("study"), "secondary"));
  wrap.appendChild(toolbar);

  const progress = document.createElement("p");
  progress.id = "progress";
  const track = document.createElement("div");
  track.className = "progress-track";
  const fill = document.createElement("div");
  fill.className = "progress-fill";
  track.appendChild(fill);
  wrap.append(progress, track);
  const summarySlot = document.createElement("div");

  const updateProgress = () => {
    const answered = results.filter((result) => result !== null).length;
    progress.textContent = `Answered ${answered} of ${questions.length}`;
    fill.style.width = `${Math.round((answered / questions.length) * 100)}%`;
    if (answered === questions.length) {
      summarySlot.replaceChildren(renderSummary(questions, results));
      renderMath(summarySlot);
    }
  };

  let number = -1;
  allQuestions.forEach((question) => {
    if (question.kind === "open") {
      wrap.appendChild(renderOpenQuestion(question));
      return;
    }
    number += 1;
    const questionNumber = number;
    const card = document.createElement("div");
    card.className = "card question";

    const tag = document.createElement("div");
    tag.className = "section-tag";
    tag.appendChild(document.createTextNode("From: "));
    tag.appendChild(makeButton(question.section, () => reviewSection(question.section), "link-button"));
    card.appendChild(tag);

    const text = document.createElement("div");
    text.className = "q-text";
    addText(text, `${questionNumber + 1}. ${question.q}`);
    card.appendChild(text);

    const choices = document.createElement("div");
    choices.className = "choices";
    const buttons = question.choices.map((choice) => {
      const button = document.createElement("button");
      button.type = "button";
      addText(button, choice);
      choices.appendChild(button);
      return button;
    });
    card.appendChild(choices);

    const explain = document.createElement("div");
    explain.className = "explain";
    explain.hidden = true;
    card.appendChild(explain);

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        buttons.forEach((other) => { other.disabled = true; });
        buttons[question.answer].classList.add("correct");
        const right = index === question.answer;
        if (!right) button.classList.add("wrong");
        results[questionNumber] = right;
        explain.className = right ? "explain right" : "explain miss";
        const verdict = document.createElement("strong");
        verdict.textContent = right ? "Correct." : "Not quite.";
        explain.replaceChildren(verdict, document.createTextNode(` ${question.why} `));
        explain.appendChild(makeButton(`Review "${question.section}"`, () => reviewSection(question.section), "link-button"));
        explain.hidden = false;
        renderMath(explain);
        updateProgress();
      });
    });
    wrap.appendChild(card);
  });

  wrap.appendChild(summarySlot);
  updateProgress();
  return wrap;
}

// A sticky row of section chips: tap one to jump there; the one you are reading is highlighted.
function renderNav(guide) {
  const nav = document.createElement("nav");
  nav.className = "guide-nav";
  nav.setAttribute("aria-label", "Guide sections");
  for (const section of guide.sections) {
    const chip = makeButton(section.heading, () => reviewSection(section.heading), "chip");
    chip.dataset.section = sectionId(section.heading);
    nav.appendChild(chip);
  }
  return nav;
}

function trackActiveSection(nav) {
  const update = () => {
    let active = null;
    for (const chip of nav.children) {
      const section = document.getElementById(chip.dataset.section);
      if (section && section.getBoundingClientRect().top <= 120) active = chip;
    }
    for (const chip of nav.children) chip.classList.toggle("active", chip === active);
  };
  activeSectionUpdate = update;
  update();
}

function showGuide(guide, questions, generated, stage = "", review = "") {
  const level = guide.level;
  const detail = guide.detail;
  const takeTest = () => showScreen("test");

  const title = document.createElement("h2");
  title.className = "guide-title";
  title.textContent = guide.title;
  const tag = document.createElement("div");
  tag.className = "level-tag";
  tag.textContent = `${stage ? stage + " · " : ""}Level: ${LEVELS[level]} · Detail: ${DETAILS[detail]}`;
  const aiNote = document.createElement("p");
  aiNote.className = "ai-note";
  aiNote.hidden = !generated;
  aiNote.textContent = "Written by AI. It can contain mistakes, so check anything important against your textbook or notes.";

  const reviewNote = document.createElement("p");
  reviewNote.className = "ai-note";
  reviewNote.hidden = !review;
  reviewNote.textContent = review;

  const toolbar = document.createElement("div");
  toolbar.className = "toolbar";
  toolbar.append(title, makeButton("Take the test", takeTest, "secondary"));

  // Lets the reader change the detail right here, without scrolling back up to the form.
  const otherDetail = detail === "concise" ? "thorough" : "concise";
  const switchDetail = makeButton(`Switch to the ${DETAILS[otherDetail].toLowerCase()} guide`, () => {
    form.elements.detail.value = otherDetail;
    form.requestSubmit();
  }, "secondary");
  switchDetail.hidden = generated;

  const callToAction = document.createElement("div");
  callToAction.className = "card cta";
  const prompt = document.createElement("h2");
  prompt.textContent = "Ready to test yourself?";
  const note = document.createElement("p");
  const openCount = questions.filter((question) => question.kind === "open").length;
  note.textContent = `${questions.length - openCount} questions, each tied to a section above${openCount ? `, plus ${openCount} free-response questions to write out yourself` : ""}.`;
  callToAction.append(prompt, note, makeButton("Take the test", takeTest));

  const nav = renderNav(guide);
  guideView.replaceChildren(toolbar, tag, switchDetail, aiNote, reviewNote, nav, ...guide.sections.map(renderSection), callToAction);
  trackActiveSection(nav);
  testView.replaceChildren(renderTest(questions, guide));
  renderMath(guideView);
  renderMath(testView);
  showScreen("study");
  title.scrollIntoView({ behavior: "smooth", block: "start" });
}

form.addEventListener("change", () => {
  knownWrap.hidden = form.elements.level.value !== "some";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.hidden = true;
  const text = topicInput.value.trim();
  if (!text) {
    showMessage("Enter a topic, e.g. \"derivatives\".");
    topicInput.focus();
    return;
  }
  const level = form.elements.level.value;
  const detail = form.elements.detail.value;
  const topic = findTopic(text, TOPICS);
  if (topic) {
    const guide = buildGuide(topic, level, knownInput.value, detail);
    showGuide(guide, buildTest(topic, guide), false, topic.stage, topic.review || "");
  } else {
    generateGuide(text, level, knownInput.value, detail);
  }
});

// Asks the local server to have the AI write a guide for a topic with no built-in guide.
async function generateGuide(text, level, known, detail) {
  const submit = form.querySelector("button[type=submit]");
  const label = submit.textContent;
  submit.disabled = true;
  submit.textContent = detail === "thorough" ? "Writing your thorough guide (this can take a minute or two)..." : "Writing your guide (this can take up to a minute)...";
  try {
    const response = await fetch("/api/guide", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: text, level, known, detail }),
    });
    const data = await response.json().catch(() => ({}));
    // A static host (no server behind /api) answers 404 or 405: treat it like having no AI key.
    if (data.error === "no_key" || response.status === 404 || response.status === 405) {
      showNoGuide(text);
      return;
    }
    if (!response.ok) {
      showMessage(data.message || data.error || "Something went wrong. Try again.");
      return;
    }
    const result = guideFromGenerated(data, level, known, detail);
    showGuide(result.guide, result.questions, true);
  } catch (error) {
    showNoGuide(text);
  } finally {
    submit.disabled = false;
    submit.textContent = label;
  }
}

for (const chip of document.querySelectorAll(".chips .chip")) {
  chip.addEventListener("click", () => {
    topicInput.value = chip.dataset.topic;
    form.requestSubmit();
  });
}

window.addEventListener("scroll", () => {
  updateReadingBar();
  activeSectionUpdate();
}, { passive: true });

// Autocomplete for the topic box. The browsable map of disciplines lives in explorer.js.
const topicList = document.getElementById("topic-list");
const browseCount = document.getElementById("browse-count");
browseCount.textContent = String(TOPICS.length);
for (const topic of TOPICS) {
  const option = document.createElement("option");
  option.value = topic.title;
  topicList.appendChild(option);
}
