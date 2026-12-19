/* L'ultimo esame di Bea — quiz regalo di laurea */
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const Q = window.QUIZ;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= DISEGNI ================= */
  // tocco (cappello di laurea), centrato in 0,0, largo circa 100
  const CAP = `<g class="cap">
    <path d="M-30 4 v18 c0 9 13.5 15 30 15 s30 -6 30 -15 v-18" fill="#4f2fb0" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <path d="M0 -26 L54 -2 L0 22 L-54 -2 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="0" cy="-2" r="4" fill="#dd4791"/>
    <g class="tassel"><path d="M0 -2 Q30 4 40 12 L40 34" fill="none" stroke="#dd4791" stroke-width="3" stroke-linecap="round"/>
      <path d="M36 32 h8 l3 14 h-14 Z" fill="#dd4791"/></g>
  </g>`;
  // foglia d'alloro (punta verso l'alto, base in 0,0)
  const LEAF = 'M0 0 C-7 -6 -7 -18 0 -26 C7 -18 7 -6 0 0 Z';

  // corona d'alloro con n foglie (due rami che salgono dal nastro in basso)
  function wreathSVG(n, center) {
    const R = 74, A0 = 115, A1 = 262, perSide = Math.ceil(n / 2);
    const sc = Math.min(1.25, 1.05 * 18 / Math.max(n, 2));
    const P = a => [Math.cos(a * Math.PI / 180) * R, Math.sin(a * Math.PI / 180) * R];
    const sides = [[], []];
    for (let side = 0; side < 2; side++) {
      const count = side === 0 ? perSide : n - perSide;
      for (let k = 0; k < count; k++) {
        const t = count === 1 ? .5 : (k + .5) / count;
        const aL = A0 + (A1 - A0) * t;                       // ramo sinistro, in senso orario dal basso
        const a = side === 0 ? aL : 180 - aL;                 // ramo destro, specchiato
        const [x, y] = P(a);
        const tilt = (k % 2 ? 1 : -1) * 34;
        const rot = side === 0 ? a + 180 + tilt : a - tilt;
        sides[side].push(`<path class="leaf" d="${LEAF}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})"/>`);
      }
    }
    // ordine di riempimento: alternato sinistra/destra dal basso verso l'alto
    let leaves = '', i = 0;
    for (let k = 0; k < Math.max(sides[0].length, sides[1].length); k++)
      for (const sd of sides) if (sd[k]) leaves += sd[k].replace('class="leaf"', `class="leaf" data-i="${i++}"`);
    const [lx0, ly0] = P(A0), [lx1, ly1] = P(A1 + 4);
    const stems = `<path d="M${lx0.toFixed(1)} ${ly0.toFixed(1)} A${R} ${R} 0 0 1 ${lx1.toFixed(1)} ${ly1.toFixed(1)}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M${(-lx0).toFixed(1)} ${ly0.toFixed(1)} A${R} ${R} 0 0 0 ${(-lx1).toFixed(1)} ${ly1.toFixed(1)}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2.4" stroke-linecap="round"/>`;
    const ribbon = `<g class="ribbon"><path d="M-6 72 L-30 104 L-20 104 L-14 114 L0 80 Z" fill="#b52d71"/><path d="M6 72 L30 104 L20 104 L14 114 L0 80 Z" fill="#b52d71"/>
      <path d="M-26 64 Q-12 58 0 72 Q-12 86 -26 78 Z" fill="#dd4791"/><path d="M26 64 Q12 58 0 72 Q12 86 26 78 Z" fill="#dd4791"/><circle cx="0" cy="72" r="6.5" fill="#dd4791" stroke="#fff" stroke-width="1.5"/></g>`;
    return `<svg viewBox="-120 -112 240 236">${stems}${leaves}${ribbon}<g class="w-center">${center || ''}</g></svg>`;
  }

  function sparkles(n) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, r = 88 + Math.random() * 26, sz = 3 + Math.random() * 5;
      s += `<path class="spark" style="animation-delay:${(Math.random() * 3).toFixed(2)}s" d="M0 -${sz} L${sz * .3} -${sz * .3} L${sz} 0 L${sz * .3} ${sz * .3} L0 ${sz} L-${sz * .3} ${sz * .3} L-${sz} 0 L-${sz * .3} -${sz * .3} Z" transform="translate(${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)})"/>`;
    }
    return s;
  }

  // ingresso: corona piena + tocco che oscilla
  function drawHero() {
    const svg = wreathSVG(18, `<g transform="translate(0 -4) scale(1.02)">${CAP}</g>`).replace('</svg>', `${sparkles(12)}</svg>`);
    $('heroArt').innerHTML = svg;
    $('heroArt').querySelectorAll('.leaf').forEach((l, i) => { l.classList.add('on'); l.style.animationDelay = (0.25 + i * 0.06) + 's'; });
  }

  /* ================= IMPOSTAZIONI ================= */
  const KEY = 'quizbea.set';
  function loadSet() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) {}
    return { num: s.num ?? Q.numDomande ?? 10, cats: s.cats || Q.categorie.map(c => c.id), mix: s.mix ?? true };
  }
  let SET = loadSet();
  const saveSet = () => { try { localStorage.setItem(KEY, JSON.stringify(SET)); } catch (_) {} };

  function openSettings() {
    $('setNum').value = String(SET.num);
    if (!$('setNum').value) $('setNum').value = '10';
    const fs = $('setCats'); fs.querySelectorAll('label').forEach(l => l.remove());
    for (const c of Q.categorie) {
      const l = document.createElement('label');
      l.innerHTML = `<input type="checkbox" value="${c.id}" ${SET.cats.includes(c.id) ? 'checked' : ''}> ${c.nome} <small style="opacity:.6">(${c.domande.length})</small>`;
      fs.appendChild(l);
    }
    $('setMix').checked = SET.mix;
    $('dlgSet').showModal();
  }
  $('dlgSet').addEventListener('close', () => {
    const cats = [...$('setCats').querySelectorAll('input:checked')].map(i => i.value);
    SET = { num: +$('setNum').value, cats: cats.length ? cats : Q.categorie.map(c => c.id), mix: $('setMix').checked };
    saveSet();
  });

  /* ================= SCELTA DOMANDE ================= */
  function buildDeck() {
    const cats = Q.categorie.filter(c => SET.cats.includes(c.id));
    const all = cats.reduce((n, c) => n + c.domande.length, 0);
    const N = SET.num > 0 ? Math.min(SET.num, all) : all;
    // quante per categoria: in proporzione al campo "quante", poi si riempie il resto a caso
    const wTot = cats.reduce((n, c) => n + (c.quante || 1), 0);
    const take = cats.map(c => Math.min(c.domande.length, Math.floor(N * (c.quante || 1) / wTot)));
    let left = N - take.reduce((a, b) => a + b, 0);
    while (left > 0) {
      const free = cats.map((c, i) => i).filter(i => take[i] < cats[i].domande.length);
      if (!free.length) break;
      take[pick(free)]++; left--;
    }
    let deck = [];
    cats.forEach((c, i) => shuffle(c.domande).slice(0, take[i]).forEach(d => deck.push({ ...d, cat: c })));
    if (SET.mix) {
      // mescola evitando, se possibile, due domande di fila della stessa categoria
      deck = shuffle(deck);
      for (let k = 0; k < 40; k++) {
        let fixed = true;
        for (let i = 1; i < deck.length; i++) if (deck[i].cat === deck[i - 1].cat) {
          const j = deck.findIndex((d, x) => x > i && d.cat !== deck[i - 1].cat && (!deck[x - 1] || deck[x - 1].cat !== deck[i].cat));
          if (j > 0) { [deck[i], deck[j]] = [deck[j], deck[i]]; } fixed = false;
        }
        if (fixed) break;
      }
    }
    return deck;
  }


  /* ================= TIMBRI ================= */
  function stampSVG(ok) {
    if (ok) return `<svg viewBox="-50 -50 100 100"><circle r="46" fill="none" stroke="#dd4791" stroke-width="4"/><circle r="38" fill="none" stroke="#dd4791" stroke-width="1.5"/>
      <g transform="translate(0 -6) scale(.42)">${CAP.replace(/#4f2fb0/g, '#fff').replace(/#fff"/g, '#dd4791"').replace(/stroke="#fff"/g, 'stroke="#dd4791"')}</g>
      <text y="30" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="14" fill="#dd4791">GIUSTA</text></svg>`;
    return `<svg viewBox="-50 -50 100 100"><circle r="46" fill="none" stroke="#4f2fb0" stroke-width="4"/><circle r="38" fill="none" stroke="#4f2fb0" stroke-width="1.5"/>
      <path d="M-14 -22 L14 6 M14 -22 L-14 6" stroke="#4f2fb0" stroke-width="7" stroke-linecap="round"/>
      <text y="30" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="14" fill="#4f2fb0">ERRORE</text></svg>`;
  }

  /* ================= GIOCO ================= */
  drawHero();
  let deck = [], idx = 0, ok = 0, ko = 0, answered = false;

  function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }

  function wreathCenter() {
    return `<g transform="translate(0 -18) scale(.62)">${CAP}</g>
      <text class="w-big" y="38" text-anchor="middle">${ok}</text>
      <text class="w-small" y="56" text-anchor="middle">${ok === 1 ? 'foglia' : 'foglie'} su ${deck.length}</text>`;
  }

  function start() {
    deck = buildDeck(); idx = 0; ok = 0; ko = 0;
    show('game');
    $('qTot').textContent = deck.length;
    $('wreath').innerHTML = wreathSVG(deck.length, wreathCenter());
    $('sOk').textContent = 0; $('sKo').textContent = 0;
    render();
  }

  function render() {
    const d = deck[idx]; answered = false;
    $('qNum').textContent = idx + 1;
    $('cat').textContent = d.cat.nome;
    $('q').textContent = d.d;
    $('answers').innerHTML = '';
    d.r.forEach((txt, i) => {
      const b = document.createElement('button');
      b.className = 'ans';
      b.innerHTML = `<span class="l">${'ABC'[i]}</span><span></span>`;
      b.lastChild.textContent = txt;
      b.onclick = () => answer(i);
      $('answers').appendChild(b);
    });
    $('feedback').classList.remove('on');
    $('stamp').className = 'stamp'; $('stamp').innerHTML = '';
    const page = $('page'); page.classList.remove('enter'); void page.offsetWidth; page.classList.add('enter');
    $('wreath').querySelectorAll('.leaf').forEach(l => l.classList.toggle('cur', +l.dataset.i === idx));
  }

  function answer(i) {
    if (answered) return; answered = true;
    const d = deck[idx], good = i === d.ok;
    const btns = [...$('answers').children];
    btns.forEach((b, k) => { b.disabled = true; if (k === d.ok) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); else b.classList.add('dim'); });
    if (good) ok++; else ko++;
    const sc = good ? $('sOk') : $('sKo');
    sc.textContent = good ? ok : ko;
    const box = sc.parentElement; box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump');
    const leaf = $('wreath').querySelector(`.leaf[data-i="${idx}"]`);
    if (leaf) { leaf.classList.remove('cur'); leaf.classList.add(good ? 'on' : 'off'); }
    $('wreath').querySelector('.w-center').innerHTML = wreathCenter();
    const st = $('stamp'); st.innerHTML = stampSVG(good); st.style.setProperty('--r', (good ? -12 : 10) + 'deg'); st.classList.add('go');
    const ph = $('fbPhrase'); ph.textContent = pick(good ? Q.frasiGiusta : Q.frasiSbagliata); ph.className = 'fb-phrase ' + (good ? 'ok' : 'ko');
    const right = `Risposta giusta: ${'ABC'[d.ok]}) ${d.r[d.ok]}.`;
    $('fbInfo').textContent = good ? (d.info || '') : `${right} ${d.info || ''}`;
    $('btnNext').textContent = idx === deck.length - 1 ? 'Ritira il diploma' : 'Avanti';
    $('feedback').classList.add('on');
    setTimeout(() => $('btnNext').focus({ preventScroll: true }), 50);
    if (matchMedia('(max-width:760px)').matches) setTimeout(() => $('feedback').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250);
  }

  function next() {
    if (!answered) return;
    if (idx < deck.length - 1) { idx++; render(); } else finish();
  }

  function finish() {
    const F = Q.finale, tot = deck.length, p = ok / tot;
    const promossa = ok > ko || (ok === ko && F.pareggio !== 'bocciata');
    const T = promossa ? F.promossa : F.bocciata;
    const voto = Math.round(66 + p * 44);
    document.querySelector('.diploma').classList.toggle('fail', !promossa);
    $('dSub').textContent = promossa ? 'Diploma di laurea' : 'Verbale d\'esame';
    $('dLead').textContent = promossa ? 'Si conferisce a' : 'Esame sostenuto da';
    $('dName').textContent = F.laureata;
    $('dCorso').textContent = T.corso;
    $('dGrade').textContent = !promossa ? 'BOCCIATA' : p === 1 ? '110 e lode' : `${voto}/110`;
    $('dOk').textContent = ok; $('dKo').textContent = ko; $('dTot').textContent = tot;
    $('dFrase').textContent = T.regalo; $('dSotto').textContent = T.sotto;
    $('dVerdict').textContent = promossa
      ? (p === 1 ? 'Percorso netto: la commissione si alza in piedi. Corona d\'alloro completa!' :
         p >= .7 ? 'Ottima discussione: qualche domanda sbagliata, ma la commissione è conquistata.' :
         ok === ko ? 'Pareggio perfetto: il relatore ha votato per te. Promossa per un soffio!' :
         'Discussione movimentata, ma il relatore ti ha difesa fino alla fine.')
      : (ok === ko ? 'Pareggio perfetto, ma la commissione non perdona. Più punti errore che punti corretto… quasi.' :
         'Troppi punti errore: la commissione ti rimanda alla prossima sessione.');
    $('dSeal').innerHTML = promossa
      ? `<svg viewBox="-50 -50 100 100"><circle r="46" fill="#dd4791"/><circle r="39" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 3"/><g transform="translate(0 2) scale(.5)">${CAP}</g></svg>`
      : `<svg viewBox="-50 -50 100 100"><circle r="46" fill="#4f2fb0"/><circle r="39" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 3"/><path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`;
    show('end');
    confetti(promossa);
  }

  function confetti(promossa = true) {
    const box = $('confetti'); box.innerHTML = '';
    if (reduceMotion) return;
    const colors = promossa ? ['#dd4791', '#ffc6e2', '#ffffff', '#b9a3f3', '#ffd3e8'] : ['#b9a3f3', '#c7b6ef', '#4f2fb0', '#ffffff'];
    for (let i = 0; i < 70; i++) {
      const e = document.createElement('i');
      const kind = i % 3, c = pick(colors);
      e.innerHTML = kind === 0
        ? `<svg viewBox="-60 -30 120 80" width="100%" height="100%"><path d="M0 -26 L54 -2 L0 22 L-54 -2 Z M-30 4 v18 c0 9 13.5 15 30 15 s30 -6 30 -15 v-18" fill="${c}"/></svg>`
        : kind === 1 ? `<svg viewBox="-14 -28 28 30" width="100%" height="100%"><path d="${LEAF}" fill="${c}"/></svg>`
        : `<svg viewBox="-10 -10 20 20" width="100%" height="100%"><path d="M0 -9 L2.6 -2.6 L9 0 L2.6 2.6 L0 9 L-2.6 2.6 L-9 0 L-2.6 -2.6 Z" fill="${c}"/></svg>`;
      const s = 12 + Math.random() * 20;
      e.style.cssText = `left:${Math.random() * 100}vw;width:${s}px;height:${s}px;animation-duration:${4 + Math.random() * 5}s;animation-delay:${Math.random() * 3}s;--rot:${Math.random() * 720 - 360}deg`;
      box.appendChild(e);
    }
  }

  /* ================= EVENTI ================= */
  $('btnStart').onclick = start;
  $('btnNext').onclick = next;
  $('btnAgain').onclick = () => show('cover');
  $('btnSet').onclick = openSettings;
  document.addEventListener('keydown', e => {
    if ($('dlgSet').open) return;
    if (!$('game').classList.contains('on')) {
      if ($('cover').classList.contains('on') && e.key === 'Enter' && document.activeElement === document.body) start();
      return;
    }
    const k = e.key.toLowerCase();
    const i = { 1: 0, 2: 1, 3: 2, a: 0, b: 1, c: 2 }[k];
    if (i !== undefined && !answered) { e.preventDefault(); answer(i); }
    else if ((k === 'enter' || k === ' ' || k === 'arrowright') && answered) { e.preventDefault(); next(); }
  });
})();
