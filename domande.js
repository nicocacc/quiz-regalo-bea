/* =====================================================================
   L'ULTIMO ESAME DI BEA — domande e testi
   ---------------------------------------------------------------------
   Puoi modificare tutto qui con un editor di testo (anche dal sito di
   GitHub: apri il file e premi la matita).

   Ogni domanda:
     d:   la domanda
     r:   le 3 risposte, nell'ordine in cui compaiono (A, B, C)
     ok:  quale è giusta: 0 = A, 1 = B, 2 = C
     info: la spiegazione che compare dopo la risposta (facoltativa)
     luoghi: [lat, lon, "nome"] dei posti citati (facoltativo, oggi non usato)
   ===================================================================== */

window.QUIZ = {

  /* Quante domande per partita, quando le si sceglie a caso.
     Metti 0 per farle tutte. Si cambia anche dall'ingranaggio sul sito. */
  numDomande: 10,

  /* Finale: il regalo dipende dai punti.
     Più punti corretto che punti errore = PROMOSSA, altrimenti BOCCIATA.
     In caso di pareggio decide "pareggio": 'promossa' oppure 'bocciata'. */
  finale: {
    laureata: 'BEATRICE',
    pareggio: 'promossa',
    promossa: {
      corso: 'la laurea in Viaggi, Puglia, Modena e Serie TV con il voto di',
      regalo: 'il regalo da promossa!',
      sotto: 'Brava dottoressa, te lo sei meritato. Chiedi alla commissione di consegnartelo!'
    },
    bocciata: {
      corso: 'l\'esame di Viaggi, Puglia, Modena e Serie TV si chiude con l\'esito di',
      regalo: 'il regalo da bocciatura!',
      sotto: 'La commissione è stata clemente: c\'è un premio di consolazione anche per te. Chiedilo!'
    }
  },

  /* Frasi a caso dopo ogni risposta */
  frasiGiusta: ['Trenta e lode!', 'La commissione approva!', 'Brava, dottoressa!', 'Esatto!', 'Una foglia in più!', '¡Correcto!'],
  frasiSbagliata: ['Punto errore!', 'Il relatore sospira…', 'Rimandata a settembre!', 'La commissione si guarda perplessa…', '¡Incorrecto!'],

  /* Categorie. "quante" = quante domande di questa categoria su 10
     (in proporzione se ne scegli di più o di meno). */
  categorie: [
    {
      id: 'latam',
      nome: '¿Latinoamérica o trampa?',
      quante: 3,
      nota: 'Spagnolo e portoghese: occhio alle trappole!',
      domande: [
        { d: '¿En qué país está Zamboanga?', r: ['Colombia', 'Filipinas', 'Ecuador'], ok: 1,
          info: 'È nelle Filippine, dove si parla il chavacano, un creolo dello spagnolo.', luoghi: [[6.92, 122.08, 'Zamboanga']] },
        { d: '¿En qué país está Chipilo?', r: ['Italia', 'México', 'Argentina'], ok: 1,
          info: 'È un paese messicano fondato da emigrati veneti, dove si parla ancora veneto.', luoghi: [[18.95, -98.33, 'Chipilo']] },
        { d: '¿En qué país está Mirandola?', r: ['Brasil', 'Portugal', 'Italia'], ok: 2,
          info: 'È in provincia di Modena.', luoghi: [[44.89, 11.07, 'Mirandola']] },
        { d: '¿En qué país está Rio Saliceto?', r: ['Brasil', 'Uruguay', 'Italia'], ok: 2,
          info: 'È in provincia di Reggio Emilia, al confine con Modena.', luoghi: [[44.81, 10.80, 'Rio Saliceto']] },
        { d: 'Em que país fica Nova Veneza?', r: ['Itália', 'Brasil', 'Portugal'], ok: 1,
          info: 'È nello stato brasiliano di Santa Catarina, fondata da emigrati italiani.', luoghi: [[-28.64, -49.50, 'Nova Veneza']] },
        { d: '¿En qué país está Nueva Helvecia?', r: ['Suiza', 'Uruguay', 'Chile'], ok: 1,
          info: 'È in Uruguay: era la "Colonia Suiza", fondata da coloni svizzeri.', luoghi: [[-34.30, -57.23, 'Nueva Helvecia']] },
        { d: '¿En qué país está Castro?', r: ['Chile', 'Italia', 'En los dos'], ok: 2,
          info: 'È il capoluogo di Chiloé in Cile, ma c\'è anche Castro in provincia di Lecce.', luoghi: [[-42.48, -73.76, 'Castro (Cile)'], [40.01, 18.42, 'Castro (Lecce)']] },
        { d: '¿En qué país está Boca Raton?', r: ['Puerto Rico', 'Estados Unidos', 'Cuba'], ok: 1,
          info: 'È in Florida.', luoghi: [[26.37, -80.13, 'Boca Raton']] },
        { d: 'Em que país fica Funchal?', r: ['Brasil', 'Portugal', 'Angola'], ok: 1,
          info: 'È il capoluogo di Madeira, in Portogallo.', luoghi: [[32.65, -16.91, 'Funchal']] },
        { d: '¿Dónde está Guadalajara?', r: ['México', 'España', 'En los dos'], ok: 2,
          info: 'Esistono sia quella messicana sia quella spagnola.', luoghi: [[20.67, -103.35, 'Guadalajara (MX)'], [40.63, -3.17, 'Guadalajara (ES)']] },
        { d: '¿En qué país está Macao?', r: ['Brasil', 'Portugal', 'China'], ok: 2,
          info: 'Era una colonia portoghese, oggi è una regione amministrativa speciale della Cina.', luoghi: [[22.20, 113.54, 'Macao']] },
        { d: '¿En qué país está Guayaquil?', r: ['Perú', 'Ecuador', 'Colombia'], ok: 1,
          info: 'Questa è una vera città latinoamericana, il grande porto dell\'Ecuador.', luoghi: [[-2.19, -79.89, 'Guayaquil']] },
        { d: 'Em que país fica Salvador (da Bahia)?', r: ['El Salvador', 'Brasil', 'Honduras'], ok: 1,
          info: 'Il nome fa pensare a El Salvador, ma è in Brasile.', luoghi: [[-12.97, -38.50, 'Salvador']] }
      ]
    },
    {
      id: 'puglia',
      nome: 'Puglia',
      quante: 2,
      nota: 'Puglia contro Modena: giochi in casa!',
      domande: [
        { d: 'Cosa c\'è nella tiella barese?', r: ['Riso, patate e cozze', 'Orecchiette e ragù', 'Polpo e fave'], ok: 0,
          luoghi: [[41.12, 16.87, 'Bari']] },
        { d: 'Come si chiama la strada di Bari vecchia dove le signore fanno le orecchiette davanti a casa?', r: ['Via Sparano', 'Arco Basso', 'Muraglia'], ok: 1,
          luoghi: [[41.13, 16.87, 'Arco Basso, Bari']] },
        { d: 'Cos\'è il caffè leccese?', r: ['Caffè con panna e cacao', 'Espresso con ghiaccio e latte di mandorla', 'Caffè corretto all\'amaro'], ok: 1,
          luoghi: [[40.35, 18.17, 'Lecce']] },
        { d: 'Dove si tiene il Concertone della Notte della Taranta?', r: ['Lecce', 'Gallipoli', 'Melpignano'], ok: 2,
          luoghi: [[40.16, 18.29, 'Melpignano']] },
        { d: 'Qual è il punto più a est d\'Italia?', r: ['Santa Maria di Leuca', 'Punta Palascìa, vicino a Otranto', 'Vieste'], ok: 1,
          luoghi: [[40.11, 18.52, 'Punta Palascìa']] },
        { d: 'Matera è in Puglia?', r: ['Sì', 'No, è in Basilicata', 'Sì, in provincia di Bari'], ok: 1,
          luoghi: [[40.67, 16.60, 'Matera']] }
      ]
    },
    {
      id: 'modena',
      nome: 'Modena',
      quante: 2,
      nota: 'Puglia contro Modena: trasferta in Emilia!',
      domande: [
        { d: 'Quanti anni invecchia come minimo l\'Aceto Balsamico Tradizionale di Modena DOP?', r: ['3', '12', '50'], ok: 1,
          info: 'Per l\'Extravecchio servono 25 anni.', luoghi: [[44.65, 10.93, 'Modena']] },
        { d: 'Quale trofeo rubato ai bolognesi è custodito, in copia, nella Ghirlandina?', r: ['Una secchia', 'Una spada', 'Una campana'], ok: 0,
          info: 'L\'originale è nel Palazzo Comunale.', luoghi: [[44.65, 10.93, 'Ghirlandina']] },
        { d: 'Secondo la leggenda, in quale paese del modenese nasce il tortellino, copiato dall\'ombelico di Venere?', r: ['Sassuolo', 'Castelfranco Emilia', 'Carpi'], ok: 1,
          luoghi: [[44.59, 11.05, 'Castelfranco Emilia']] },
        { d: 'Quando si raccolgono per tradizione le noci per il nocino?', r: ['A Ferragosto', 'La notte di San Giovanni, il 24 giugno', 'A Natale'], ok: 1,
          luoghi: [[44.65, 10.93, 'Modena']] },
        { d: 'Come si chiama il ristorante di Massimo Bottura, due volte miglior ristorante del mondo?', r: ['Osteria Francescana', 'Trattoria del Teatro', 'Locanda Estense'], ok: 0,
          info: 'Ha vinto nel 2016 e nel 2018.', luoghi: [[44.645, 10.925, 'Osteria Francescana']] },
        { d: 'In quale paese del modenese è nato Vasco Rossi?', r: ['Zocca', 'Vignola', 'Pavullo'], ok: 0,
          luoghi: [[44.35, 10.99, 'Zocca']] }
      ]
    },
    {
      id: 'serie',
      nome: 'Serie TV',
      quante: 3,
      nota: 'Dal divano al passaporto.',
      domande: [
        { d: 'La casa de papel: chi guida la banda?', r: ['Berlino', 'Il Professore', 'Tokyo'], ok: 1,
          info: 'Il Professore pianifica tutto da fuori. Il colpo è alla Zecca di Madrid.', luoghi: [[40.42, -3.70, 'Madrid']] },
        { d: 'La casa de papel: di chi è il volto sulle maschere della banda?', r: ['Salvador Dalí', 'Pablo Picasso', 'Guy Fawkes'], ok: 0,
          info: 'Le maschere di Dalí con le tute rosse sono diventate un simbolo.', luoghi: [[40.42, -3.70, 'Madrid']] },
        { d: 'Friends: come si chiama il bar dove si ritrovano?', r: ['Central Perk', 'MacLaren\'s', 'Monk\'s Café'], ok: 0,
          info: 'MacLaren\'s è il pub di How I Met Your Mother, Monk\'s il bar di Seinfeld.', luoghi: [[40.73, -74.00, 'New York']] },
        { d: 'In che città è ambientata Grey\'s Anatomy?', r: ['Boston', 'Seattle', 'Chicago'], ok: 1,
          info: 'L\'ospedale è il Seattle Grace, poi Grey Sloan Memorial.', luoghi: [[47.61, -122.33, 'Seattle']] },
        { d: 'Stranger Things: come si chiama la cittadina?', r: ['Hawkins', 'Riverdale', 'Derry'], ok: 0,
          info: 'Hawkins, in Indiana. Riverdale è l\'omonima serie, Derry è la città di It.', luoghi: [[39.80, -86.20, 'Indiana']] },
        { d: 'Élite: come si chiama la scuola dei ricchi?', r: ['Las Encinas', 'Los Pinos', 'San Esteban'], ok: 0,
          luoghi: [[40.45, -3.80, 'Madrid']] },
        { d: 'Breaking Bad: che lavoro fa Walter White all\'inizio?', r: ['Farmacista', 'Professore di chimica', 'Medico'], ok: 1,
          info: 'Insegna chimica al liceo ad Albuquerque.', luoghi: [[35.08, -106.65, 'Albuquerque']] },
        { d: 'Mare Fuori: in che città si trova il carcere minorile?', r: ['Palermo', 'Napoli', 'Bari'], ok: 1,
          luoghi: [[40.80, 14.17, 'Napoli']] },
        { d: 'Squid Game: di che paese è la serie?', r: ['Giappone', 'Corea del Sud', 'Cina'], ok: 1,
          luoghi: [[37.57, 126.98, 'Seul']] },
        { d: 'Emily in Paris: per quale agenzia lavora Emily a Parigi?', r: ['Savoir', 'Vogue Paris', 'Dior'], ok: 0,
          luoghi: [[48.86, 2.35, 'Parigi']] },
        { d: 'The Office: per quale azienda lavora Michael Scott?', r: ['Sterling Cooper', 'Dunder Mifflin', 'Wernham Hogg'], ok: 1,
          info: 'Sterling Cooper è l\'agenzia di Mad Men, Wernham Hogg quella del The Office inglese.', luoghi: [[41.41, -75.66, 'Scranton']] },
        { d: 'Bridgerton: chi si nasconde dietro Lady Whistledown?', r: ['Eloise Bridgerton', 'Penelope Featherington', 'La regina Charlotte'], ok: 1,
          luoghi: [[51.51, -0.13, 'Londra']] },
        { d: 'Il Trono di Spade: quale di questi NON è un drago di Daenerys?', r: ['Drogon', 'Viserion', 'Smaug'], ok: 2,
          info: 'Smaug è il drago dello Hobbit. Approdo del Re è stato girato a Dubrovnik.', luoghi: [[42.65, 18.09, 'Dubrovnik']] }
      ]
    }
  ]
};
