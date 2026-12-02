// Pure logic for choosing a topic and assembling a review guide (no DOM access).

const DETAILS = {
  concise: "Concise",
  thorough: "Thorough",
};

const LEVELS = {
  new: "New",
  some: "Some knowledge",
  refresh: "Refresher",
};

// True if `keyword` appears in `text` as whole words, so "tan" does not match "entanglement".
function containsWord(text, keyword) {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text);
}

// Splits a short piece of text (such as the inside of **bold**) into plain text and `code`.
function parseInlineCode(text) {
  const pieces = [];
  let last = 0;
  for (const match of text.matchAll(/`([^`\n]+)`/g)) {
    if (match.index > last) pieces.push({ type: "text", text: text.slice(last, match.index) });
    pieces.push({ type: "code", text: match[1] });
    last = match.index + match[0].length;
  }
  if (last < text.length) pieces.push({ type: "text", text: text.slice(last) });
  return pieces;
}

// Splits guide text into the pieces the page draws: plain text, **bold**, `inline code`, and
// fenced code blocks (three backticks, a newline, the code, a newline, three backticks).
// Each piece is { type: "text" | "bold" | "code" | "block", text }; a bold piece also has
// `children` (text and code pieces), so code inside bold text is drawn as code.
function parseRichText(text) {
  const pieces = [];
  text.split(/```[a-z]*\n([\s\S]*?)\n?```/).forEach((part, index) => {
    if (index % 2 === 1) {
      pieces.push({ type: "block", text: part });
      return;
    }
    let last = 0;
    for (const match of part.matchAll(/`([^`\n]+)`|\*\*(.+?)\*\*/g)) {
      if (match.index > last) pieces.push({ type: "text", text: part.slice(last, match.index) });
      pieces.push(match[1] !== undefined ? { type: "code", text: match[1] } : { type: "bold", text: match[2], children: parseInlineCode(match[2]) });
      last = match.index + match[0].length;
    }
    if (last < part.length) pieces.push({ type: "text", text: part.slice(last) });
  });
  return pieces;
}

// Returns the topic whose keywords best match the text, or null if nothing matches. An exact
// keyword match wins, then keywords found inside the text (longer is better), then keywords
// that merely contain what was typed.
function findTopic(text, topics) {
  const query = text.trim().toLowerCase();
  if (query.length < 3) return null;
  let best = null;
  let bestScore = 0;
  for (const topic of topics) {
    let score = 0;
    for (const keyword of [...topic.keywords, topic.title.toLowerCase()]) {
      if (query === keyword) score += 1000;
      else if (containsWord(query, keyword)) score += keyword.length * 2;
      else if (query.length >= 4 && keyword.includes(query)) score += query.length;
    }
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}

// Builds the sections of a guide. A section is { heading, blocks, list } where `list`
// says whether the blocks are bullet items rather than paragraphs.
function buildGuide(topic, level, knownText = "", detail = "concise") {
  const sections = [];
  const known = knownText.trim();
  const thorough = detail === "thorough";
  // Thorough mode appends the topic's extra explanations to each section.
  const pick = (name) => (thorough ? [...topic[name], ...topic.deep[name]] : topic[name]);

  if (level === "new") {
    sections.push({ heading: "Basics", blocks: pick("intro") });
  }
  if (level === "some" && known) {
    sections.push({
      heading: "Your starting point",
      blocks: [`You know: ${known}. Skipping the basics.`],
    });
  }
  if (level !== "refresh") {
    sections.push({ heading: "Key ideas", blocks: pick("key") });
    sections.push({ heading: "Worked examples", blocks: pick("example") });
  }
  if (thorough) {
    sections.push({ heading: topic.theoryHeading || "Theory and proofs", blocks: [...topic.theory, ...topic.proofs] });
  }
  sections.push({ heading: "Common mistakes", blocks: pick("mistakes"), list: true });
  sections.push({ heading: "Quick reference", blocks: pick("formulas"), list: true });

  attachFigures(topic, sections, thorough);
  return { title: topic.title, level, detail, sections };
}

// Puts each of the topic's diagrams in the section it names, or in "Quick reference" when the
// guide has no such section (for example a refresher has no "Worked examples"). Figures marked
// `thoroughOnly` are skipped in concise guides.
function attachFigures(topic, sections, thorough) {
  const figures = (typeof FIGURES !== "undefined" && FIGURES[topic.id]) || [];
  for (const figure of figures) {
    if (figure.thoroughOnly && !thorough) continue;
    const target = sections.find((section) => section.heading === figure.section) || sections.find((section) => section.heading === "Quick reference");
    (target.figures = target.figures || []).push(figure);
  }
}

const QUESTIONS_PER_SECTION = 2;

// Turns a section heading into an element id, e.g. "Key ideas" -> "section-key-ideas".
function sectionId(heading) {
  return "section-" + heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const OPEN_QUESTIONS_PER_SECTION = 2;

// Free-response questions, written for each topic in the free-*.js files:
// FREE_RESPONSE[topicId] = [{ q, answer: [blocks] }, ...]. The student writes an answer, then
// reveals the reference answer to compare.
const FREE_RESPONSE = {};

// Shorthand for writing one free-response entry.
function fr(q, ...answer) {
  return { q, answer };
}

// The free-response questions a test shows for a theory section.
function buildOpenQuestions(topic, heading) {
  return (FREE_RESPONSE[topic.id] || []).slice(0, OPEN_QUESTIONS_PER_SECTION).map((item) => ({ kind: "open", section: heading, q: item.q, answer: item.answer }));
}

// Picks test questions only from sections that are in the guide, in guide order.
// Thorough guides prefer the thorough-only questions and add free-response questions after the
// multiple choice ones in the theory section. Each question keeps its section.
function buildTest(topic, guide) {
  const questions = [];
  const theoryHeading = topic.theoryHeading || "Theory and proofs";
  for (const section of guide.sections) {
    const candidates = topic.quiz.filter(
      (question) => question.section === section.heading && (guide.detail === "thorough" || !question.thorough),
    );
    if (guide.detail === "thorough") candidates.sort((a, b) => Number(!!b.thorough) - Number(!!a.thorough));
    questions.push(...candidates.slice(0, QUESTIONS_PER_SECTION).map(shuffleChoices));
    if (guide.detail === "thorough" && section.heading === theoryHeading) questions.push(...buildOpenQuestions(topic, section.heading));
  }
  return questions;
}

// A copy of the question with its choices in random order and `answer` pointing at the right one.
function shuffleChoices(question) {
  const order = question.choices.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...question, choices: order.map((index) => question.choices[index]), answer: order.indexOf(question.answer) };
}

// Turns an AI-written guide from the server into the same shape buildGuide/buildTest produce:
// { guide, questions }. Adds the "Your starting point" note for the "some" level.
function guideFromGenerated(data, level, knownText = "", detail = "concise") {
  const sections = [...data.sections];
  const known = knownText.trim();
  if (level === "some" && known) {
    sections.unshift({ heading: "Your starting point", blocks: [`You know: ${known}. Skipping the basics.`] });
  }
  return { guide: { title: data.title, level, detail, sections }, questions: data.quiz };
}

// Up to `limit` topics whose titles or keywords share a word with the text, best first.
function suggestTopics(text, topics, limit = 5) {
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 3);
  const scored = topics.map((topic) => {
    const haystack = [...topic.keywords, topic.title.toLowerCase()].join(" ");
    return { topic, score: words.filter((word) => haystack.includes(word)).length };
  });
  return scored.filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((entry) => entry.topic);
}

const STAGE_ORDER = ["High school", "Undergraduate", "Graduate", "Research"];

// Topics grouped by subject, in the order subjects first appear, and from high school to advanced
// within each subject.
function groupBySubject(topics) {
  const groups = new Map();
  for (const topic of topics) {
    if (!groups.has(topic.subject)) groups.set(topic.subject, []);
    groups.get(topic.subject).push(topic);
  }
  for (const group of groups.values()) group.sort((a, b) => STAGE_ORDER.indexOf(a.stage) - STAGE_ORDER.indexOf(b.stage));
  return groups;
}
