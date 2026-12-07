const LEVELS = {
  '1x1': [[2, 9], [2, 9]],
  '1x19': [[2, 9], [11, 19]],
  '1x11': [[2, 9], [11, 99]],
  '11x11': [[11, 99], [11, 99]],
};
const MAX_DIGITS = 4;
const FLASH_MS = 100;

const menu = document.getElementById('menu');
const game = document.getElementById('game');
const exampleEl = document.getElementById('example');
const answerEl = document.getElementById('answer');
const correctEl = document.getElementById('correct');
const wrongEl = document.getElementById('wrong');

let level;
let a, b;
let input = '';
let correct = 0;
let wrong = 0;
let locked = false;

function rand([min, max]) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function nextExample() {
  const [ra, rb] = LEVELS[level];
  a = rand(ra);
  b = rand(rb);
  if (Math.random() < 0.5) [a, b] = [b, a];
  exampleEl.textContent = `${a} × ${b}`;
  input = '';
  answerEl.textContent = '';
}

function check() {
  if (!input) return;
  const ok = Number(input) === a * b;
  if (ok) correct++; else wrong++;
  correctEl.textContent = correct;
  wrongEl.textContent = wrong;
  answerEl.classList.add(ok ? 'ok' : 'bad');
  locked = true;
  setTimeout(() => {
    answerEl.classList.remove('ok', 'bad');
    locked = false;
    nextExample();
  }, FLASH_MS);
}

menu.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-level]');
  if (!btn) return;
  level = btn.dataset.level;
  menu.hidden = true;
  game.hidden = false;
  nextExample();
});

game.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-key]');
  if (!btn || locked) return;
  const key = btn.dataset.key;
  if (key === 'enter') {
    check();
  } else if (key === 'back') {
    input = input.slice(0, -1);
  } else if (input.length < MAX_DIGITS) {
    input += key;
  }
  answerEl.textContent = input;
});
