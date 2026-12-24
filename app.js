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
    pron: ['', 'zaimek'],
    interj: ['', 'wykrzyknik, zwrot']
  };

  // ---------- Baza słów ----------
  const words = new Map(); // klucz: słowo
  const pools = {};
  for (const level of Object.keys(LEVELS)) {
    pools[level] = [];
    for (const line of window.WORDS_RAW[level].trim().split('\n')) {
      const [word, pos, ipa, senses, definition] = line.trim().split(' | ');
      words.set(word, {
        word, pos, ipa, definition, level,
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

  function timesDrawn(level) {
    const counts = new Map(pools[level].map(w => [w, 0]));
    for (const draw of state.draws) {
      for (const w of draw.words) if (counts.has(w)) counts.set(w, counts.get(w) + 1);
    }
    return counts;
  }

  // Słowo wraca dopiero wtedy, gdy wszystkie pozostałe z poziomu też już były.
  function pickWords(level) {
    const counts = timesDrawn(level);
    const shuffled = [...pools[level]];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.sort((a, b) => counts.get(a) - counts.get(b)).slice(0, PER_DAY);
  }

  function remaining(level) {
    const values = [...timesDrawn(level).values()];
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
    due.sort((a, b) => failed(b) - failed(a) || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
    return { due, next, total: first.size };
  }

  const nextStep = (step, known) => known ? Math.min(step + 1, INTERVALS.length - 1) : 0;

  // Liczy się pierwsza ocena danego dnia, także gdy aplikacja jest otwarta w dwóch kartach.
  function saveGrade(c, known) {
    if (storageOk) state = load(); // inna karta przeglądarki mogła coś zapisać
    const today = dateKey();
    const key = `${c.dir}:${c.word}`;
    if (state.cards[key] && state.cards[key].last === today) return;
    const step = nextStep(c.step, known);
    state.cards[key] = { step, due: addDays(today, INTERVALS[step]), last: today };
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
    const times = c => counts[`${c.dir}:${c.word}`] || 0;
    const order = (a, b) => failed(b) - failed(a) || a.times - b.times || a.step - b.step || a.random - b.random;
    return [...firstDraws()].map(([w, date]) => {
      const pair = ['pt', 'pl'].map(dir => {
        const c = card(w, dir, date);
        return { ...c, extra: true, times: times(c), random: Math.random() };
      });
      const c = pair.sort(order)[0];
      return { ...c, times: pair[0].times + pair[1].times };
    }).sort(order).slice(0, SESSION_MAX);
  }

  // Dobra odpowiedź ponad plan nie wydłuża odstępu, zła skraca go do jednego dnia.
  function savePractice(c, known) {
    if (storageOk) state = load();
    const today = dateKey();
    const key = `${c.dir}:${c.word}`;
    const counts = practiceCounts();
    state.practice = { date: today, counts: { ...counts, [key]: (counts[key] || 0) + 1 } };
    if (!known) state.cards[key] = { step: 0, due: addDays(today, INTERVALS[0]), last: today };
    save();
  }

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
      state.draws.push({ date: dateKey(), level, words: pickWords(level) });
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

  function drawView() {
    const redraw = Boolean(todaysDraw());
    return [
      h('h2', {}, redraw ? 'Zmień poziom' : 'Wylosuj słowa na dziś'),
      h('p', { class: 'lead' }, redraw
        ? 'Wybierz poziom i wylosuj ponownie. Nowe słowa zastąpią dzisiejsze, a dotychczasowe wrócą do puli.'
        : 'Wybierz poziom, z którego wylosujemy pięć słów na dziś.'),
      h('fieldset', { class: 'levels' },
        h('legend', {}, 'Poziom'),
        Object.entries(LEVELS).map(([id, desc]) =>
          h('label', { class: 'level' },
            h('input', { type: 'radio', name: 'level', value: id, checked: id === (LEVELS[state.level] ? state.level : 'A1') }),
            h('span', { class: 'box' },
              h('strong', {}, id),
              h('small', {}, desc),
              h('small', {}, `Pozostało do wylosowania: ${remaining(id)} z ${pools[id].length}`))))),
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
    if (!byDate.size) return null;
    const cards = data.cards && typeof data.cards === 'object' && !Array.isArray(data.cards) ? data.cards : {};
    return {
      level: LEVELS[data.level] ? data.level : 'A1',
      draws: [...byDate.values()].sort((a, b) => a.date < b.date ? -1 : 1),
      cards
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
        const last = next.draws[next.draws.length - 1].date;
        status.replaceChildren(
          h('p', {}, `Słowa w pliku: ${count(next)}, ostatnie losowanie: ${longDate(last)}. Zastąpią postępy na tym urządzeniu (słowa: ${count(state)}).`),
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
        state.draws.length > 0 && h('button', { type: 'button', class: 'secondary', onclick: exportProgress }, 'Zapisz do pliku'),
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

  function openTopic(index) {
    const previous = topic;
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

  function grammarView() {
    const topics = GRAMMAR[grammarLevel];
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
            h('span', {}, h('b', {}, t.title), h('small', { lang: 'pt-PT' }, t.hint))))))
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
      part && h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'secondary', onclick: () => jump(part) }, 'Przejdź do ujęcia szczegółowego')),
      article,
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
    const target = main.querySelector('.reveal, .answer') || main.querySelector('h2');
    if (target.tagName === 'H2') target.tabIndex = -1;
    target.focus();
  }

  function reveal() {
    session.revealed = true;
    render();
    focusReview();
  }

  function grade(known) {
    const c = session.queue.shift();
    (c.extra ? savePractice : saveGrade)(c, known);
    session.answered++;
    if (known) session.known++;
    session.revealed = false;
    render();
    focusReview();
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
    const w = words.get(c.word);
    const toPolish = c.dir === 'pt';
    return [
      h('h2', {}, 'Powtórki'),
      h('p', { class: 'lead' }, `Fiszka ${session.answered + 1} z ${session.total}`),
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
        h('p', { class: 'lead' }, 'Tu pojawią się fiszki z wylosowanymi słowami. Zacznij od losowania w zakładce „Słówka”.')];
    }
    return [
      h('h2', {}, session ? 'Koniec sesji' : 'Powtórki'),
      session && h('p', { class: 'lead' }, `Zapamiętane: ${session.known} z ${session.total}.`),
      h('p', { class: 'lead' }, due.length
        ? `Fiszki czekające na powtórkę: ${due.length}.${due.length > SESSION_MAX ? ` W jednej sesji będzie ich ${SESSION_MAX}.` : ''}`
        : `Zaplanowane na dziś powtórki są zrobione. Następne: ${longDate(next)}.`),
      !due.length && h('p', { class: 'lead' },
        'Możesz ćwiczyć dalej, ile razy chcesz, także słowa wylosowane dzisiaj. Dobra odpowiedź nie zmienia wtedy terminu powtórki, a „Nie pamiętam” przenosi fiszkę do najczęstszych.'),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'primary', onclick: startSession },
          !due.length ? 'Ćwicz dalej' : session ? 'Powtarzaj dalej' : 'Zacznij powtórki')),
      h('p', { class: 'lead rules' },
        `Nowe słowo wraca następnego dnia, a potem po ${INTERVALS.slice(1, -1).join(', ')} i ${INTERVALS[INTERVALS.length - 1]} dniach. Jeśli go nie pamiętasz, trafia do puli najczęstszych powtórek: wraca codziennie, na początku kolejki, aż je sobie przypomnisz. Każde słowo ćwiczysz w obu kierunkach, ale nie w tej samej sesji, żeby jedna strona nie podpowiadała drugiej.`),
      h('p', { class: 'lead keys' }, 'Fiszkę możesz ocenić klawiszami: 1 to „Nie pamiętam”, 2 to „Pamiętam”.')
    ];
  }

  document.addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (view !== 'review' || !session || !session.queue.length || !session.revealed) return;
    if (e.key === '1' || e.key === '2') { e.preventDefault(); grade(e.key === '2'); }
  });

  // ---------- Strona powitalna ----------
  const GREETING = 'Olá! Vamos aprender português?';
  const TABS = [
    ['today', 'Słówka', 'cinco por dia', 'Pięć kafelków, pięć nowych słów. Wybierz poziom, odsłoń je i posłuchaj, jak brzmią w prawdziwych zdaniach.'],
    ['review', 'Powtórki', 'outra vez!', 'Tu słowa zostają w głowie. Znane wracają coraz rzadziej, a oporne codziennie, aż się poddadzą.'],
    ['grammar', 'Gramatyka', 'sou ou estou?', 'Od pierwszego „jestem” po czas przeszły. Przeczytaj krótkie wyjaśnienie albo zejdź głębiej, aż po wyjątki i historię języka.'],
    ['phonetics', 'Fonetyka', 'pão, não, coração', 'Szumiące „s”, znikające „e” i nosowe „ão”. Poznaj każdy dźwięk, posłuchaj go i powtórz na głos.'],
    ['history', 'Historia', 'até agora', 'Zobacz, ile już za Tobą. Znajdź dowolne poznane słowo i zabierz postępy na inne urządzenie.']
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
    if (view === 'grammar') topic = -1; // ponowne kliknięcie zakładki wraca do listy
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
