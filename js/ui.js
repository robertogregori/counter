/*
 * ui.js
 * ---------------------------------------------------------------
 * INTERFACCIA DEL COUNTER
 * Qui si creano gli elementi della pagina (titolo, valore, pulsanti)
 * tramite la manipolazione del DOM, e si aggiorna ciò che l'utente vede.
 * Questo file non decide i numeri: li riceve e li mostra.
 * ---------------------------------------------------------------
 */

/**
 * Crea un pulsante con testo, classe CSS e descrizione per l'accessibilità.
 * @param {string} text - il testo visibile sul pulsante
 * @param {string} className - le classi CSS da assegnare
 * @param {string} ariaLabel - la descrizione letta dai lettori di schermo
 * @returns {HTMLButtonElement}
 */
function createButton(text, className, ariaLabel) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.className = className;
  button.setAttribute('aria-label', ariaLabel);
  return button;
}

/**
 * Crea tutta l'interfaccia del counter e la inserisce nel contenitore.
 * @param {HTMLElement} container - l'elemento in cui inserire il counter
 * @returns {object} i riferimenti agli elementi da usare in seguito
 */
function createCounterUI(container) {
  // Riquadro principale
  const card = document.createElement('section');
  card.className = 'counter';

  // Titolo
  const title = document.createElement('h1');
  title.className = 'counter__title';
  title.textContent = 'Counter';

  // Valore del counter
  // aria-live="polite": i lettori di schermo annunciano il nuovo valore quando cambia
  const valueElement = document.createElement('p');
  valueElement.className = 'counter__value';
  valueElement.setAttribute('aria-live', 'polite');

  // Pulsanti − e +
  const controls = document.createElement('div');
  controls.className = 'counter__controls';

  const decrementButton = createButton('−', 'btn btn--minus', 'Diminuisci di 1');
  const incrementButton = createButton('+', 'btn btn--plus', 'Aumenta di 1');
  controls.append(decrementButton, incrementButton);

  // Pulsante Reset (funzionalità aggiuntiva)
  const resetButton = createButton('Reset', 'btn btn--reset', 'Riporta il counter a zero');

  // Suggerimento sull'uso della tastiera (funzionalità aggiuntiva)
  const hint = document.createElement('p');
  hint.className = 'counter__hint';
  hint.textContent = 'Puoi usare anche la tastiera: + e − per cambiare il valore, 0 per azzerarlo.';

  // Inserisco tutti gli elementi nel riquadro, e il riquadro nella pagina
  card.append(title, valueElement, controls, resetButton, hint);
  container.append(card);

  // Restituisco gli elementi che servono a main.js
  return { valueElement, incrementButton, decrementButton, resetButton };
}

/**
 * Mostra il valore sulla pagina e aggiorna colori e stato del pulsante Reset.
 * @param {object} ui - gli elementi restituiti da createCounterUI
 * @param {number} value - il valore da mostrare
 */
function renderCounter(ui, value) {
  ui.valueElement.textContent = value;

  // Verde se positivo, rosso se negativo, neutro se zero
  ui.valueElement.classList.toggle('is-positive', value > 0);
  ui.valueElement.classList.toggle('is-negative', value < 0);

  // Il pulsante Reset non serve (ed è disattivato) quando il valore è già 0
  ui.resetButton.disabled = value === 0;
}

/**
 * Piccola animazione "a rimbalzo" del numero quando cambia.
 * @param {HTMLElement} element - l'elemento da animare
 */
function animateValue(element) {
  element.animate(
    [{ transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
    { duration: 180, easing: 'ease-out' }
  );
}
