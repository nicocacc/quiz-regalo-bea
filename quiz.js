/* Il quiz di Bea — logica del quiz regalo */
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const Q = window.QUIZ;
  const PLANE = 'M12 1.6c.9 0 1.55.8 1.55 1.9v5.3l8.2 5.05v2.15l-8.2-2.5v5.15l2.2 1.6v1.6L12 20.9l-3.75.95v-1.6l2.2-1.6v-5.15l-8.2 2.5V14l8.2-5.05V3.5c0-1.1.65-1.9 1.55-1.9z';
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= MAPPAMONDO (come in "Dove andiamo, Bea?") ================= */
  const DOG_SVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g stroke="#bdb5aa" stroke-width="2.6"><ellipse cx="14" cy="35" rx="9.5" ry="15" fill="#f2eee8"/><ellipse cx="50" cy="35" rx="9.5" ry="15" fill="#f2eee8"/><circle cx="32" cy="31" r="18.5" fill="#fff"/><circle cx="23" cy="15" r="6.5" fill="#fff"/><circle cx="32" cy="12.5" r="7" fill="#fff"/><circle cx="41" cy="15" r="6.5" fill="#fff"/></g><g fill="#fff"><circle cx="32" cy="31" r="18.5"/><circle cx="23" cy="15" r="6.5"/><circle cx="32" cy="12.5" r="7"/><circle cx="41" cy="15" r="6.5"/></g><path d="M26 7l6 5-6 4z M38 7l-6 5 6 4z" fill="#ff7aa2" stroke="#d9486f" stroke-width=".8"/><circle cx="32" cy="12" r="1.8" fill="#d9486f"/><ellipse cx="20" cy="37" rx="3.2" ry="2" fill="#ffd3dc"/><ellipse cx="44" cy="37" rx="3.2" ry="2" fill="#ffd3dc"/><circle cx="25" cy="30" r="3.4" fill="#1d1b24"/><circle cx="39" cy="30" r="3.4" fill="#1d1b24"/><circle cx="26.2" cy="28.8" r="1.1" fill="#fff"/><circle cx="40.2" cy="28.8" r="1.1" fill="#fff"/><ellipse cx="32" cy="40" rx="9" ry="6.5" fill="#fff"/><ellipse cx="32" cy="36.6" rx="3.6" ry="2.7" fill="#1d1b24"/><path d="M29.5 41.5C29.5 48.5 34.5 48.5 34.5 41.5Z" fill="#ff7a8a" stroke="#d94f63" stroke-width=".9"/><path d="M32 42v4" stroke="#d94f63" stroke-width=".8"/><path d="M27 40.5q2.5 2.4 5 .4q2.5 2 5-.4" fill="none" stroke="#1d1b24" stroke-width="1.3" stroke-linecap="round"/></svg>`;
  const DOG_URL = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(DOG_SVG);
  const dogImg = new Image(); dogImg.src = DOG_URL;
  const MODENA = [10.93, 44.65];
  const findCountry = (lon, lat) => window.PAESI.features.find(f => d3.geoContains(f, [lon, lat]));

  function makeGlobe(box) {
    const cv = document.createElement('canvas'); box.appendChild(cv);
    const g = cv.getContext('2d');
    const proj = d3.geoOrthographic().clipAngle(90).precision(0.4);
    const path = d3.geoPath(proj, g);
    const grat = d3.geoGraticule10();
    let W = 0, H = 0, R = 0, dpr = 1;
    let rot = [-11, -38, 0], spinning = false, anim = null, marks = [], hl = [];
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = box.clientWidth; H = box.clientHeight; R = Math.min(W, H) / 2 - 4;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      proj.scale(R).translate([W / 2, H / 2]);
      draw();
    }
    function visible(lon, lat) { return d3.geoDistance([lon, lat], [-rot[0], -rot[1]]) < Math.PI / 2 - 0.03; }
    function draw() {
      if (!W) return;
      proj.rotate(rot);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const gd = g.createRadialGradient(W / 2 - R * .3, H / 2 - R * .35, R * .1, W / 2, H / 2, R);
      gd.addColorStop(0, '#8b67ef'); gd.addColorStop(1, '#4f2fb0');
      g.beginPath(); path({ type: 'Sphere' }); g.fillStyle = gd; g.fill();
      g.beginPath(); path(grat); g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = .7; g.stroke();
      g.beginPath(); for (const f of window.PAESI.features) if (!hl.includes(f)) path(f); g.fillStyle = '#f7f2ff'; g.fill();
      if (hl.length) { g.beginPath(); hl.forEach(f => path(f)); g.fillStyle = '#ffd3e8'; g.fill(); }
      g.beginPath(); path(window.CONFINI); g.strokeStyle = '#c7b6ef'; g.lineWidth = .5; g.stroke();
      // casa: il maltese su Modena
      if (visible(...MODENA) && dogImg.complete) {
        const p = proj(MODENA), s = Math.max(22, R * .11);
        g.drawImage(dogImg, p[0] - s / 2, p[1] - s / 2, s, s);
      }
      const t = performance.now();
      for (const [lat, lon, name] of marks) {
        if (!visible(lon, lat)) continue;
        const p = proj([lon, lat]), r = Math.max(5, R * .022);
        const k = (t % 1600) / 1600;
        g.beginPath(); g.arc(p[0], p[1], r + k * r * 3, 0, 7); g.strokeStyle = `rgba(224,71,143,${1 - k})`; g.lineWidth = 2; g.stroke();
        g.beginPath(); g.arc(p[0], p[1], r + 1.8, 0, 7); g.fillStyle = '#e0478f'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = '#fff'; g.stroke();
        if (name) {
          g.font = `800 ${Math.max(12, Math.round(R * .045))}px Archivo, sans-serif`; g.textAlign = 'left';
          const x = p[0] + r + 7;
          g.lineWidth = 3.5; g.strokeStyle = '#fff'; g.strokeText(name, x, p[1] + 4); g.fillStyle = '#241a3a'; g.fillText(name, x, p[1] + 4);
        }
      }
    }
    let last = performance.now();
    function loop(now) {
      const dt = Math.min(64, now - last); last = now;
      if (spinning && !reduceMotion) rot = [rot[0] + dt * 0.012, rot[1], 0];
      if (spinning || marks.length) draw();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    function spin() { spinning = true; }
    function flyTo(points, dur = 1600) {
      spinning = false; if (anim) cancelAnimationFrame(anim);
      marks = points || [];
      hl = marks.map(m => findCountry(m[1], m[0])).filter(Boolean);
      if (!marks.length) { draw(); return; }
      const target = marks.length === 1 ? [marks[0][1], marks[0][0]] : d3.geoInterpolate([marks[0][1], marks[0][0]], [marks[1][1], marks[1][0]])(0.5);
      const interp = d3.geoInterpolate([-rot[0], -rot[1]], [target[0], Math.max(-50, Math.min(50, target[1]))]);
      const t0 = performance.now(), d = reduceMotion ? 1 : dur;
      const step = now => {
        const t = Math.min(1, (now - t0) / d), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const c = interp(e); rot = [-c[0], -c[1], 0]; draw();
        if (t < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    }
    function clear() { marks = []; hl = []; draw(); }
    new ResizeObserver(size).observe(box);
    dogImg.onload = draw;
    if (document.fonts) document.fonts.ready.then(draw);
    return { spin, flyTo, clear };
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

  /* ================= TIMBRI (SVG) ================= */
  function stampSVG(ok) {
    if (ok) return `<svg viewBox="-50 -50 100 100"><circle r="46" fill="none" stroke="#dd4791" stroke-width="4"/><circle r="38" fill="none" stroke="#dd4791" stroke-width="1.5"/>
      <path d="${PLANE}" fill="#dd4791" transform="translate(0 -6) rotate(60) scale(1.45) translate(-12 -12)"/>
      <text y="30" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="14" fill="#dd4791">GIUSTA</text></svg>`;
    return `<svg viewBox="-50 -50 100 100"><circle r="46" fill="none" stroke="#4f2fb0" stroke-width="4"/><circle r="38" fill="none" stroke="#4f2fb0" stroke-width="1.5"/>
      <path d="M-14 -22 L14 6 M14 -22 L-14 6" stroke="#4f2fb0" stroke-width="7" stroke-linecap="round"/>
      <text y="30" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="14" fill="#4f2fb0">ERRORE</text></svg>`;
  }

  /* ================= GIOCO ================= */
  const coverGlobe = makeGlobe($('coverGlobe'));
  coverGlobe.spin();
  let gameGlobe = null;
  let deck = [], idx = 0, ok = 0, ko = 0, answered = false;

  function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }

  function start() {
    deck = buildDeck(); idx = 0; ok = 0; ko = 0;
    show('game');
    if (!gameGlobe) gameGlobe = makeGlobe($('gameGlobe'));
    $('qTot').textContent = deck.length;
    $('visas').innerHTML = deck.map((_, i) => `<div class="visa">${i + 1}</div>`).join('');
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
    [...$('visas').children].forEach((v, i) => v.classList.toggle('cur', i === idx));
    gameGlobe.clear(); gameGlobe.spin();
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
    const v = $('visas').children[idx]; v.classList.remove('cur'); v.classList.add(good ? 'ok' : 'ko'); v.textContent = good ? '✓' : '✗';
    const st = $('stamp'); st.innerHTML = stampSVG(good); st.style.setProperty('--r', (good ? -14 : 10) + 'deg'); st.classList.add('go');
    const ph = $('fbPhrase'); ph.textContent = pick(good ? Q.frasiGiusta : Q.frasiSbagliata); ph.className = 'fb-phrase ' + (good ? 'ok' : 'ko');
    const right = `Risposta giusta: ${'ABC'[d.ok]}) ${d.r[d.ok]}.`;
    $('fbInfo').textContent = good ? (d.info || '') : `${right} ${d.info || ''}`;
    $('btnNext').textContent = idx === deck.length - 1 ? 'Scopri il regalo' : 'Avanti';
    $('feedback').classList.add('on');
    if (d.luoghi && d.luoghi.length) {
      gameGlobe.flyTo(d.luoghi);
    }
    setTimeout(() => $('btnNext').focus({ preventScroll: true }), 50);
    if (matchMedia('(max-width:760px)').matches) setTimeout(() => $('feedback').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250);
  }

  function next() {
    if (!answered) return;
    if (idx < deck.length - 1) { idx++; render(); } else finish();
  }

  function finish() {
    const R = Q.regalo, tot = deck.length;
    $('tName').textContent = R.passeggera; $('tDa').textContent = R.da; $('tA').textContent = R.a;
    $('tOk').textContent = ok; $('tKo').textContent = ko;
    $('tTitolo').textContent = R.titolo; $('tFrase').textContent = R.frase; $('tSotto').textContent = R.sotto;
    const p = ok / tot;
    $('tVerdict').textContent =
      p === 1 ? `Percorso netto: ${ok} su ${tot}! Passaporto pieno di timbri, l'imbarco è tuo.` :
      p >= .7 ? `${ok} su ${tot}: viaggiatrice esperta! Qualche visto respinto, ma l'imbarco è confermato.` :
      p >= .4 ? `${ok} su ${tot}: un po' di turbolenza, ma l'aereo parte lo stesso.` :
      `${ok} su ${tot}: la dogana ha avuto pietà di te. Imbarco confermato… per miracolo!`;
    $('tDog').src = DOG_URL;
    show('end');
    confetti();
  }

  function confetti() {
    const box = $('confetti'); box.innerHTML = '';
    if (reduceMotion) return;
    const colors = ['#dd4791', '#ffc6e2', '#ffffff', '#b9a3f3', '#ffd3e8'];
    for (let i = 0; i < 70; i++) {
      const e = document.createElement('i');
      const heart = Math.random() < .5;
      e.innerHTML = heart
        ? `<svg viewBox="-6 -6 12 12" width="100%" height="100%"><path d="M0 3.6C-1.2 2.5-5 .2-5-2c0-2.4 3-3.2 5-.7 2-2.5 5-1.7 5 .7 0 2.2-3.8 4.5-5 5.6z" fill="${pick(colors)}"/></svg>`
        : `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="${PLANE}" fill="${pick(colors)}"/></svg>`;
      const s = 10 + Math.random() * 18;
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
