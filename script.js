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

const SCALES = [
  { value: 1000000000, singular: 'miliard', few: 'miliardy', many: 'miliardów' },
  { value: 1000000, singular: 'milion', few: 'miliony', many: 'milionów' },
  { value: 1000, singular: 'tysiąc', few: 'tysiące', many: 'tysięcy' }
];

function scaleForm(count, scale) {
  if (count === 1) return scale.singular;
  const last = count % 10;
  const lastTwo = count % 100;
  if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) {
    return scale.few;
  }
  return scale.many;
}

function numberToPolishWords(n) {
  if (typeof n !== 'number' || !Number.isInteger(n)) {
    throw new TypeError('Oczekiwano liczby całkowitej');
  }
  if (n < -999999999999 || n > 999999999999) {
    throw new RangeError('Zakres obsługiwanych liczb to -999999999999..999999999999');
  }
  if (n === 0) return 'zero';
  const sign = n < 0 ? 'minus ' : '';
  n = Math.abs(n);
  const parts = [];
  for (const scale of SCALES) {
    const count = Math.floor(n / scale.value);
    if (count > 0) {
      if (count === 1) {
        parts.push(scale.singular);
      } else {
        parts.push(threeDigitWords(count) + ' ' + scaleForm(count, scale));
      }
      n %= scale.value;
    }
  }
  if (n > 0) parts.push(threeDigitWords(n));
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
    if (value < -999999999999 || value > 999999999999) {
      lastWords = '';
      copyButton.disabled = true;
      result.textContent = 'Zakres obsługiwanych liczb to -999 999 999 999..999 999 999 999.';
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
