const UNITS = [
  'zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem',
  'osiem', 'dziewięć', 'dziesięć', 'jedenaście', 'dwanaście', 'trzynaście',
  'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście',
  'dziewiętnaście'
];

const TENS = {
  2: 'dwadzieścia', 3: 'trzydzieści', 4: 'czterdzieści',
  5: 'pięćdziesiąt', 6: 'sześćdziesiąt', 7: 'siedemdziesiąt',
  8: 'osiemdziesiąt', 9: 'dziewięćdziesiąt'
};

const HUNDREDS = {
  1: 'sto', 2: 'dwieście', 3: 'trzysta', 4: 'czterysta',
  5: 'pięćset', 6: 'sześćset', 7: 'siedemset', 8: 'osiemset',
  9: 'dziewięćset'
};

function threeDigitWords(n) {
  if (n === 0) return '';
  const parts = [];
  const hundreds = Math.floor(n / 100);
  if (hundreds > 0) parts.push(HUNDREDS[hundreds]);
  const rest = n % 100;
  if (rest >= 20) {
    parts.push(TENS[Math.floor(rest / 10)]);
    const unit = rest % 10;
    if (unit > 0) parts.push(UNITS[unit]);
  } else if (rest > 0) {
    parts.push(UNITS[rest]);
  }
  return parts.join(' ');
}

function thousandForm(n) {
  if (n === 1) return 'tysiąc';
  const last = n % 10;
  const lastTwo = n % 100;
  if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) {
    return 'tysiące';
  }
  return 'tysięcy';
}

function numberToPolishWords(n) {
  if (typeof n !== 'number' || !Number.isInteger(n)) {
    throw new TypeError('Oczekiwano liczby całkowitej');
  }
  if (n < -999999 || n > 999999) {
    throw new RangeError('Zakres obsługiwanych liczb to -999999..999999');
  }
  if (n === 0) return 'zero';
  const sign = n < 0 ? 'minus ' : '';
  n = Math.abs(n);
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  const parts = [];
  if (thousands > 0) {
    if (thousands === 1) {
      parts.push('tysiąc');
    } else {
      parts.push(threeDigitWords(thousands) + ' ' + thousandForm(thousands));
    }
  }
  if (rest > 0) parts.push(threeDigitWords(rest));
  return sign + parts.join(' ');
}

if (typeof document !== 'undefined' && document.getElementById('number-input')) {
  const input = document.getElementById('number-input');
  const result = document.getElementById('result');
  const copyButton = document.getElementById('copy-button');
  const defaultValue = result.textContent;
  let lastWords = '';

  function updateResult() {
    const raw = input.value.trim();
    if (raw === '') {
      lastWords = '';
      copyButton.disabled = true;
      result.textContent = defaultValue;
      result.classList.remove('error');
      return;
    }
    const value = Number(raw);
    if (!Number.isInteger(value)) {
      lastWords = '';
      copyButton.disabled = true;
      result.textContent = 'Podaj liczbę całkowitą.';
      result.classList.add('error');
      return;
    }
    if (value < -999999 || value > 999999) {
      lastWords = '';
      copyButton.disabled = true;
      result.textContent = 'Zakres obsługiwanych liczb to -999 999..999 999.';
      result.classList.add('error');
      return;
    }
    lastWords = numberToPolishWords(value);
    copyButton.disabled = false;
    result.textContent = lastWords;
    result.classList.remove('error');
  }

  copyButton.addEventListener('click', async () => {
    if (!lastWords) return;
    try {
      await navigator.clipboard.writeText(lastWords);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = lastWords;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    copyButton.textContent = 'Skopiowano ✓';
    setTimeout(function () {
      copyButton.textContent = 'Kopiuj';
    }, 2000);
  });

  input.addEventListener('input', updateResult);

  document.getElementById('form').addEventListener('submit', function (event) {
    event.preventDefault();
    updateResult();
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = numberToPolishWords;
}
