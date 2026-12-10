const WORDS = [
  { word: 'JAVASCRIPT', hint: 'Lenguaje de programación web por excelencia' },
  { word: 'NAVEGADOR', hint: 'Programa donde se ejecutan HTML y CSS' },
  { word: 'ALGORITMO', hint: 'Secuencia lógica de pasos para resolver un problema' },
  { word: 'VARIABLE', hint: 'Espacio en memoria para guardar un dato' },
  { word: 'COMPILADOR', hint: 'Traduce código fuente a código máquina' },
  { word: 'INTERFAZ', hint: 'Punto de interacción entre el usuario y el sistema' }
];

const canvas = document.getElementById('hangmanCanvas');
const ctx = canvas.getContext('2d');
const hintEl = document.getElementById('hint');
const wordDisplay = document.getElementById('wordDisplay');
const statusMsg = document.getElementById('statusMsg');
const keyboardEl = document.getElementById('keyboard');
const newGameBtn = document.getElementById('newGameBtn');

let secret = '', guessed = [], mistakes = 0, ended = false;

function drawHangman(step) {
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  if (step === 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Horca base
    ctx.beginPath();
    ctx.moveTo(20, 200); ctx.lineTo(140, 200);
    ctx.moveTo(50, 200); ctx.lineTo(50, 25);
    ctx.lineTo(140, 25); ctx.lineTo(140, 48);
    ctx.stroke();
  }
  ctx.strokeStyle = '#f43f5e';
  if (step === 1) { ctx.beginPath(); ctx.arc(140, 66, 18, 0, Math.PI * 2); ctx.stroke(); }
  if (step === 2) { ctx.beginPath(); ctx.moveTo(140, 84); ctx.lineTo(140, 140); ctx.stroke(); }
  if (step === 3) { ctx.beginPath(); ctx.moveTo(140, 98); ctx.lineTo(115, 122); ctx.stroke(); }
  if (step === 4) { ctx.beginPath(); ctx.moveTo(140, 98); ctx.lineTo(165, 122); ctx.stroke(); }
  if (step === 5) { ctx.beginPath(); ctx.moveTo(140, 140); ctx.lineTo(118, 175); ctx.stroke(); }
  if (step === 6) { ctx.beginPath(); ctx.moveTo(140, 140); ctx.lineTo(162, 175); ctx.stroke(); }
}

function startGame() {
  const item = WORDS[Math.floor(Math.random() * WORDS.length)];
  secret = item.word;
  hintEl.textContent = `Pista: ${item.hint}`;
  guessed = [];
  mistakes = 0;
  ended = false;
  statusMsg.textContent = '';
  drawHangman(0);
  renderWord();
  renderKeyboard();
}

function renderWord() {
  wordDisplay.textContent = secret.split('').map(l => guessed.includes(l) ? l : '_').join('');
  if (!wordDisplay.textContent.includes('_')) {
    statusMsg.textContent = '¡Ganaste! Palabra descubierta.';
    statusMsg.style.color = '#10b981';
    ended = true;
  }
}

function renderKeyboard() {
  keyboardEl.innerHTML = '';
  'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('').forEach(letter => {
    const btn = document.createElement('button');
    btn.textContent = letter;
    btn.disabled = guessed.includes(letter) || ended;
    btn.addEventListener('click', () => handleGuess(letter));
    keyboardEl.appendChild(btn);
  });
}

function handleGuess(letter) {
  if (ended || guessed.includes(letter)) return;
  guessed.push(letter);
  if (!secret.includes(letter)) {
    mistakes++;
    drawHangman(mistakes);
    if (mistakes >= 6) {
      ended = true;
      statusMsg.textContent = `Perdiste. La palabra era: ${secret}`;
      statusMsg.style.color = '#f43f5e';
    }
  }
  renderWord();
  renderKeyboard();
}

newGameBtn.addEventListener('click', startGame);
startGame();