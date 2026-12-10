const display = document.getElementById('display');
const historyEl = document.getElementById('history');
let expr = '';

function updateScreen() {
  display.textContent = expr || '0';
}

function appendValue(val) {
  const lastChar = expr.slice(-1);
  if ('+-*/%'.includes(val) && '+-*/%'.includes(lastChar)) {
    expr = expr.slice(0, -1) + val;
  } else {
    expr += val;
  }
  updateScreen();
}

function calculate() {
  if (!expr) return;
  try {
    if (!/^[0-9+\-*/%.() ]+$/.test(expr)) throw new Error('Invalid');
    const result = Function(`"use strict"; return (${expr})`)();
    if (!isFinite(result)) throw new Error('Math Error');
    historyEl.textContent = `${expr} =`;
    expr = String(Number(result.toFixed(8)));
    updateScreen();
  } catch {
    display.textContent = 'Error';
    expr = '';
  }
}

document.querySelectorAll('.keys button').forEach(btn => {
  btn.addEventListener('click', () => {
    const { val, action } = btn.dataset;
    if (action === 'clear') { expr = ''; historyEl.textContent = ''; updateScreen(); }
    else if (action === 'back') { expr = expr.slice(0, -1); updateScreen(); }
    else if (action === 'equals') { calculate(); }
    else if (val) { appendValue(val); }
  });
});

document.addEventListener('keydown', e => {
  if ('0123456789+-*/.%'.includes(e.key)) appendValue(e.key);
  else if (e.key === 'Enter') calculate();
  else if (e.key === 'Backspace') { expr = expr.slice(0, -1); updateScreen(); }
  else if (e.key === 'Escape') { expr = ''; historyEl.textContent = ''; updateScreen(); }
});