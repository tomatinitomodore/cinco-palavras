(() => {
  'use strict';

  const PER_DAY = 5;
  const STORE_KEY = 'cinco-palavras';
  const LEVELS = {
    A1: 'Pierwsze słowa: dom, jedzenie, czas, podstawowe czasowniki',
    A2: 'Codzienne sytuacje: podróże, zakupy, zdrowie, praca',
    B1: 'Swobodna rozmowa: opinie, uczucia, społeczeństwo'
  };
  const POS = {
    m: ['o', 'rzeczownik, rodzaj męski'],
    f: ['a', 'rzeczownik, rodzaj żeński'],
    'm/f': ['o/a', 'rzeczownik, rodzaj męski lub żeński'],
    mpl: ['os', 'rzeczownik, rodzaj męski, liczba mnoga'],
    fpl: ['as', 'rzeczownik, rodzaj żeński, liczba mnoga'],
    v: ['', 'czasownik'],
    adj: ['', 'przymiotnik'],
    adv: ['', 'przysłówek'],
    conj: ['', 'spójnik'],
    prep: ['', 'wyrażenie przyimkowe'],
    pre: ['', 'przyimek'],
    num: ['', 'liczebnik'],
    pron: ['', 'zaimek'],
    interj: ['', 'wykrzyknik, zwrot']
  };

  // ---------- Baza słów ----------
  const words = new Map(); // klucz: słowo
  const pools = {};
  const themes = {}; // poziom -> nazwy tematów; wiersz „@ Nazwa” zaczyna temat
  for (const level of Object.keys(LEVELS)) {
    pools[level] = [];
    themes[level] = ['Podstawy'];
    for (const line of window.WORDS_RAW[level].trim().split('\n')) {
      if (!line.trim()) continue;
      if (line.startsWith('@ ')) { themes[level].push(line.slice(2).trim()); continue; }
      const [word, pos, ipa, senses, definition] = line.trim().split(' | ');
      words.set(word, {
        word, pos, ipa, definition, level, theme: themes[level][themes[level].length - 1],
        senses: senses.split(' # ').map(s => {
          const [pl, ...parts] = s.split(' = ');
          const examples = [];
          for (let i = 0; i < parts.length; i += 2) examples.push({ pt: parts[i], tr: parts[i + 1] });
          return { pl, examples };
        })
      });
      pools[level].push(word);
    }
  }
  const unverified = new Set(window.UNVERIFIED);

  // ---------- Baza ćwiczeń ----------
  const exercises = new Map(); // klucz „A1/ser/3”: poziom, temat, numer w temacie
  const topicExercises = new Map(); // „A1/ser” -> klucze
  for (const [level, raw] of Object.entries({ A1: window.EXERCISES_A1 })) {
    let id = '';
    for (const line of raw.trim().split('\n')) {
      if (line.startsWith('@ ')) { id = `${level}/${line.slice(2).trim()}`; topicExercises.set(id, []); continue; }
      const [type, text, ...rest] = line.trim().split(' | ');
      const kind = type[0];
      const stage = Number(type[1]) || { w: 1, p: 2, u: 3 }[kind];
      const list = topicExercises.get(id);
      const key = `${id}/${list.length}`;
      const variants = s => s.split(' / ');
      exercises.set(key, kind === 'u'
        ? { key, kind, stage, answers: variants(text), pl: rest[0], why: rest[1], spare: rest[2] }
        : { key, kind, stage, text, answers: variants(rest[0]), extra: rest[1], pl: rest[2], why: rest[3] });
      list.push(key);
    }
  }

  // ---------- Zapis ----------
  let storageOk = true;

  function load() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORE_KEY);
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.draws)) {
        // Zapis sprzed wprowadzenia powtórek nie ma pola `cards`.
        if (!data.cards || typeof data.cards !== 'object' || Array.isArray(data.cards)) data.cards = {};
        return data;
      }
      if (raw !== null) throw new Error('Nieznany format historii');
    } catch (e) {
      // Uszkodzonej historii nie nadpisujemy bez kopii.
      try {
        if (raw !== null) localStorage.setItem(STORE_KEY + '-kopia', raw);
      } catch (_) { storageOk = false; }
      if (raw === null) storageOk = false;
    }
    return { level: 'A1', draws: [], cards: {} };
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      storageOk = true;
    } catch (_) { storageOk = false; }
  }

  // ---------- Losowanie ----------
  function dateKey(d = new Date()) {
    const two = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  }

  const poolOf = (level, theme) => theme ? pools[level].filter(w => words.get(w).theme === theme) : pools[level];

  function timesDrawn(level, theme) {
    const counts = new Map(poolOf(level, theme).map(w => [w, 0]));
    for (const draw of state.draws) {
      for (const w of draw.words) if (counts.has(w)) counts.set(w, counts.get(w) + 1);
    }
    return counts;
  }

  // Słowo wraca dopiero wtedy, gdy wszystkie pozostałe z poziomu też już były.
  function pickWords(level, theme) {
    const counts = timesDrawn(level, theme);
    const shuffled = [...counts.keys()];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.sort((a, b) => counts.get(a) - counts.get(b)).slice(0, PER_DAY);
  }

  function remaining(level, theme) {
    const values = [...timesDrawn(level, theme).values()];
    const min = Math.min(...values);
    return values.filter(v => v === min).length;
  }

  const todaysDraw = () => state.draws.find(d => d.date === dateKey());

  // ---------- Powtórki ----------
  // Każde wylosowane słowo ma dwie fiszki: 'pt' (z portugalskiego na polski) i 'pl' (odwrotnie).
  // state.cards['pt:casa'] = { step, due, last }: numer odstępu, termin i dzień ostatniej oceny.
  const INTERVALS = [1, 3, 7, 16, 35, 90]; // dni; ostatni odstęp się powtarza
  const SESSION_MAX = 20;
  const DAY = /^\d{4}-\d{2}-\d{2}$/;

  function addDays(key, days) {
    const [y, m, d] = key.split('-').map(Number);
    return dateKey(new Date(y, m - 1, d + days, 12));
  }

  function card(word, dir, firstDrawn) {
    const c = state.cards[`${dir}:${word}`];
    if (c && Number.isInteger(c.step) && INTERVALS[c.step] && DAY.test(c.due) && DAY.test(c.last)) {
      return { word, dir, step: c.step, due: c.due, last: c.last };
    }
    return { word, dir, step: 0, due: addDays(firstDrawn, INTERVALS[0]), last: '' };
  }

  // Słowo -> dzień pierwszego losowania.
  function firstDraws() {
    const first = new Map();
    for (const d of state.draws) {
      for (const w of d.words) if (words.has(w) && !(first.get(w) <= d.date)) first.set(w, d.date);
    }
    return first;
  }

  // Ćwiczenie z gramatyki rozwiązane błędnie wraca jak fiszka: state.cards['ex:A1/ser/3'].
  const keyOf = c => c.ex ? `ex:${c.ex}` : `${c.dir}:${c.word}`;

  function exerciseCards() {
    return Object.entries(state.cards)
      .filter(([k, c]) => k.startsWith('ex:') && exercises.has(k.slice(3)) &&
        c && INTERVALS[c.step] && DAY.test(c.due) && DAY.test(c.last))
      .map(([k, c]) => ({ ex: k.slice(3), step: c.step, due: c.due, last: c.last }));
  }

  function storeCard(key, step, known) {
    const today = dateKey();
    const miss = ((state.cards[key] && state.cards[key].miss) || 0) + (known ? 0 : 1);
    state.cards[key] = { step, due: addDays(today, INTERVALS[step]), last: today, ...(miss ? { miss } : {}) };
  }

  // Dni, w których coś powtarzano lub ćwiczono: state.days['2026-12-25'] = liczba odpowiedzi.
  function logAnswer(solved) {
    if (!state.solved || typeof state.solved !== 'object') state.solved = {};
    if (solved) state.solved[solved] = 1;
    if (!state.days || typeof state.days !== 'object') state.days = {};
    state.days[dateKey()] = (state.days[dateKey()] || 0) + 1;
  }

  // Fiszki niezapamiętane ostatnim razem mają pierwszeństwo przed resztą.
  const failed = c => c.step === 0 && c.last !== '';

  // Z każdego słowa najwyżej jedna fiszka dziennie, bo jedna strona zdradza odpowiedź na drugą.
  function reviewPlan() {
    const today = dateKey();
    const first = firstDraws();
    const due = [];
    let next = null;
    [...first].forEach(([w, date], i) => {
      const pair = [card(w, 'pt', date), card(w, 'pl', date)];
      if (i % 2) pair.reverse(); // przy równym terminie kierunki się przeplatają
      pair.sort((a, b) => failed(b) - failed(a) || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
      // Niezapamiętana, której termin jeszcze nie nadszedł, nie blokuje drugiej strony.
      const c = pair.find(x => x.due <= today) || (pair[1].due < pair[0].due ? pair[1] : pair[0]);
      const doneToday = pair.some(x => x.last === today);
      if (c.due <= today && !doneToday) { due.push(c); return; }
      const when = c.due <= today ? addDays(today, 1) : c.due;
      if (!next || when < next) next = when;
    });
    const tracked = exerciseCards();
    for (const c of tracked) {
      if (c.due <= today) due.push(c);
      else if (!next || c.due < next) next = c.due;
    }
    due.sort((a, b) => failed(b) - failed(a) || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
    return { due, next, total: first.size + tracked.length };
  }

  const nextStep = (step, known) => known ? Math.min(step + 1, INTERVALS.length - 1) : 0;

  // Liczy się pierwsza ocena danego dnia, także gdy aplikacja jest otwarta w dwóch kartach.
  function saveGrade(c, known) {
    if (storageOk) state = load(); // inna karta przeglądarki mogła coś zapisać
    const key = keyOf(c);
    if (state.cards[key] && state.cards[key].last === dateKey()) return;
    storeCard(key, nextStep(c.step, known), known);
    logAnswer(known && c.ex);
    save();
  }

  // ---------- Dodatkowe ćwiczenie ----------
  // Ile razy każda fiszka była dziś ćwiczona ponad plan: state.practice = { date, counts }.
  function practiceCounts() {
    const p = state.practice;
    return p && p.date === dateKey() && p.counts && typeof p.counts === 'object' ? p.counts : {};
  }

  // Najpierw niezapamiętane, potem najrzadziej dziś ćwiczone, potem najsłabiej utrwalone.
  // W jednej sesji słowo jest tylko w jednym kierunku; w następnej zwykle w drugim.
  function practiceBatch() {
    const counts = practiceCounts();
    const times = c => counts[keyOf(c)] || 0;
    const order = (a, b) => failed(b) - failed(a) || a.times - b.times || a.step - b.step || a.random - b.random;
    const tracked = exerciseCards().map(c => ({ ...c, extra: true, times: times(c), random: Math.random() }));
    return [...firstDraws()].map(([w, date]) => {
      const pair = ['pt', 'pl'].map(dir => {
        const c = card(w, dir, date);
        return { ...c, extra: true, times: times(c), random: Math.random() };
      });
      const c = pair.sort(order)[0];
      return { ...c, times: pair[0].times + pair[1].times };
    }).concat(tracked).sort(order).slice(0, SESSION_MAX);
  }

  // Dobra odpowiedź ponad plan nie wydłuża odstępu, zła skraca go do jednego dnia.
  function savePractice(c, known) {
    if (storageOk) state = load();
    const today = dateKey();
    const key = keyOf(c);
    const counts = practiceCounts();
    state.practice = { date: today, counts: { ...counts, [key]: (counts[key] || 0) + 1 } };
    if (!known) storeCard(key, 0, false);
    logAnswer(known && c.ex);
    save();
  }

  // Odpowiedź w temacie gramatyki: dobra zalicza ćwiczenie, zła przenosi je do powtórek.
  function saveExercise(key, ok) {
    if (storageOk) state = load();
    if (!ok) storeCard(`ex:${key}`, 0, false);
    logAnswer(ok && key);
    save();
  }

  const solvedIn = keys => keys.filter(k => state.solved && state.solved[k]).length;

  const meanings = w => w.senses.flatMap(s => s.pl.split(/[,;] /));

  // Inne słowa o tym samym polskim znaczeniu, np. trabalho i emprego (praca).
  function lookalikes(w) {
    const own = new Set(meanings(w));
    return [...words.values()].filter(o => o !== w && meanings(o).some(m => own.has(m)));
  }

  // ---------- Wymowa ----------
  let voice = null;

  function findVoice() {
    if (!window.speechSynthesis) return;
    const found = speechSynthesis.getVoices().filter(v => /^(pt[-_]PT|por[-_]PRT)/i.test(v.lang)); // drugi zapis bywa na Androidzie
    const next = found.find(v => /natural/i.test(v.name)) || found[0] || null;
    const changed = Boolean(next) !== Boolean(voice);
    voice = next;
    if (changed) updateVoiceUi();
  }

  function speak(text) {
    if (!voice) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = 'pt-PT';
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }

  function updateVoiceUi() {
    document.querySelectorAll('.say').forEach(b => { b.disabled = !voice; });
    document.querySelectorAll('.voice-notice').forEach(n => { n.hidden = Boolean(voice); });
  }

  // ---------- Elementy ----------
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    el.append(...children.flat().filter(c => c != null && c !== false));
    return el;
  }

  function sayButton(text, label) {
    const b = h('button', {
      type: 'button', class: label ? 'say' : 'say icon', disabled: !voice,
      'aria-label': label ? null : `Posłuchaj: ${text}`, onclick: () => speak(text)
    });
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
    if (label) b.append(label);
    return b;
  }

  function entry(w) {
    const [article, posLabel] = POS[w.pos];
    return h('article', { class: 'entry' },
      h('p', { class: 'head', lang: 'pt-PT' },
        article && h('span', { class: 'article' }, article + ' '), w.word),
      h('div', { class: 'pron' },
        h('span', { class: 'ipa' }, `/${w.ipa}/`),
        sayButton(w.word, 'Posłuchaj')),
      h('p', { class: 'pos' }, posLabel),
      unverified.has(w.word) && h('p', { class: 'unverified' }, 'Transkrypcja niepotwierdzona w Wikisłowniku'),
      h('h3', {}, w.senses.length > 1 ? 'Znaczenia' : 'Znaczenie'),
      h('ol', { class: w.senses.length > 1 ? 'senses' : 'senses single' }, w.senses.map(s =>
        h('li', {},
          h('p', { class: 'meaning' }, s.pl),
          h('ul', { class: 'examples' }, s.examples.map(e =>
            h('li', {},
              h('div', {}, h('p', { lang: 'pt-PT' }, e.pt), h('p', { class: 'pl' }, e.tr)),
              sayButton(e.pt))))))),
      h('h3', {}, 'Definicja po portugalsku'),
      h('div', { class: 'definition' }, h('p', { lang: 'pt-PT' }, w.definition), sayButton(w.definition)));
  }

  const VOICE_HELP = /Android/i.test(navigator.userAgent)
    ? 'Zainstaluj go w ustawieniach telefonu: wyszukaj „zamiana tekstu na mowę”, otwórz ustawienia Usług mowy Google i pobierz głos „portugalski (Portugalia)”. Potem uruchom aplikację ponownie.'
    : /iPhone|iPad/i.test(navigator.userAgent) || (/Mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
      ? 'Pobierz go w Ustawieniach, w części Dostępność: w opcjach czytania treści na głos wybierz Głosy, a potem „portugalski (Portugalia)”. Potem uruchom aplikację ponownie.'
      : 'Najprościej otwórz tę stronę w Microsoft Edge. Możesz też dodać język „Portugalski (Portugalia)” z funkcją mowy w ustawieniach języka systemu Windows i ponownie uruchomić przeglądarkę.';

  function notices() {
    return [
      h('p', { class: 'notice voice-notice', hidden: Boolean(voice) },
        'Nie znaleziono głosu portugalskiego (Portugalia), więc odsłuch jest wyłączony. ' + VOICE_HELP),
      !storageOk && h('p', { class: 'notice', role: 'alert' },
        'Przeglądarka nie pozwala zapisać historii. Wylosowane słowa znikną po zamknięciu strony.')
    ];
  }

  // ---------- Widoki ----------
  let state = load();
  let view = 'home';
  let selected = 0;
  let choosing = false; // ponowny wybór poziomu mimo dzisiejszego losowania
  let shownDate = dateKey();
  const main = document.getElementById('main');

  const longDate = key => new Date(key + 'T12:00').toLocaleDateString('pl-PL',
    { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  function draw() {
    state = load(); // inna karta mogła już dziś losować
    const level = main.querySelector('input[name="level"]:checked').value;
    if (choosing || !todaysDraw()) {
      // Nowe losowanie zastępuje dzisiejsze, a zastąpione słowa wracają do puli.
      state.draws = state.draws.filter(d => d.date !== dateKey());
      const theme = themes[level].length > 1 ? main.querySelector('.pick select').value : '';
      state.draws.push({ date: dateKey(), level, words: pickWords(level, theme) });
      state.level = level;
      save();
    }
    choosing = false;
    selected = 0;
    render();
    main.querySelector('.azulejos button').focus();
  }

  function setChoosing(value) {
    choosing = value;
    render();
    main.querySelector(value ? 'input[name="level"]:checked' : '.change').focus();
  }

  // Lista tematów jest widoczna tylko przy poziomie, który je ma.
  function themePicker(level) {
    return h('label', { class: 'pick', hidden: themes[level].length < 2 }, 'Temat',
      h('select', {},
        h('option', { value: '' }, 'Wszystkie tematy'),
        themes[level].map(t => h('option', { value: t },
          `${t} (pozostało ${remaining(level, t)} z ${poolOf(level, t).length})`))));
  }

  function drawView() {
    const redraw = Boolean(todaysDraw());
    const chosen = LEVELS[state.level] ? state.level : 'A1';
    return [
      h('h2', {}, redraw ? 'Zmień poziom' : 'Wylosuj słowa na dziś'),
      h('p', { class: 'lead' }, redraw
        ? 'Wybierz poziom i wylosuj ponownie. Nowe słowa zastąpią dzisiejsze, a dotychczasowe wrócą do puli.'
        : 'Wybierz poziom, z którego wylosujemy pięć słów na dziś.'),
      h('fieldset', { class: 'levels' },
        h('legend', {}, 'Poziom'),
        Object.entries(LEVELS).map(([id, desc]) =>
          h('label', { class: 'level' },
            h('input', {
              type: 'radio', name: 'level', value: id, checked: id === chosen,
              onchange: () => main.querySelector('.pick').replaceWith(themePicker(id))
            }),
            h('span', { class: 'box' },
              h('strong', {}, id),
              h('small', {}, desc),
              h('small', {}, `Pozostało do wylosowania: ${remaining(id)} z ${pools[id].length}`))))),
      themePicker(chosen),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'primary', onclick: draw }, 'Losuj 5 słów'),
        redraw && h('button', { type: 'button', class: 'secondary', onclick: () => setChoosing(false) }, 'Zostaw dzisiejsze słowa'))
    ];
  }

  // Kafelek azulejo: narożne ćwiartki rozet łączą się z sąsiednimi kafelkami w większy wzór.
  function tileArt() {
    const corner = `
      <path class="line" d="M60 0A60 60 0 0 1 0 60" stroke-width="4"/>
      <path class="line" d="M68 0A68 68 0 0 1 0 68" stroke-width="1.5"/>
      <path class="fill" d="M12 12Q13 38 42 42Q38 13 12 12Z"/>
      <path class="fill" d="M18 0Q33 13 51 0ZM0 18Q13 33 0 51Z"/>
      <path class="dot" d="M0 0H13A13 13 0 0 1 0 13Z"/>`;
    // Ozdobnik krawędzi tylko u góry i u dołu, żeby boki zostały wolne dla długich słów.
    const edge = '<path class="fill" d="M82 0Q97 4 100 22Q103 4 118 0Z"/>';
    const corners = [0, 90, 180, 270].map(a =>
      `<g transform="rotate(${a} 100 100)">${corner}${a % 180 ? '' : edge}</g>`).join('');
    const art = document.createElement('template');
    art.innerHTML = `<svg class="art" viewBox="0 0 200 200" aria-hidden="true">${corners}</svg>`;
    return art.content.firstChild;
  }

  function wordsView(today) {
    const list = today.words.map(w => words.get(w)).filter(Boolean);
    const panel = h('div', { 'aria-live': 'polite' }, entry(list[selected]));
    const buttons = list.map((w, i) => h('button', {
      type: 'button', lang: 'pt-PT', 'aria-current': String(i === selected),
      onclick: () => {
        selected = i;
        buttons.forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
        panel.replaceChildren(entry(list[i]));
      }
    }, tileArt(), h('span', {}, w.word)));
    return [
      h('h2', {}, `Słowa na dziś, poziom ${today.level}`),
      h('p', { class: 'lead' }, longDate(today.date)),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'secondary change', onclick: () => setChoosing(true) }, 'Zmień poziom')),
      h('ol', { class: 'azulejos' }, buttons.map(b => h('li', {}, b))),
      panel
    ];
  }

  const plain = s => s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // ---------- Przenoszenie postępów ----------
  async function exportProgress() {
    if (storageOk) state = load();
    // .txt, bo Android nie pozwala udostępniać plików .json
    const file = new File([JSON.stringify({ app: STORE_KEY, ...state })],
      `cinco-palavras-${dateKey()}.txt`, { type: 'text/plain' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch (e) {
        if (e.name === 'AbortError') return; // anulowane przez użytkownika
      }
    }
    const url = URL.createObjectURL(file);
    const a = h('a', { href: url, download: file.name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  // Zwraca oczyszczone dane albo null, gdy plik nie zawiera postępów.
  function parseProgress(text) {
    let data;
    try { data = JSON.parse(text); } catch (_) { return null; }
    if (!data || !Array.isArray(data.draws)) return null;
    const byDate = new Map();
    for (const d of data.draws) {
      if (!d || !DAY.test(d.date) || !LEVELS[d.level] || !Array.isArray(d.words)) continue;
      const known = d.words.filter(w => words.has(w));
      if (known.length) byDate.set(d.date, { date: d.date, level: d.level, words: known });
    }
    const map = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
    const cards = map(data.cards);
    const solved = map(data.solved);
    if (!byDate.size && !Object.keys(cards).length && !Object.keys(solved).length) return null;
    return {
      level: LEVELS[data.level] ? data.level : 'A1',
      draws: [...byDate.values()].sort((a, b) => a.date < b.date ? -1 : 1),
      cards, solved, days: map(data.days)
    };
  }

  function replaceState(next) {
    state = next;
    session = null;
    selected = 0;
    save();
    render();
  }

  function transferView() {
    const status = h('div', { class: 'status', role: 'status' });
    const count = s => new Set(s.draws.flatMap(d => d.words)).size;
    const picker = h('input', {
      type: 'file', hidden: true, onchange: async () => {
        const file = picker.files[0];
        picker.value = '';
        if (!file) return;
        const next = parseProgress(await file.text().catch(() => ''));
        if (!next) {
          status.replaceChildren(h('p', {}, 'W tym pliku nie ma postępów z tej aplikacji. Wybierz plik „cinco-palavras-….txt”.'));
          return;
        }
        const last = next.draws.length ? longDate(next.draws[next.draws.length - 1].date) : 'brak';
        status.replaceChildren(
          h('p', {}, `Słowa w pliku: ${count(next)}, ostatnie losowanie: ${last}. Zastąpią postępy na tym urządzeniu (słowa: ${count(state)}).`),
          h('div', { class: 'actions' },
            h('button', {
              type: 'button', class: 'primary', onclick: () => {
                const previous = state;
                replaceState(next);
                const place = main.querySelector('.status');
                place.replaceChildren(h('p', {}, 'Postępy wczytane.'), h('div', { class: 'actions' },
                  h('button', { type: 'button', class: 'secondary', onclick: () => replaceState(previous) }, 'Cofnij wczytanie')));
                place.querySelector('button').focus();
              }
            }, 'Zastąp postępy'),
            h('button', { type: 'button', class: 'secondary', onclick: () => status.replaceChildren() }, 'Anuluj')));
        status.querySelector('button').focus();
      }
    });
    return h('section', { class: 'transfer' },
      h('h3', {}, 'Kopia i przenoszenie postępów'),
      h('p', { class: 'lead' }, 'Postępy są zapisane tylko na tym urządzeniu. Zapisz je do pliku, żeby mieć kopię albo wczytać je na innym urządzeniu.'),
      h('div', { class: 'actions' },
        (state.draws.length > 0 || state.days) && h('button', { type: 'button', class: 'secondary', onclick: exportProgress }, 'Zapisz do pliku'),
        h('button', { type: 'button', class: 'secondary', onclick: () => picker.click() }, 'Wczytaj z pliku')),
      picker, status);
  }

  function historyView() {
    if (!state.draws.length) {
      return [h('h2', {}, 'Historia'),
        h('p', { class: 'lead' }, 'Tu pojawią się wylosowane słowa. Zacznij od losowania w zakładce „Słówka”.'),
        transferView()];
    }
    const results = h('div', {});
    const show = query => {
      const q = plain(query.trim());
      const groups = [...state.draws].reverse().map(d => {
        const list = d.words.map(w => words.get(w)).filter(w =>
          w && (!q || plain(w.word).includes(q) || w.senses.some(s => plain(s.pl).includes(q))));
        return list.length && h('section', { class: 'draw' },
          h('h3', {}, longDate(d.date), h('span', {}, `, poziom ${d.level}`)),
          list.map(w => {
            const details = h('details', {},
              h('summary', {}, h('b', { lang: 'pt-PT' }, w.word), h('span', {}, w.senses.map(s => s.pl).join('; '))));
            details.addEventListener('toggle', () => {
              if (details.open && !details.querySelector('.entry')) details.append(entry(w));
            });
            return details;
          }));
      }).filter(Boolean);
      results.replaceChildren(...(groups.length ? groups : [h('p', { class: 'lead' }, 'Nie ma takiego słowa w historii.')]));
    };
    show('');
    const known = new Set(state.draws.flatMap(d => d.words)).size;
    return [
      h('h2', {}, 'Historia'),
      h('p', { class: 'lead' }, `Liczba poznanych słów: ${known}`),
      h('label', { class: 'search' }, 'Szukaj po portugalsku lub po polsku',
        h('input', { type: 'search', oninput: e => show(e.target.value) })),
      results,
      transferView()
    ];
  }

  // ---------- Gramatyka ----------
  const GRAMMAR = { A1: window.GRAMMAR_A1 }; // każdy poziom to osobna zakładka
  const DETAILS = { A1: window.GRAMMAR_A1_DETAILS }; // omówienia szczegółowe według id tematu
  let grammarLevel = 'A1';
  let topic = -1; // -1: lista tematów

  // Fragmenty między gwiazdkami są po portugalsku.
  const inline = text => text.split('*').map((part, i) => i % 2 ? h('i', { lang: 'pt-PT' }, part) : part);

  function grammarBlock(b) {
    if (typeof b === 'string') return h('p', {}, inline(b));
    if (b.part) return h('h3', { class: 'part' }, b.part);
    if (b.h) return h('h3', {}, b.h);
    if (b.tip) return h('p', { class: 'tip' }, inline(b.tip));
    if (b.ex) {
      return h('ul', { class: 'examples' }, b.ex.map(([pt, pl]) => h('li', {},
        h('div', {}, h('p', { lang: 'pt-PT' }, pt), h('p', { class: 'pl' }, pl)), sayButton(pt))));
    }
    const { head, rows, pl = [] } = b.table;
    return h('div', { class: 'table' }, h('table', {},
      head.some(Boolean) && h('thead', {}, h('tr', {}, head.map(c => c ? h('th', { scope: 'col' }, inline(c)) : h('td', {})))),
      h('tbody', {}, rows.map(r => h('tr', {}, r.map((c, i) =>
        h(i ? 'td' : 'th', { scope: i ? null : 'row', lang: pl.includes(i) ? null : 'pt-PT' }, c)))))));
  }

  function jump(target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  const contents = headings => h('ul', { class: 'contents', 'aria-label': 'Spis treści' }, headings.map(x =>
    h('li', {}, h('button', { type: 'button', onclick: () => jump(x) }, x.textContent))));

  let drill = null; // { keys, index, right } w trakcie ćwiczenia tematu
  const STAGES = ['wybór słowa', 'wpisywanie', 'układanie zdań'];

  function openTopic(index) {
    const previous = topic;
    drill = null;
    topic = index;
    render();
    if (index < 0) {
      main.querySelectorAll('.topics button')[previous].focus();
      return;
    }
    window.scrollTo(0, 0);
    const title = main.querySelector('h2');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }

  function openLevel(level) {
    grammarLevel = level;
    topic = -1;
    render();
    main.querySelector('.level-tabs [aria-current]').focus();
  }

  // ---------- Ćwiczenia ----------
  const exercisesOf = t => topicExercises.get(`${grammarLevel}/${t.id}`) || [];
  const tidy = s => s.toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ').trim();

  function shuffled(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Pełne zdanie po uzupełnieniu; układane zdania są w danych bez wielkiej litery i kropki.
  function fullSentence(ex) {
    const answer = ex.answers[0];
    if (ex.kind !== 'u') return ex.text.replace('___', answer);
    return answer[0].toUpperCase() + answer.slice(1) + (answer.endsWith('?') ? '' : '.');
  }

  // onAnswer(ok) zapisuje wynik od razu, onNext przechodzi dalej po przeczytaniu wyjaśnienia.
  function exerciseCard(ex, onAnswer, onNext) {
    const feedback = h('div', { role: 'status' });
    const work = h('div', { class: 'work' });
    let done = false;

    const finish = (given, ok) => {
      if (done) return;
      done = true;
      work.querySelectorAll('button, input').forEach(x => { x.disabled = true; });
      work.querySelectorAll('.hint, .letters, .actions').forEach(x => x.remove());
      onAnswer(ok);
      const next = h('button', { type: 'button', class: 'primary', onclick: onNext }, 'Dalej');
      const sentence = fullSentence(ex);
      feedback.replaceChildren(h('div', { class: 'verdict' },
        h('p', { class: 'result' }, ok ? 'Dobrze!' : 'Jeszcze nie.'),
        !ok && h('p', {}, 'Twoja odpowiedź: ', h('span', { lang: 'pt-PT' }, given)),
        h('div', { class: 'definition' }, h('p', { lang: 'pt-PT' }, sentence), sayButton(sentence)),
        h('p', {}, inline(ex.why)),
        h('div', { class: 'actions' }, next)));
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest' });
    };

    if (ex.kind === 'w') {
      work.append(h('div', { class: 'options', lang: 'pt-PT' }, shuffled([ex.answers[0], ...ex.extra.split(', ')]).map(o =>
        h('button', {
          type: 'button', onclick: e => { e.currentTarget.classList.add('chosen'); finish(o, o === ex.answers[0]); }
        }, o))));
    } else if (ex.kind === 'p') {
      const input = h('input', {
        type: 'text', class: 'typed', lang: 'pt-PT', 'aria-label': 'Brakujące słowo',
        autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false'
      });
      const note = h('p', { class: 'hint', role: 'status' });
      let warned = false;
      const letter = l => h('button', {
        type: 'button', 'aria-label': `Wstaw ${l}`, onclick: () => {
          input.setRangeText(l, input.selectionStart, input.selectionEnd, 'end');
          input.focus();
        }
      }, l);
      work.append(h('form', {
        onsubmit: e => {
          e.preventDefault();
          const given = tidy(input.value);
          if (!given) { input.focus(); return; }
          const ok = ex.answers.some(a => tidy(a) === given);
          // Za sam brak znaku nad literą jest jedna dodatkowa próba.
          if (!ok && !warned && ex.answers.some(a => plain(tidy(a)) === plain(given))) {
            warned = true;
            note.textContent = 'Prawie. Sprawdź znaki przy literach i spróbuj jeszcze raz.';
            input.focus();
            return;
          }
          finish(input.value.trim(), ok);
        }
      },
      input,
      h('div', { class: 'letters', lang: 'pt-PT' }, [...'áàâãçéêíóôõú'].map(letter)),
      h('p', { class: 'hint' }, `Podpowiedź: ${ex.extra}`),
      note,
      h('div', { class: 'actions' }, h('button', { type: 'submit', class: 'primary' }, 'Sprawdź'))));
    } else {
      const words = ex.answers[0].replace(/[,?]/g, '').split(' ');
      const tokens = shuffled(ex.spare ? [...words, ex.spare] : words);
      const chosen = [];
      const built = h('div', { class: 'chips built', lang: 'pt-PT', role: 'group', 'aria-label': 'Twoje zdanie' });
      const pool = h('div', { class: 'chips', lang: 'pt-PT', role: 'group', 'aria-label': 'Słowa do ułożenia' });
      const check = h('button', {
        type: 'button', class: 'primary', onclick: () => {
          const given = chosen.map(i => tokens[i]).join(' ');
          if (chosen.length < words.length) return;
          finish(given, ex.answers.some(a => tidy(a.replace('?', '')) === tidy(given)));
        }
      }, 'Sprawdź');
      const focusNext = () => (chosen.length < words.length && pool.querySelector('button') || check).focus();
      const show = () => {
        built.replaceChildren(...chosen.map((t, i) => h('button', {
          type: 'button', onclick: () => { chosen.splice(i, 1); show(); focusNext(); }
        }, tokens[t])));
        pool.replaceChildren(...tokens.map((t, i) => chosen.includes(i) ? null : h('button', {
          type: 'button', onclick: () => { chosen.push(i); show(); focusNext(); }
        }, t)).filter(Boolean));
        check.disabled = chosen.length < words.length;
      };
      show();
      work.append(built, pool, h('p', { class: 'hint' }, `${ex.spare ? 'Jedno słowo jest zbędne. ' : ''}Naciskaj słowa po kolei. Naciśnij słowo w zdaniu, żeby je cofnąć.`),
        h('div', { class: 'actions' }, check));
    }

    const tasks = { w: 'Wybierz brakujące słowo', p: 'Wpisz brakujące słowo', u: 'Ułóż zdanie po portugalsku' };
    return h('article', { class: 'flash exercise' },
      h('p', { class: 'task' }, tasks[ex.kind]),
      ex.kind === 'u'
        ? h('p', { class: 'sentence' }, ex.pl)
        : [h('p', { class: 'sentence', lang: 'pt-PT' }, ex.text.split('___').flatMap((part, i) =>
            i ? [h('span', { class: 'blank' }, '\u00a0'), part] : [part])),
          h('p', { class: 'translation' }, ex.pl)],
      work, feedback);
  }

  const coarse = matchMedia('(pointer: coarse)');

  // Na telefonie bez fokusu w polu, żeby klawiatura nie zasłoniła zdania.
  function focusTask() {
    const input = !coarse.matches && main.querySelector('.exercise .typed');
    const target = input || main.querySelector('h2');
    if (!input) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function showDrill() {
    render();
    focusTask();
  }

  const unsolved = keys => keys.filter(k => !(state.solved && state.solved[k]));

  // Stopnie trudności idą po kolei, a w każdym stopniu kolejność jest za każdym razem losowa.
  // Bez «all» po przerwie zostają tylko ćwiczenia jeszcze nierozwiązane.
  function startDrill(all) {
    const every = exercisesOf(GRAMMAR[grammarLevel][topic]);
    const left = unsolved(every);
    const pool = all || !left.length ? every : left;
    drill = { index: 0, right: 0, keys: STAGES.flatMap((_, i) => shuffled(pool.filter(k => exercises.get(k).stage === i + 1))) };
    showDrill();
  }

  function drillButtons(t) {
    const keys = exercisesOf(t);
    const left = unsolved(keys).length;
    const begun = left > 0 && left < keys.length;
    return [
      h('button', { type: 'button', class: 'primary', onclick: () => startDrill(false) }, begun ? `Ćwicz dalej (zostało ${left})` : 'Ćwicz ten temat'),
      begun && h('button', { type: 'button', class: 'secondary', onclick: () => startDrill(true) }, 'Ćwicz od początku')
    ];
  }

  function drillView(t) {
    const { keys } = drill;
    const back = h('button', { type: 'button', class: 'secondary', onclick: () => openTopic(topic) }, 'Wróć do wyjaśnień');
    if (drill.index >= keys.length) {
      const wrong = keys.length - drill.right;
      const next = GRAMMAR[grammarLevel][topic + 1];
      return [
        h('h2', {}, `Ćwiczenia: ${t.title}`),
        h('p', { class: 'lead' }, `Dobre odpowiedzi: ${drill.right} z ${keys.length}.`),
        h('p', { class: 'lead' }, wrong
          ? 'Ćwiczenia z błędem wrócą jutro w zakładce „Powtórki” i będą wracać codziennie, aż odpowiesz dobrze.'
          : 'Wszystko dobrze. Możesz przejść do kolejnego tematu.'),
        h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'primary', onclick: () => startDrill(true) }, 'Ćwicz jeszcze raz'),
          back,
          next && h('button', { type: 'button', class: 'secondary', onclick: () => openTopic(topic + 1) }, `Następny temat: ${next.title}`))
      ];
    }
    const key = keys[drill.index];
    const { stage } = exercises.get(key);
    return [
      h('div', { class: 'actions back' }, back),
      h('h2', {}, `Ćwiczenia: ${t.title}`),
      h('p', { class: 'lead' }, `Ćwiczenie ${drill.index + 1} z ${keys.length}. Stopień ${stage} z ${STAGES.length}: ${STAGES[stage - 1]}.`),
      exerciseCard(exercises.get(key), ok => {
        saveExercise(key, ok);
        drill.index++;
        if (ok) drill.right++;
      }, showDrill)
    ];
  }

  function grammarView() {
    const topics = GRAMMAR[grammarLevel];
    if (topic >= 0 && drill) return drillView(topics[topic]);
    if (topic < 0) {
      return [
        h('h2', {}, 'Gramatyka'),
        h('nav', { class: 'level-tabs', 'aria-label': 'Poziom' }, Object.keys(GRAMMAR).map(level =>
          h('button', {
            type: 'button', 'aria-current': level === grammarLevel && 'true', onclick: () => openLevel(level)
          }, level))),
        h('p', { class: 'lead' }, 'Tematy są ułożone jak w kursie, od podstaw do trudniejszych. Możesz iść po kolei albo otworzyć dowolny.'),
        h('ol', { class: 'topics' }, topics.map((t, i) => h('li', {},
          h('button', { type: 'button', onclick: () => openTopic(i) },
            h('span', { class: 'number' }, i + 1),
            h('span', {}, h('b', {}, t.title), h('small', { lang: 'pt-PT' }, t.hint),
              h('small', {}, `Ćwiczenia: ${solvedIn(exercisesOf(t))} z ${exercisesOf(t).length}`))))))
      ];
    }
    const t = topics[topic];
    const details = DETAILS[grammarLevel][t.id] || [];
    const article = h('article', { class: 'grammar' },
      [...t.body, ...(details.length ? [{ part: 'Ujęcie szczegółowe' }] : []), ...details].map(grammarBlock));
    const part = article.querySelector('.part');
    if (part) {
      part.after(contents([...article.querySelectorAll('h3')].filter(x =>
        part.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING)));
    }
    const step = (to, label) => topics[to] && h('button', { type: 'button', class: 'secondary', onclick: () => openTopic(to) },
      h('small', {}, label), topics[to].title);
    return [
      h('div', { class: 'actions back' },
        h('button', { type: 'button', class: 'secondary', onclick: () => openTopic(-1) }, `Wszystkie tematy ${grammarLevel}`)),
      h('h2', {}, t.title),
      h('p', { class: 'lead' }, `Temat ${topic + 1} z ${topics.length}`),
      h('div', { class: 'actions' },
        drillButtons(t),
        part && h('button', { type: 'button', class: 'secondary', onclick: () => jump(part) }, 'Przejdź do ujęcia szczegółowego')),
      article,
      h('div', { class: 'actions' },
        drillButtons(t)),
      h('div', { class: 'actions steps' }, step(topic - 1, 'Poprzedni temat'), step(topic + 1, 'Następny temat'))
    ];
  }

  // ---------- Fonetyka ----------
  let phoneticsGroup = 0;

  function openGroup(index) {
    phoneticsGroup = index;
    render();
    main.querySelector('.level-tabs [aria-current]').focus({ preventScroll: true });
  }

  function soundEntry(sound) {
    return h('section', { class: 'sound' },
      h('h3', {}, h('span', { class: 'symbol' }, `[${sound.s}]`), ' ', h('small', {}, sound.name)),
      h('p', {}, sound.how),
      h('p', { class: 'spelling' }, 'W pisowni: ', sound.spell),
      sayButton(sound.ex.map(e => e[0]).join('. '), 'Posłuchaj wszystkich'),
      h('ul', { class: 'examples' }, sound.ex.map(([word, ipa, pl]) => h('li', {},
        h('div', {},
          h('p', {}, h('b', { lang: 'pt-PT' }, word), ' ', h('span', { class: 'word-ipa' }, `/${ipa}/`)),
          h('p', { class: 'pl' }, pl)),
        sayButton(word)))));
  }

  function phoneticsView() {
    const group = window.PHONETICS[phoneticsGroup];
    const head = [
      h('h2', {}, 'Fonetyka'),
      h('nav', { class: 'level-tabs groups', 'aria-label': 'Grupy dźwięków' }, window.PHONETICS.map((g, i) =>
        h('button', { type: 'button', 'aria-current': i === phoneticsGroup && 'true', onclick: () => openGroup(i) }, g.tab)))
    ];
    if (group.body) {
      const article = h('article', { class: 'grammar' }, h('h3', { class: 'group-title' }, group.title), h('p', {}, inline(group.intro)));
      const blocks = group.body.map(grammarBlock);
      article.append(contents(blocks.filter(b => b.tagName === 'H3')), ...blocks);
      return [...head, article];
    }
    const entries = group.sounds.map(soundEntry);
    return [
      ...head,
      h('article', { class: 'grammar' },
        h('h3', { class: 'group-title' }, group.title),
        h('p', {}, inline(group.intro)),
        h('p', {}, 'Odsłuch czyta całe słowa, bo głos w przeglądarce nie wymawia pojedynczych głosek. Naciśnij symbol, żeby przejść do opisu.'),
        h('ul', { class: 'chart' }, group.sounds.map((s, i) => h('li', {},
          h('button', { type: 'button', 'aria-label': `${s.s}, ${s.name}`, onclick: () => jump(entries[i].querySelector('h3')) },
            h('span', {}, s.s), h('small', { lang: 'pt-PT' }, s.ex[0][0]))))),
        entries)
    ];
  }

  // ---------- Fiszki ----------
  let session = null; // { queue, total, answered, known, revealed }

  function startSession() {
    const due = reviewPlan().due;
    const batch = due.length ? due.slice(0, SESSION_MAX) : practiceBatch();
    for (let i = batch.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [batch[i], batch[j]] = [batch[j], batch[i]];
    }
    batch.sort((a, b) => failed(b) - failed(a));
    session = { queue: batch, total: batch.length, answered: 0, known: 0, revealed: false };
    render();
    focusReview();
  }

  function focusReview() {
    if (main.querySelector('.exercise')) { focusTask(); return; }
    const target = main.querySelector('.reveal, .answer') || main.querySelector('h2');
    if (target.tagName === 'H2') target.tabIndex = -1;
    target.focus();
  }

  function reveal() {
    session.revealed = true;
    render();
    focusReview();
  }

  function settle(known) {
    const c = session.queue.shift();
    (c.extra ? savePractice : saveGrade)(c, known);
    session.answered++;
    if (known) session.known++;
    session.revealed = false;
  }

  function nextCard() {
    render();
    focusReview();
  }

  function grade(known) {
    settle(known);
    nextCard();
  }

  function ptSide(w) {
    const article = POS[w.pos][0];
    return [
      h('p', { class: 'head', lang: 'pt-PT' }, article && h('span', { class: 'article' }, article + ' '), w.word),
      h('div', { class: 'pron' }, h('span', { class: 'ipa' }, `/${w.ipa}/`), sayButton(w.word, 'Posłuchaj'))
    ];
  }

  function plSide(w, hints) {
    const others = hints ? lookalikes(w) : [];
    return [
      h('ul', { class: 'gloss' }, w.senses.map(s => h('li', {}, s.pl))),
      // Bez rodzaju: zdradzałby rodzajnik, który trzeba sobie przypomnieć.
      hints && h('p', { class: 'pos' }, POS[w.pos][1].split(',')[0]),
      others.length > 0 && h('p', { class: 'pos' }, 'Nie chodzi o: ',
        h('span', { lang: 'pt-PT' }, others.map(o => o.word).join(', ')))
    ];
  }

  function gradeButton(known, c) {
    const days = INTERVALS[nextStep(c.step, known)];
    const when = c.extra && known ? 'termin bez zmian'
      : days === 1 ? 'wróci jutro' : `wróci za ${days} dni`;
    return h('button', { type: 'button', class: known ? 'primary' : 'secondary', onclick: () => grade(known) },
      known ? 'Pamiętam' : 'Nie pamiętam', h('small', {}, when));
  }

  function cardView() {
    const c = session.queue[0];
    if (c.ex) {
      return [
        h('h2', {}, 'Powtórki'),
        h('p', { class: 'lead' }, `Gramatyka, zadanie ${session.answered + 1} z ${session.total}`),
        exerciseCard(exercises.get(c.ex), settle, nextCard)
      ];
    }
    const w = words.get(c.word);
    const toPolish = c.dir === 'pt';
    return [
      h('h2', {}, 'Powtórki'),
      h('p', { class: 'lead' }, `Fiszka, zadanie ${session.answered + 1} z ${session.total}`),
      h('article', { class: 'flash' },
        h('p', { class: 'task' }, toPolish ? 'Co to znaczy po polsku?' : 'Jak to powiedzieć po portugalsku?'),
        toPolish ? ptSide(w) : plSide(w, true),
        session.revealed
          ? h('div', { class: 'answer', tabindex: '-1', 'aria-label': 'Odpowiedź', role: 'group' },
            toPolish ? plSide(w, false) : ptSide(w),
            h('ul', { class: 'examples' }, w.senses.map(s => h('li', {},
              h('div', {}, h('p', { lang: 'pt-PT' }, s.examples[0].pt), h('p', { class: 'pl' }, s.examples[0].tr)),
              sayButton(s.examples[0].pt)))))
          : h('div', { class: 'actions' },
            h('button', { type: 'button', class: 'primary reveal', onclick: reveal }, 'Pokaż odpowiedź')),
        session.revealed && h('div', { class: 'actions grades' }, gradeButton(false, c), gradeButton(true, c)))
    ];
  }

  function reviewView() {
    if (session && session.queue.length) return cardView();
    const { due, next, total } = reviewPlan();
    if (!total) {
      return [h('h2', {}, 'Powtórki'),
        h('p', { class: 'lead' }, 'Tu pojawią się fiszki z wylosowanymi słowami i ćwiczenia z gramatyki, w których był błąd. Zacznij od losowania w zakładce „Słówka”.')];
    }
    return [
      h('h2', {}, session ? 'Koniec sesji' : 'Powtórki'),
      session && h('p', { class: 'lead' }, `Zapamiętane: ${session.known} z ${session.total}.`),
      h('p', { class: 'lead' }, due.length
        ? `Zadania czekające na powtórkę: ${due.length}.${due.length > SESSION_MAX ? ` W jednej sesji będzie ich ${SESSION_MAX}.` : ''}`
        : `Zaplanowane na dziś powtórki są zrobione. Następne: ${longDate(next)}.`),
      !due.length && h('p', { class: 'lead' },
        'Możesz ćwiczyć dalej, ile razy chcesz, także słowa wylosowane dzisiaj. Dobra odpowiedź nie zmienia wtedy terminu powtórki, a „Nie pamiętam” przenosi fiszkę do najczęstszych.'),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'primary', onclick: startSession },
          !due.length ? 'Ćwicz dalej' : session ? 'Powtarzaj dalej' : 'Zacznij powtórki')),
      h('p', { class: 'lead rules' },
        `Nowe słowo wraca następnego dnia, a potem po ${INTERVALS.slice(1, -1).join(', ')} i ${INTERVALS[INTERVALS.length - 1]} dniach. Jeśli go nie pamiętasz, trafia do puli najczęstszych powtórek: wraca codziennie, na początku kolejki, aż je sobie przypomnisz. Każde słowo ćwiczysz w obu kierunkach, ale nie w tej samej sesji, żeby jedna strona nie podpowiadała drugiej.`),
      h('p', { class: 'lead' }, 'Ćwiczenia z gramatyki, w których był błąd, wracają tu według tych samych zasad.'),
      h('p', { class: 'lead keys' }, 'Fiszkę możesz ocenić klawiszami: 1 to „Nie pamiętam”, 2 to „Pamiętam”.')
    ];
  }

  document.addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (view !== 'review' || !session || !session.queue.length || !session.revealed) return;
    if (e.key === '1' || e.key === '2') { e.preventDefault(); grade(e.key === '2'); }
  });

  // ---------- Statystyki ----------
  const MASTERED = 3; // numer odstępu osiągany po dobrej odpowiedzi co najmniej tydzień po poprzedniej

  function studyDays() {
    const days = new Set([...state.draws.map(d => d.date), ...Object.keys(state.days || {})]);
    // Powtórki sprzed wprowadzenia statystyk zostawiły tylko dzień ostatniej oceny.
    for (const c of Object.values(state.cards)) if (c && DAY.test(c.last)) days.add(c.last);
    return days;
  }

  // Dzisiejszy dzień bez nauki nie przerywa jeszcze serii.
  function streak(days) {
    let day = dateKey();
    if (!days.has(day)) day = addDays(day, -1);
    let n = 0;
    while (days.has(day)) { n++; day = addDays(day, -1); }
    return n;
  }

  function wordStats() {
    return [...firstDraws()].map(([w, date]) => {
      const pair = ['pt', 'pl'].map(dir => ({ ...card(w, dir, date), miss: (state.cards[`${dir}:${w}`] || {}).miss || 0 }));
      return {
        w: words.get(w),
        mastered: pair.every(c => c.step >= MASTERED),
        // Pomyłki sprzed wprowadzenia licznika widać tylko po ostatniej ocenie.
        miss: pair.reduce((n, c) => n + (c.miss || (failed(c) ? 1 : 0)), 0)
      };
    });
  }

  function statsView() {
    const days = studyDays();
    const stats = wordStats();
    const mastered = stats.filter(s => s.mastered).length;
    const hardest = stats.filter(s => s.miss).sort((a, b) => b.miss - a.miss).slice(0, 10);
    const allExercises = [...exercises.keys()];
    const figure = (label, value) => h('div', {}, h('dt', {}, label), h('dd', {}, value));
    if (!days.size) {
      return [h('h2', {}, 'Statystyki'),
        h('p', { class: 'lead' }, 'Tu zobaczysz swoje postępy. Zacznij od losowania w zakładce „Słówka” albo od ćwiczeń w zakładce „Gramatyka”.')];
    }
    return [
      h('h2', {}, 'Statystyki'),
      h('dl', { class: 'figures' },
        figure('Dni nauki z rzędu', streak(days)),
        figure('Wszystkie dni nauki', days.size),
        figure('Poznane słowa', stats.length),
        figure('Opanowane słowa', mastered),
        figure('Rozwiązane ćwiczenia', `${solvedIn(allExercises)} z ${allExercises.length}`),
        figure('Ćwiczenia w powtórkach', exerciseCards().length)),
      h('section', { class: 'stats' },
        h('p', { class: 'lead' }, 'Opanowane słowo to takie, które pamiętasz w obu kierunkach także po tygodniu przerwy. Dzień nauki to dzień z losowaniem, powtórką lub ćwiczeniem.'),
        h('h3', {}, 'Słowa według poziomów'),
        h('div', { class: 'table' }, h('table', {},
          h('thead', {}, h('tr', {}, ['Poziom', 'Poznane', 'Opanowane', 'W bazie'].map(c => h('th', { scope: 'col' }, c)))),
          h('tbody', {}, Object.keys(LEVELS).map(level => {
            const own = stats.filter(s => s.w.level === level);
            return h('tr', {}, h('th', { scope: 'row' }, level),
              [own.length, own.filter(s => s.mastered).length, pools[level].length].map(n => h('td', {}, n)));
          })))),
        h('h3', {}, 'Najtrudniejsze słowa'),
        hardest.length
          ? h('ul', { class: 'examples' }, hardest.map(({ w, miss }) => h('li', {},
            h('div', {},
              h('p', {}, h('b', { lang: 'pt-PT' }, w.word), ': ', w.senses.map(s => s.pl).join('; ')),
              h('p', { class: 'pl' }, `Pomyłki: ${miss}`)),
            sayButton(w.word))))
          : h('p', { class: 'lead' }, 'Na razie żadne. Pojawią się tu słowa, przy których wybierzesz „Nie pamiętam”.'))
    ];
  }

  // ---------- Strona powitalna ----------
  const GREETING = 'Olá! Vamos aprender português?';
  const TABS = [
    ['today', 'Słówka', 'cinco por dia', 'Pięć kafelków, pięć nowych słów. Wybierz poziom i temat, odsłoń je i posłuchaj, jak brzmią w prawdziwych zdaniach.'],
    ['review', 'Powtórki', 'outra vez!', 'Tu słowa i gramatyka zostają w głowie. Znane wracają coraz rzadziej, a oporne codziennie, aż się poddadzą.'],
    ['grammar', 'Gramatyka', 'sou ou estou?', 'Od pierwszego „jestem” po czas przeszły. Przeczytaj wyjaśnienie, zejdź głębiej, jeśli chcesz, i od razu sprawdź się w ćwiczeniach.'],
    ['phonetics', 'Fonetyka', 'pão, não, coração', 'Szumiące „s”, znikające „e” i nosowe „ão”. Poznaj każdy dźwięk, posłuchaj go i powtórz na głos.'],
    ['history', 'Historia', 'até agora', 'Zobacz, ile już za Tobą. Znajdź dowolne poznane słowo i zabierz postępy na inne urządzenie.'],
    ['stats', 'Statystyki', 'passo a passo', 'Dni z rzędu, opanowane słowa i te, które wciąż się wymykają. Krok po kroku widać, jak daleko zaszedłeś.']
  ];

  function homeView() {
    return [
      h('div', { class: 'greeting' },
        h('h2', { lang: 'pt-PT' }, GREETING),
        h('p', { class: 'lead' }, 'Cześć! Uczymy się portugalskiego?'),
        sayButton(GREETING, 'Posłuchaj')),
      h('section', { class: 'motto' },
        h('blockquote', { lang: 'la' }, 'Repetitio est mater studiorum'),
        h('p', { class: 'motto-pl' }, 'Powtarzanie jest matką nauki'),
        h('p', {}, 'Dziś powtarzasz. Jutro pamiętasz. Z czasem mówisz biegle.')),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'primary', onclick: () => goTo('today') },
          todaysDraw() ? 'Zobacz dzisiejsze słowa' : 'Wylosuj słowa na dziś')),
      h('h3', { class: 'tabs-title' }, 'Co znajdziesz w zakładkach'),
      h('ul', { class: 'tabs-list' }, TABS.map(([id, name, phrase, text]) => h('li', {},
        h('button', { type: 'button', onclick: () => goTo(id) },
          h('span', {}, h('b', {}, name), h('small', { lang: 'pt-PT' }, phrase)), h('span', {}, text)))))
    ];
  }

  function goTo(next) {
    if (view === 'grammar') { topic = -1; drill = null; } // ponowne kliknięcie zakładki wraca do listy
    view = next;
    choosing = false;
    if (session && !session.queue.length) session = null; // przerwaną sesję można dokończyć
    render();
    window.scrollTo(0, 0);
    // Przycisk ze strony powitalnej już nie istnieje, więc fokus przechodzi na zakładkę.
    if (document.activeElement === document.body && view !== 'home') {
      document.querySelector(`.top nav [data-view="${view}"]`).focus({ preventScroll: true });
    }
  }

  function render() {
    shownDate = dateKey();
    const today = todaysDraw();
    const content = view === 'home' ? homeView()
      : view === 'history' ? historyView()
      : view === 'review' ? reviewView()
      : view === 'stats' ? statsView()
      : view === 'grammar' ? grammarView()
      : view === 'phonetics' ? phoneticsView()
      : today && !choosing ? wordsView(today) : drawView();
    // Na stronie powitalnej komunikaty są na końcu, żeby zaczynała się od przywitania.
    main.replaceChildren(...(view === 'home' ? [...content, ...notices()] : [...notices(), ...content]).filter(Boolean));
    const waiting = reviewPlan().due.length;
    document.getElementById('due').textContent = waiting ? ` (${waiting})` : '';
    document.querySelectorAll('.top nav button').forEach(b => {
      if (b.dataset.view === view) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  document.querySelectorAll('.top nav button').forEach(b => b.addEventListener('click', () => goTo(b.dataset.view)));
  document.getElementById('home').addEventListener('click', () => goTo('home'));

  // Motyw jest ustawieniem urządzenia, więc nie trafia do pliku z postępami.
  const root = document.documentElement;
  const themeButton = document.getElementById('theme');
  function showTheme() {
    const portugal = root.dataset.theme === 'portugal';
    const other = portugal ? 'Azulejos' : 'Portugalia';
    themeButton.querySelector('span').textContent = other;
    themeButton.title = `Zmień wygląd na: ${other}`;
    themeButton.setAttribute('aria-label', themeButton.title);
    document.querySelector('meta[name="theme-color"]').content = portugal ? '#04613a' : '#1f459c';
  }
  themeButton.addEventListener('click', () => {
    if (root.dataset.theme === 'portugal') delete root.dataset.theme;
    else root.dataset.theme = 'portugal';
    try { localStorage.setItem(STORE_KEY + '-motyw', root.dataset.theme || 'azulejos'); } catch (_) { /* motyw zadziała do zamknięcia strony */ }
    showTheme();
  });
  showTheme();

  // Strona otwarta przez noc: po powrocie pokaż nowy dzień.
  const checkDay = () => {
    if (dateKey() !== shownDate) { selected = 0; choosing = false; render(); }
  };
  document.addEventListener('visibilitychange', checkDay);
  setInterval(checkDay, 60000);
  window.addEventListener('storage', e => {
    if (e.key === STORE_KEY) { state = load(); render(); }
  });

  if (window.speechSynthesis) {
    speechSynthesis.onvoiceschanged = findVoice; // starsze Safari nie ma tu addEventListener
    // Na telefonach lista głosów bywa gotowa dopiero po chwili, czasem bez zdarzenia.
    for (const ms of [500, 1500, 4000]) setTimeout(findVoice, ms);
  }
  findVoice();
  render();

  // Tylko pod adresem internetowym; przy otwarciu z dysku nie jest to potrzebne ani możliwe.
  if (location.protocol.startsWith('http')) {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }
})();
