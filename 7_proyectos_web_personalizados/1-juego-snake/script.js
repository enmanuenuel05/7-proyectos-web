const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayMsg = document.getElementById('overlayMsg');
const startBtn = document.getElementById('startBtn');
const speedSelect = document.getElementById('speedSelect');

const GRID = 20;
const TILE = canvas.width / GRID;
let snake, dir, nextDir, food, score, loopId;
let highScore = Number(localStorage.getItem('snake_high_score')) || 0;
highScoreEl.textContent = highScore;

function initGame() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = score;
  spawnFood();
  overlay.classList.add('hidden');
  clearInterval(loopId);
  loopId = setInterval(update, Number(speedSelect.value));
}

function spawnFood() {
  do {
    food = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
  } while (snake.some(seg => seg.x === food.x && seg.y === food.y));
}

function update() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID ||
      snake.some(seg => seg.x === head.x && seg.y === head.y)) {
    return gameOver();
  }

  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreEl.textContent = score;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('snake_high_score', highScore);
      highScoreEl.textContent = highScore;
    }
    spawnFood();
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Comida
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(food.x * TILE + TILE / 2, food.y * TILE + TILE / 2, TILE / 2.3, 0, Math.PI * 2);
  ctx.fill();

  // Serpiente
  snake.forEach((seg, idx) => {
    ctx.fillStyle = idx === 0 ? '#22d3ee' : '#0284c7';
    ctx.fillRect(seg.x * TILE + 1, seg.y * TILE + 1, TILE - 2, TILE - 2);
  });
}

function gameOver() {
  clearInterval(loopId);
  overlayTitle.textContent = '¡Juego Terminado!';
  overlayMsg.textContent = `Puntuación final: ${score}`;
  startBtn.textContent = 'Jugar de nuevo';
  overlay.classList.remove('hidden');
}

function setDirection(d) {
  if (d === 'UP' && dir.y === 0) nextDir = { x: 0, y: -1 };
  if (d === 'DOWN' && dir.y === 0) nextDir = { x: 0, y: 1 };
  if (d === 'LEFT' && dir.x === 0) nextDir = { x: -1, y: 0 };
  if (d === 'RIGHT' && dir.x === 0) nextDir = { x: 1, y: 0 };
}

document.addEventListener('keydown', e => {
  const map = { ArrowUp: 'UP', w: 'UP', W: 'UP', ArrowDown: 'DOWN', s: 'DOWN', S: 'DOWN', ArrowLeft: 'LEFT', a: 'LEFT', A: 'LEFT', ArrowRight: 'RIGHT', d: 'RIGHT', D: 'RIGHT' };
  if (map[e.key]) setDirection(map[e.key]);
});
document.querySelectorAll('.mobile-controls button').forEach(btn => {
  btn.addEventListener('click', () => setDirection(btn.dataset.dir));
});
startBtn.addEventListener('click', initGame);
draw();