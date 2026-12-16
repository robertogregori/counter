<div align="center">

# Counter in JavaScript

Applicazione web per incrementare e decrementare un contatore, realizzata con JavaScript puro.

### [PROVA L'APPLICAZIONE ONLINE](https://robertogregori.github.io/counter/)

[Repository GitHub](https://github.com/robertogregori/counter) · [Presentazione del progetto (PDF)](presentazione-counter.pdf)

![Screenshot dell'applicazione Counter](img/screenshot.png)

</div>

---

## Descrizione

Il progetto consiste in un counter che parte da **0** e permette di aumentare o diminuire il valore usando i pulsanti `+` e `−`. L'interfaccia viene creata dinamicamente tramite manipolazione del DOM.

## Funzionalità

- Counter inizializzato a 0 e incrementabile/decrementabile senza limiti.
- Pulsante Reset, disattivato quando il valore è già zero.
- Numero colorato in verde se positivo e in rosso se negativo.
- Scorciatoie da tastiera: `+` o `↑` per incrementare, `-` o `↓` per decrementare, `0` per azzerare.
- Layout responsive, pulsanti accessibili e animazione del valore.

## Tecnologie

- HTML5 per il documento e i collegamenti alle risorse.
- CSS3 per stile e layout responsive.
- JavaScript ES6 puro per la logica e la creazione dell'interfaccia.

Non sono utilizzati framework o librerie esterne.

## Struttura del progetto

```text
counter/
├── index.html
├── README.md
├── presentazione-counter.pdf
├── css/
│   └── style.css
├── js/
│   ├── counter.js
│   ├── ui.js
│   └── main.js
├── img/
│   ├── favicon.svg
│   └── screenshot.png
└── .github/
    └── workflows/
        └── deploy.yml
```

## Organizzazione del codice

| File | Responsabilità |
|---|---|
| `js/counter.js` | Conserva il valore e fornisce le funzioni di incremento, decremento e reset. |
| `js/ui.js` | Crea gli elementi dell'interfaccia e aggiorna il valore visualizzato. |
| `js/main.js` | Avvia l'applicazione e collega eventi, interfaccia e logica. |
| `css/style.css` | Definisce aspetto, stati dei pulsanti e adattamento agli schermi piccoli. |

## Avvio in locale

Apri `index.html` nel browser oppure avvia un server statico dalla cartella del progetto:

```bash
python -m http.server 3000
```

Visita quindi `http://localhost:3000`. Non sono necessari installazione di dipendenze o build.

## Pubblicazione

Il workflow in `.github/workflows/deploy.yml` pubblica i file statici su GitHub Pages a ogni aggiornamento del branch `main`. L'applicazione è disponibile all'indirizzo:

**https://robertogregori.github.io/counter/**

Repository: **https://github.com/robertogregori/counter**

## Autore

**Roberto Gregori** · [GitHub](https://github.com/robertogregori)
