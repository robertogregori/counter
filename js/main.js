/*
 * main.js
 * ---------------------------------------------------------------
 * PUNTO DI PARTENZA DELL'APPLICAZIONE
 * Crea l'interfaccia e collega i pulsanti (ui.js) alla logica (counter.js).
 * ---------------------------------------------------------------
 */

// Qui verranno salvati i riferimenti agli elementi dell'interfaccia
let ui;

/**
 * Aggiorna ciò che vede l'utente dopo un cambio di valore.
 * @param {number} value - il nuovo valore
 */
function updateView(value) {
  renderCounter(ui, value);
  animateValue(ui.valueElement);
}

// Cosa succede quando l'utente preme +
function handleIncrement() {
  updateView(incrementCounter());
}

// Cosa succede quando l'utente preme −
function handleDecrement() {
  updateView(decrementCounter());
}

// Cosa succede quando l'utente preme Reset
function handleReset() {
  updateView(resetCounter());
}

/**
 * Gestisce i tasti della tastiera (funzionalità aggiuntiva).
 * + o freccia su  -> aumenta
 * − o freccia giù -> diminuisce
 * 0               -> azzera
 * @param {KeyboardEvent} event
 */
function handleKeydown(event) {
  switch (event.key) {
    case '+':
    case 'ArrowUp':
      event.preventDefault(); // evita che la pagina scorra con le frecce
      handleIncrement();
      break;
    case '-':
    case 'ArrowDown':
      event.preventDefault();
      handleDecrement();
      break;
    case '0':
      handleReset();
      break;
  }
}

/**
 * Avvia l'applicazione.
 */
function init() {
  // 1. Creo l'interfaccia dentro <main id="app">
  const app = document.getElementById('app');
  ui = createCounterUI(app);

  // 2. Mostro il valore iniziale (0)
  renderCounter(ui, getCounterValue());

  // 3. Collego i pulsanti alle rispettive funzioni
  ui.incrementButton.addEventListener('click', handleIncrement);
  ui.decrementButton.addEventListener('click', handleDecrement);
  ui.resetButton.addEventListener('click', handleReset);

  // 4. Collego la tastiera
  document.addEventListener('keydown', handleKeydown);
}

// Avvio!
init();
