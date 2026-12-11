const assert = require('assert');
const numberToPolishWords = require('./script.js');

const cases = [
  [0, 'zero'],
  [1, 'jeden'],
  [2, 'dwa'],
  [9, 'dziewięć'],
  [10, 'dziesięć'],
  [11, 'jedenaście'],
  [12, 'dwanaście'],
  [13, 'trzynaście'],
  [14, 'czternaście'],
  [17, 'siedemnaście'],
  [19, 'dziewiętnaście'],
  [20, 'dwadzieścia'],
  [21, 'dwadzieścia jeden'],
  [30, 'trzydzieści'],
  [45, 'czterdzieści pięć'],
  [50, 'pięćdziesiąt'],
  [67, 'sześćdziesiąt siedem'],
  [99, 'dziewięćdziesiąt dziewięć'],
  [100, 'sto'],
  [101, 'sto jeden'],
  [110, 'sto dziesięć'],
  [200, 'dwieście'],
  [300, 'trzysta'],
  [400, 'czterysta'],
  [500, 'pięćset'],
  [999, 'dziewięćset dziewięćdziesiąt dziewięć'],
  [1000, 'tysiąc'],
  [1001, 'tysiąc jeden'],
  [2000, 'dwa tysiące'],
  [3000, 'trzy tysiące'],
  [5000, 'pięć tysięcy'],
  [12000, 'dwanaście tysięcy'],
  [21000, 'dwadzieścia jeden tysięcy'],
  [22000, 'dwadzieścia dwa tysiące'],
  [44000, 'czterdzieści cztery tysiące'],
  [112000, 'sto dwanaście tysięcy'],
  [125000, 'sto dwadzieścia pięć tysięcy'],
  [640000, 'sześćset czterdzieści tysięcy'],
  [111111, 'sto jedenaście tysięcy sto jedenaście'],
  [123456, 'sto dwadzieścia trzy tysiące czterysta pięćdziesiąt sześć'],
  [999999, 'dziewięćset dziewięćdziesiąt dziewięć tysięcy dziewięćset dziewięćdziesiąt dziewięć'],
  [1000000, 'milion'],
  [1000001, 'milion jeden'],
  [2000000, 'dwa miliony'],
  [2000002, 'dwa miliony dwa'],
  [5000000, 'pięć milionów'],
  [12000000, 'dwanaście milionów'],
  [21000000, 'dwadzieścia jeden milionów'],
  [22000000, 'dwadzieścia dwa miliony'],
  [123456789, 'sto dwadzieścia trzy miliony czterysta pięćdziesiąt sześć tysięcy siedemset osiemdziesiąt dziewięć'],
  [111111111, 'sto jedenaście milionów sto jedenaście tysięcy sto jedenaście'],
  [999999999, 'dziewięćset dziewięćdziesiąt dziewięć milionów dziewięćset dziewięćdziesiąt dziewięć tysięcy dziewięćset dziewięćdziesiąt dziewięć'],
  [1000000000, 'miliard'],
  [1000000001, 'miliard jeden'],
  [1001000000, 'miliard milion'],
  [2000000000, 'dwa miliardy'],
  [5000000000, 'pięć miliardów'],
  [12000000000, 'dwanaście miliardów'],
  [22000000000, 'dwadzieścia dwa miliardy'],
  [1000001000, 'miliard tysiąc'],
  [123456789012, 'sto dwadzieścia trzy miliardy czterysta pięćdziesiąt sześć milionów siedemset osiemdziesiąt dziewięć tysięcy dwanaście'],
  [999999999999, 'dziewięćset dziewięćdziesiąt dziewięć miliardów dziewięćset dziewięćdziesiąt dziewięć milionów dziewięćset dziewięćdziesiąt dziewięć tysięcy dziewięćset dziewięćdziesiąt dziewięć'],
  [-1, 'minus jeden'],
  [-20, 'minus dwadzieścia'],
  [-1000, 'minus tysiąc'],
  [-12345, 'minus dwanaście tysięcy trzysta czterdzieści pięć'],
  [-999999, 'minus dziewięćset dziewięćdziesiąt dziewięć tysięcy dziewięćset dziewięćdziesiąt dziewięć'],
  [-2000000, 'minus dwa miliony'],
  [-1000000000, 'minus miliard'],
  [-999999999999, 'minus dziewięćset dziewięćdziesiąt dziewięć miliardów dziewięćset dziewięćdziesiąt dziewięć milionów dziewięćset dziewięćdziesiąt dziewięć tysięcy dziewięćset dziewięćdziesiąt dziewięć']
];

[1000000000000, -1000000000000].forEach((input) => {
  assert.throws(() => numberToPolishWords(input), RangeError, `Oczekiwano RangeError dla ${input}`);
});
assert.throws(() => numberToPolishWords('100'), TypeError, 'Oczekiwano TypeError dla stringa');
console.log('Testy zakresu i typów zaliczone');

let passed = 0;
let failed = 0;

cases.forEach(([input, expected], index) => {
  try {
    assert.strictEqual(numberToPolishWords(input), expected);
    passed++;
  } catch (error) {
    failed++;
    console.error(`Test ${index + 1} NIEZALICZONY: ${input} -> "${numberToPolishWords(input)}", oczekiwano "${expected}"`);
  }
});

console.log(`${passed}/${cases.length} testów zaliczonych`);
if (failed > 0) process.exit(1);
