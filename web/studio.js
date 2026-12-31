import { generate, equationText } from './generator.js';

const byId = id => document.getElementById(id);
const sheets = byId('sheets');
let current;
let answerKey = false;
let page = 0;

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function buildSheet(problems, start, pageNumber, total) {
  const sheet = byId('sheet-template').content.firstElementChild.cloneNode(true);
  sheet.classList.toggle('answers', answerKey);
  sheet.querySelector('h3').textContent = current.title + (answerKey ? ' — Answer key' : '');
  sheet.querySelector('.page-number').textContent = 'Page ' + pageNumber + ' of ' + total;
  sheet.querySelector('.student').hidden = answerKey;
  sheet.querySelector('.instructions').textContent = answerKey
    ? 'Solutions are given as ordered pairs (x, y).'
    : 'Solve each system by substitution. Show your work.';
  sheet.querySelector('.seed-record').textContent = 'Seed ' + current.seed;
  const list = sheet.querySelector('ol');
  list.start = start + 1;
  for (const [offset, problem] of problems.entries()) {
    const item = document.createElement('li');
    const number = element('span', String(start + offset + 1).padStart(2, '0'), 'number');
    number.setAttribute('aria-hidden', 'true');
    item.append(number);
    if (answerKey) {
      item.append(element('span', '(' + problem.solution.join(', ').replaceAll('-', '−') + ')', 'pair'));
    } else {
      const system = document.createElement('div');
      system.className = 'system';
      for (const equation of problem.equations) system.append(element('div', equationText(equation)));
      item.append(system);
    }
    list.append(item);
  }
  return sheet;
}

function showPage() {
  Array.from(sheets.children).forEach((sheet, index) => sheet.classList.toggle('visible', page === index));
  byId('position').textContent = (page + 1) + ' / ' + sheets.childElementCount;
  byId('prev').disabled = page === 0;
  byId('next').disabled = page + 1 === sheets.childElementCount;
  byId('status').textContent = (answerKey ? 'Answer key' : 'Worksheet') + ', ' + current.problems.length +
    ' problems, page ' + (page + 1) + ' of ' + sheets.childElementCount + ', seed ' + current.seed + '.';
}

function render() {
  const size = answerKey ? 36 : 6;
  const total = Math.ceil(current.problems.length / size);
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < total; i++) {
    const start = i * size;
    fragment.append(buildSheet(current.problems.slice(start, start + size), start, i + 1, total));
  }
  sheets.replaceChildren(fragment);
  byId('worksheet').setAttribute('aria-pressed', String(!answerKey));
  byId('key').setAttribute('aria-pressed', String(answerKey));
  page = 0;
  showPage();
}

function createWorksheet() {
  const seed = byId('seed').value.trim() || String(crypto.getRandomValues(new Uint32Array(1))[0]);
  current = {
    title: byId('title').value.trim() || 'Systems of Equations',
    seed,
    problems: generate(byId('count').valueAsNumber, byId('difficulty').value, seed),
  };
  document.body.dataset.paper = byId('paper').value;
  answerKey = false;
  render();
}

byId('settings').addEventListener('submit', event => { event.preventDefault(); createWorksheet(); });
byId('worksheet').addEventListener('click', () => { answerKey = false; render(); });
byId('key').addEventListener('click', () => { answerKey = true; render(); });
byId('prev').addEventListener('click', () => { page--; showPage(); });
byId('next').addEventListener('click', () => { page++; showPage(); });
byId('print').addEventListener('click', () => window.print());
byId('theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark';
});
createWorksheet();
