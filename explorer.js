// The "browse by discipline" panel: pick a discipline, then a level, then open a field to see its
// concepts. Concepts with a guide open it; the rest are marked "coming soon".

const explorer = document.getElementById("explorer");
const explorerState = { subject: null, level: null };
let explorerNote = null; // the line under the fields that explains "coming soon" concepts

function openTopic(topic) {
  topicInput.value = topic.title;
  form.requestSubmit();
}

// How many concepts in a list of fields already have a guide, and how many there are.
function countGuides(fields) {
  let ready = 0;
  let total = 0;
  for (const field of fields) {
    for (const concept of field.concepts) {
      total += 1;
      if (conceptEntry(concept).id) ready += 1;
    }
  }
  return { ready, total };
}

function renderConcept(concept) {
  const { title, id } = conceptEntry(concept);
  const item = document.createElement("li");
  const topic = id && TOPICS.find((candidate) => candidate.id === id);
  if (topic) {
    item.appendChild(makeButton(title, () => openTopic(topic), "concept ready"));
  } else {
    const label = makeButton("", () => {
      explorerNote.textContent = `"${title}" is not written yet. Concepts with a solid blue border already have a guide.`;
      explorerNote.classList.add("alert");
    }, "concept soon");
    label.append(document.createTextNode(title), Object.assign(document.createElement("small"), { textContent: "coming soon" }));
    item.appendChild(label);
  }
  return item;
}

function renderField(field) {
  const details = document.createElement("details");
  details.className = "field";
  const summary = document.createElement("summary");
  const { ready, total } = countGuides([field]);
  summary.append(document.createTextNode(field.field), Object.assign(document.createElement("small"), { textContent: `${ready} of ${total} guides` }));
  const list = document.createElement("ul");
  list.className = "concepts";
  field.concepts.forEach((concept) => list.appendChild(renderConcept(concept)));
  details.append(summary, list);
  return details;
}

function renderExplorer() {
  const subjects = [...groupBySubject(TOPICS).keys()];
  if (!explorerState.subject) explorerState.subject = subjects.includes("Mathematics") ? "Mathematics" : subjects[0];
  const levels = buildDiscipline(explorerState.subject, TOPICS);
  if (!levels.some((entry) => entry.level === explorerState.level)) explorerState.level = levels[0].level;

  const subjectRow = document.createElement("div");
  subjectRow.className = "chips";
  subjectRow.setAttribute("aria-label", "Disciplines");
  for (const subject of subjects) {
    const chip = makeButton(subject, () => { explorerState.subject = subject; renderExplorer(); }, "chip");
    chip.setAttribute("aria-pressed", String(subject === explorerState.subject));
    subjectRow.appendChild(chip);
  }

  const levelRow = document.createElement("div");
  levelRow.className = "level-row";
  levelRow.setAttribute("aria-label", "Levels");
  for (const entry of levels) {
    const { ready, total } = countGuides(entry.fields);
    const button = makeButton("", () => { explorerState.level = entry.level; renderExplorer(); }, "level-panel");
    button.setAttribute("aria-pressed", String(entry.level === explorerState.level));
    button.append(Object.assign(document.createElement("strong"), { textContent: entry.level }), Object.assign(document.createElement("small"), { textContent: `${entry.fields.length} fields · ${ready} of ${total} guides` }));
    levelRow.appendChild(button);
  }

  explorerNote = document.createElement("p");
  explorerNote.className = "explorer-note";
  explorerNote.setAttribute("role", "status");
  explorerNote.textContent = "Concepts with a solid blue border have a guide. The dashed ones are coming soon.";

  const current = levels.find((entry) => entry.level === explorerState.level);
  const fields = document.createElement("div");
  fields.className = "fields";
  current.fields.forEach((field) => fields.appendChild(renderField(field)));

  explorer.replaceChildren(subjectRow, levelRow, fields, explorerNote);
}

renderExplorer();
