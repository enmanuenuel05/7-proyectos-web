const display = document.getElementById('display');
const toggleBtn = document.getElementById('toggleBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

let startTime = 0, elapsed = 0, timerId = null, running = false, lapCount = 0;

function formatTime(ms) {
  const totalCs = Math.floor(ms / 10);
  const cs = String(totalCs % 100).padStart(2, '0');
  const totalSec = Math.floor(totalCs / 100);
  const sec = String(totalSec % 60).padStart(2, '0');
  const min = String(Math.floor(totalSec / 60)).padStart(2, '0');
  return `${min}:${sec}.${cs}`;
}

function tick() {
  elapsed = Date.now() - startTime;
  display.textContent = formatTime(elapsed);
}

toggleBtn.addEventListener('click', () => {
  if (!running) {
    startTime = Date.now() - elapsed;
    timerId = setInterval(tick, 10);
    running = true;
    toggleBtn.textContent = 'Pausar';
    toggleBtn.className = 'pause';
    lapBtn.disabled = false;
  } else {
    clearInterval(timerId);
    running = false;
    toggleBtn.textContent = 'Reanudar';
    toggleBtn.className = 'primary';
    lapBtn.disabled = true;
  }
});

lapBtn.addEventListener('click', () => {
  if (!running) return;
  lapCount++;
  const li = document.createElement('li');
  li.innerHTML = `<span>Vuelta #${lapCount}</span><strong>${formatTime(elapsed)}</strong>`;
  lapsList.prepend(li);
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerId);
  running = false;
  elapsed = 0;
  lapCount = 0;
  display.textContent = '00:00.00';
  toggleBtn.textContent = 'Iniciar';
  toggleBtn.className = 'primary';
  lapBtn.disabled = true;
  lapsList.innerHTML = '';
});