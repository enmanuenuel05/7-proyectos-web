const paletteEl = document.getElementById('palette');
const generateBtn = document.getElementById('generateBtn');
const toast = document.getElementById('toast');

let colors = Array.from({ length: 5 }, () => ({ hex: randomHex(), locked: false }));

function randomHex() {
  return '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0').toUpperCase();
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1300);
}

function renderPalette() {
  paletteEl.innerHTML = '';
  colors.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'swatch';
    div.style.background = item.hex;
    div.innerHTML = `
      <button class="lock-btn">${item.locked ? '🔒 Bloqueado' : '🔓 Libre'}</button>
      <button class="hex-btn">${item.hex}</button>
    `;
    div.querySelector('.lock-btn').addEventListener('click', () => {
      colors[idx].locked = !colors[idx].locked;
      renderPalette();
    });
    div.querySelector('.hex-btn').addEventListener('click', () => {
      navigator.clipboard.writeText(item.hex);
      showToast(`Copiado: ${item.hex}`);
    });
    paletteEl.appendChild(div);
  });
}

function generateNew() {
  colors = colors.map(c => c.locked ? c : { hex: randomHex(), locked: false });
  renderPalette();
}

generateBtn.addEventListener('click', generateNew);
document.addEventListener('keydown', e => {
  if (e.code === 'Space') { e.preventDefault(); generateNew(); }
});

renderPalette();