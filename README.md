# 🎓 L'ultimo esame di Bea

Quiz regalo di laurea, con i colori e il font di "Dove andiamo, Bea?".
Bea risponde alle domande: ogni risposta giusta è un **punto corretto**, ogni sbagliata un **punto errore**.
Ogni risposta giusta aggiunge una foglia alla corona d'alloro. Alla fine la commissione decide: con più punti corretto che punti errore è **promossa** (diploma con voto, 110 e lode se le fa tutte giuste) e vince il regalo da promossa; altrimenti è **bocciata** e prende il regalo da bocciatura. Il pareggio si decide in `domande.js` (`pareggio`).

## Giocare
- Online: `https://nicocacc.github.io/quiz-regalo-bea/` (vedi sotto come accenderlo).
- In locale: apri `index.html` nel browser. Funziona anche senza internet: il font è incluso.
- Si gioca col dito, col mouse o con la tastiera (1 2 3 per rispondere, Invio per andare avanti).

## Domande
Tutto è in `domande.js`: domande, risposta giusta, spiegazione, frasi e testi del finale (promossa e bocciata).
Per partita escono 10 domande a caso (3 Latinoamérica, 2 Puglia, 2 Modena, 3 Serie TV).
L'ingranaggio in alto a destra cambia il numero (5, 10, 15, 20 o tutte) e le categorie.

## Accendere il sito (GitHub Pages)
1. Settings → Pages → Build and deployment: Source "Deploy from a branch", Branch "main", cartella "/ (root)", Save.
2. Dopo un minuto il quiz è su https://nicocacc.github.io/quiz-regalo-bea/
