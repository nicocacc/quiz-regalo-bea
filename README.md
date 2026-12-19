# 🎓✈️ Il quiz di Bea

Quiz regalo di laurea, con la grafica e il mappamondo di "Dove andiamo, Bea?".
Bea risponde alle domande: ogni risposta giusta è un **punto corretto**, ogni sbagliata un **punto errore**.
Dopo ogni risposta il mappamondo gira fino al posto della domanda. Alla fine compare la carta d'imbarco con i punti e il regalo.

## Giocare
- Online: `https://nicocacc.github.io/quiz-regalo-bea/` (vedi sotto come accenderlo).
- In locale: apri `index.html` nel browser. Funziona anche senza internet: font e mappa sono inclusi.
- Si gioca col dito, col mouse o con la tastiera (1 2 3 per rispondere, Invio per andare avanti).

## Domande
Tutto è in `domande.js`: domande, risposta giusta, spiegazione, posti sul mappamondo e testo del regalo.
Per partita escono 10 domande a caso (3 Latinoamérica, 2 Puglia, 2 Modena, 3 Serie TV).
L'ingranaggio in alto a destra cambia il numero (5, 10, 15, 20 o tutte) e le categorie.

## Accendere il sito (GitHub Pages)
1. Il repository è nato privato. Per Pages gratis va reso pubblico: Settings → General → Danger Zone → Change visibility → Public.
2. Settings → Pages → Build and deployment: Source "Deploy from a branch", Branch "main", cartella "/ (root)", Save.
3. Dopo un minuto il quiz è su https://nicocacc.github.io/quiz-regalo-bea/
