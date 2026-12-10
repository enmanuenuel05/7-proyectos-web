const ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const shiftRange = document.getElementById('shiftRange');
const shiftVal = document.getElementById('shiftVal');
const encodeMode = document.getElementById('encodeMode');
const decodeMode = document.getElementById('decodeMode');
const copyBtn = document.getElementById('copyBtn');

let isDecoding = false;

function transformText() {
  const shift = Number(shiftRange.value) * (isDecoding ? -1 : 1);
  shiftVal.textContent = shiftRange.value;
  const text = inputText.value;
  let result = '';

  for (const char of text) {
    const upper = char.toUpperCase();
    const idx = ALPHABET.indexOf(upper);
    if (idx === -1) {
      result += char;
    } else {
      const newIdx = (idx + shift + ALPHABET.length * 10) % ALPHABET.length;
      const mapped = ALPHABET[newIdx];
      result += char === upper ? mapped : mapped.toLowerCase();
    }
  }
  outputText.value = result;
}

encodeMode.addEventListener('click', () => {
  isDecoding = false;
  encodeMode.classList.add('active');
  decodeMode.classList.remove('active');
  transformText();
});

decodeMode.addEventListener('click', () => {
  isDecoding = true;
  decodeMode.classList.add('active');
  encodeMode.classList.remove('active');
  transformText();
});

inputText.addEventListener('input', transformText);
shiftRange.addEventListener('input', transformText);
copyBtn.addEventListener('click', () => {
  if (!outputText.value) return;
  navigator.clipboard.writeText(outputText.value);
  copyBtn.textContent = '¡Copiado al portapapeles!';
  setTimeout(() => copyBtn.textContent = 'Copiar resultado', 1500);
});