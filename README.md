# Liczba słownie

Prosta aplikacja przeglądarkowa zamieniająca liczby całkowite z zakresu **-999 999 999 999 .. 999 999 999 999** na polski zapis słowny z poprawną odmianą (tysiąc / tysiące / tysięcy, milion / miliony / milionów, miliard / miliardy / miliardów).

## Uruchomienie

Otwórz `index.html` w przeglądarce — nie wymaga serwera ani zależności.

## Funkcje

- Formularz z podglądem wyniku na żywo (aktualizacja przy wpisywaniu)
- Obsługa liczb dodatnich, ujemnych i zera
- Poprawna odmiana: 1 tysiąc, 2 tysiące, 5 tysięcy, 12 tysięcy, 22 tysiące, 25 tysięcy… (analogicznie miliony i miliardy)
- Walidacja zakresu i liczb całkowitych

## Testy

Wymagany Node.js:

```bash
node test.js
```

Uruchamia 70 przypadków testowych oraz asercje zakresu i typów, zwraca kod błędu w razie niepowodzenia.

## Struktura

- `index.html` — formularz i podgląd wyniku
- `style.css` — wygląd
- `script.js` — logika zamiany liczb na słowa
- `test.js` — testy jednostkowe
