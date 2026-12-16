/*
 * counter.js
 * ---------------------------------------------------------------
 * LOGICA DEL COUNTER
 * Qui si conserva il valore del counter e si decide come cambia.
 * Questo file non tocca la pagina (il DOM): si occupa solo del numero.
 * ---------------------------------------------------------------
 */

// Valore di partenza del counter (richiesto dal progetto: 0)
const INITIAL_VALUE = 0;

// Valore attuale del counter: all'avvio è uguale al valore iniziale
let count = INITIAL_VALUE;

/**
 * Restituisce il valore attuale del counter.
 * @returns {number}
 */
function getCounterValue() {
  return count;
}

/**
 * Aumenta il counter di 1.
 * @returns {number} il nuovo valore
 */
function incrementCounter() {
  count = count + 1;
  return count;
}

/**
 * Diminuisce il counter di 1.
 * @returns {number} il nuovo valore
 */
function decrementCounter() {
  count = count - 1;
  return count;
}

/**
 * Riporta il counter al valore iniziale (0).
 * @returns {number} il nuovo valore
 */
function resetCounter() {
  count = INITIAL_VALUE;
  return count;
}
