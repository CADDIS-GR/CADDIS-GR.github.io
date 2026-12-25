/* ============================================================
   AI AGENT HUB · CADDIS-GR — app
   ============================================================ */
(function () {
  'use strict';

  /* ---------- storage keys ---------- */
  var K_FAVS = 'aiHub.v1.favs';
  var K_CUSTOM = 'aiHub.v1.custom';
  var K_THEME = 'aiHub.v1.theme';

  /* ---------- categories ---------- */
  var CAT_LABEL = { daily: '비서·일상', work: '업무·생산성', research: '리서치·검색' };
  var CHIPS = [
    { key: 'all', label: '전체', title: '전체 에이전트' },
    { key: 'daily', label: '비서·일상', title: '비서·일상' },
    { key: 'work', label: '업무·생산성', title: '업무·생산성' },
    { key: 'research', label: '리서치·검색', title: '리서치·검색' },
    { key: 'fav', label: '★ 내 즐겨찾기', title: '★ 내 즐겨찾기' }
  ];

  /* ---------- glyphs (24x24, currentColor) ---------- */
  var GLYPHS = {
    muse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18.6V6.8l8 8.2 8-8.2v11.8"/><circle cx="19.9" cy="3.9" r="1.7" fill="currentColor" stroke="none"/></svg>',
    duet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="8.7" cy="12" r="4.7"/><circle cx="15.3" cy="12" r="4.7"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="7.2" cy="8" r="2.3"/><circle cx="13.4" cy="6.4" r="1.7"/><circle cx="18" cy="9.6" r="2.4"/><circle cx="10" cy="13.2" r="2.7"/><circle cx="15.7" cy="15.4" r="2.1"/><circle cx="6.3" cy="17" r="1.9"/><circle cx="11.8" cy="18.8" r="1.6"/></svg>',
    pickle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.4 19.6V4.4h4.5a4.5 4.5 0 0 1 0 9H8.4"/><circle cx="16.6" cy="17.6" r="1.5" fill="currentColor" stroke="none"/></svg>',
    gemini: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6c.7 4.9 3.6 7.8 8.5 8.5-4.9.7-7.8 3.6-8.5 8.5-.7-4.9-3.6-7.8-8.5-8.5 4.9-.7 7.8-3.6 8.5-8.5z"/></svg>'
  };
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.55 5.2 5.75.8-4.15 4 1 5.7L12 16.6l-5.15 2.7 1-5.7-4.15-4 5.75-.8z"/></svg>';
  var ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  /* ---------- built-in agents (5, verified official URLs) ---------- */
  var BUILTIN = [
    {
      id: 'pickle',
      name: '피서',
      en: 'Pickle',
      org: 'Pickle',
      desc: '전화·주문·예약·일정을 대신 처리하는 나만의 개인 AI 비서. iPhone·Android 앱',
      url: 'https://pickle.com/ko',
      appUrl: 'pickle://',
      cat: 'daily',
      tags: ['Pickle', '개인 비서', '앱 전용'],
      brand: '#4E9F3D',
      brand2: '#2C7527',
      glyph: 'pickle'
    },
    {
      id: 'muse',
      name: '뮤즈',
      en: 'Muse',
      org: 'Meta',
      desc: '메일·일정·쇼핑·예약까지 대신 처리하는 메타의 개인 AI 에이전트. 앱과 웹에서 사용',
      url: 'https://muse.ai/',
      appUrl: 'hatch://',
      cat: 'daily',
      tags: ['Meta', '개인 비서', '앱·웹'],
      brand: '#5B6CFF',
      brand2: '#8A5CFF',
      glyph: 'muse'
    },
    {
      id: 'duet',
      name: '듀엣',
      en: 'Claude Duet',
      org: 'Anthropic',
      desc: '아침 브리핑부터 보고서·슬라이드 초안까지, 먼저 챙겨 끝내는 업무형 AI 에이전트',
      url: 'https://claude.ai/duet',
      cat: 'work',
      tags: ['Anthropic', '업무 자동화', '유료 플랜'],
      brand: '#D97757',
      brand2: '#B4532F',
      glyph: 'duet'
    },
    {
      id: 'dots',
      name: '닷츠',
      en: 'dots · OpenAI',
      org: 'OpenAI',
      desc: 'ChatGPT 안에서 목표를 기억하고, 대화가 끝난 뒤에도 스스로 이어서 일하는 상시 에이전트',
      url: 'https://chatgpt.com/dots',
      cat: 'work',
      tags: ['OpenAI', 'ChatGPT', '상시 실행'],
      brand: '#10A37F',
      brand2: '#0B7A5E',
      glyph: 'dots'
    },
    {
      id: 'gemini',
      name: '제미나이',
      en: 'Gemini',
      org: 'Google',
      desc: '검색·문서·이미지·코딩을 한 대화에서 돕는 구글의 멀티모달 AI',
      url: 'https://gemini.google.com/',
      cat: 'research',
      tags: ['Google', 'AI 검색', '멀티모달'],
      brand: '#4285F4',
      brand2: '#9B72CB',
      glyph: 'gemini'
    }
  ];

  /* palette for user-added cards */
  var PALETTE = [
    ['#0F766E', '#0B5A54'], ['#B45309', '#8A3F06'], ['#7C3AED', '#5B21B6'], ['#1D4ED8', '#1E3A8A'],
    ['#BE185D', '#9D174D'], ['#4D7C0F', '#3A5F0B'], ['#0E7490', '#155E75'], ['#C2410C', '#9A3412']
  ];

  /* ---------- tiny helpers ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var grid = $('#grid');
  var emptyBox = $('#empty');
  var searchInput = $('#search');
  var searchClear = $('#searchClear');
  var filtersBox = $('#filters');
  var listTitle = $('#listTitle');
  var resultCount = $('#resultCount');
  var agentCount = $('#agentCount');
  var themeBtn = $('#themeBtn');
  var toastEl = $('#toast');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hexToRgba(hex, a) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n) || h.length !== 6) return 'rgba(20,104,74,' + a + ')';
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function isDark() { return document.documentElement.dataset.theme === 'dark'; }
  function isMobileDevice() {
    var ua = navigator.userAgent || '';
    if (/iPhone|iPod|iPad|Android/i.test(ua)) return true;
    if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return true;
    return false;
  }

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* private mode etc. */ }
  }

  function normalizeUrl(raw) {
    var s = String(raw || '').trim();
    if (!s) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s;
    try {
      var u = new URL(s);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
      if (!u.hostname || u.hostname.indexOf('.') === -1) return null;
      return u.href;
    } catch (e) { return null; }
  }

  /* ---------- state ---------- */
  var state = { cat: 'all', q: '' };

  var savedFavs = load(K_FAVS, []);
  var stateFavs = {};
  if (Object.prototype.toString.call(savedFavs) === '[object Array]') {
    savedFavs.forEach(function (id) { if (typeof id === 'string') stateFavs[id] = true; });
  }

  var stateCustom = [];
  var savedCustom = load(K_CUSTOM, []);
  if (Object.prototype.toString.call(savedCustom) === '[object Array]') {
    savedCustom.forEach(function (c) {
      if (!c || typeof c.name !== 'string' || typeof c.url !== 'string') return;
      var url = normalizeUrl(c.url);
      if (!url) return;
      stateCustom.push({
        id: typeof c.id === 'string' ? c.id : 'c-' + Math.random().toString(36).slice(2, 9),
        name: String(c.name).slice(0, 30),
        en: '',
        org: '',
        desc: String(c.desc || '').slice(0, 120),
        url: url,
        cat: (c.cat === 'daily' || c.cat === 'work' || c.cat === 'research') ? c.cat : 'work',
        tags: Object.prototype.toString.call(c.tags) === '[object Array]' ? c.tags.slice(0, 4).map(function (t) { return String(t).slice(0, 14); }) : [],
        brand: typeof c.brand === 'string' ? c.brand : PALETTE[0][0],
        brand2: typeof c.brand2 === 'string' ? c.brand2 : PALETTE[0][1],
        glyph: 'custom',
        custom: true
      });
    });
  }

  function favList() { return Object.keys(stateFavs); }
  function saveFavs() { save(K_FAVS, favList()); }
  function allEntries() { return BUILTIN.concat(stateCustom); }
  function findEntry(id) {
    var all = allEntries();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  /* ---------- filter + sort ---------- */
  function visibleEntries() {
    var q = state.q.trim().toLowerCase();
    var all = allEntries();
    var idx = {};
    all.forEach(function (e, i) { idx[e.id] = i; });

    var list = all.filter(function (e) {
      if (state.cat === 'fav' && !stateFavs[e.id]) return false;
      if (state.cat !== 'all' && state.cat !== 'fav' && e.cat !== state.cat) return false;
      if (q) {
        var hay = [e.name, e.en, e.org, e.desc].concat(e.tags || []).join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      var fa = stateFavs[a.id] ? 0 : 1;
      var fb = stateFavs[b.id] ? 0 : 1;
      if (fa !== fb) return fa - fb;
      return idx[a.id] - idx[b.id];
    });
    return list;
  }

  /* ---------- render: chips ---------- */
  function countFor(key) {
    var all = allEntries();
    if (key === 'all') return all.length;
    if (key === 'fav') return all.filter(function (e) { return !!stateFavs[e.id]; }).length;
    return all.filter(function (e) { return e.cat === key; }).length;
  }

  function renderFilters() {
    var html = '';
    CHIPS.forEach(function (c) {
      html += '<button class="chip" type="button" role="button" data-cat="' + c.key + '" aria-pressed="' + (state.cat === c.key ? 'true' : 'false') + '">' +
        esc(c.label) + '<span class="n">' + countFor(c.key) + '</span></button>';
    });
    filtersBox.innerHTML = html;
  }

  /* ---------- render: card ---------- */
  function badgeHtml(e) {
    if (e.glyph && GLYPHS[e.glyph]) return GLYPHS[e.glyph];
    var ch = Array.from(e.name.trim())[0] || 'A';
    return '<span class="mono-char">' + esc(ch) + '</span>';
  }

  function cardHtml(e) {
    var fav = !!stateFavs[e.id];
    var alpha = isDark() ? 0.22 : 0.13;
    var style = '--brand:' + esc(e.brand) + ';--brand-2:' + esc(e.brand2) + ';--brand-soft:' + hexToRgba(e.brand, alpha);
    var tags = (e.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
    var label = e.name + (e.en ? ' (' + e.en + ')' : '');
    return '' +
      '<article class="card' + (fav ? ' is-fav' : '') + '" data-id="' + esc(e.id) + '" style="' + style + '">' +
        '<a class="card-hit" href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(label + ' — 새 창으로 열기') + '"></a>' +
        '<div class="card-top">' +
          '<span class="badge" aria-hidden="true">' + badgeHtml(e) + '</span>' +
          '<div class="card-actions">' +
            '<button class="star-btn" type="button" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="' + esc(e.name + ' 즐겨찾기 ' + (fav ? '해제' : '고정')) + '" title="' + (fav ? '즐겨찾기 해제' : '즐겨찾기 고정') + '">' + STAR_SVG + '</button>' +
            (e.custom ? '<button class="del-btn" type="button" aria-label="' + esc(e.name + ' 카드 삭제') + '" title="카드 삭제"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' : '') +
          '</div>' +
        '</div>' +
        '<h3 class="card-name">' + esc(e.name) + (e.en ? '<span class="card-en">' + esc(e.en) + '</span>' : '') + '</h3>' +
        '<p class="card-desc">' + esc(e.desc) + '</p>' +
        '<div class="card-foot">' +
          '<div class="tags">' + tags + '</div>' +
          '<span class="open-arrow" aria-hidden="true">' + ARROW_SVG + '</span>' +
        '</div>' +
      '</article>';
  }

  function showEmpty(list) {
    var q = state.q.trim();
    var title = $('#emptyTitle');
    var desc = $('#emptyDesc');
    var btn = $('#emptyAdd');
    var showBtn = false;

    if (q) {
      title.textContent = '‘' + q + '’ 검색 결과가 없어요';
      desc.textContent = '철자를 확인하거나, 이 이름으로 새 에이전트 카드를 직접 추가해 보세요.';
      btn.textContent = '＋ ‘' + q + '’ 추가하기';
      showBtn = q.length <= 30;
    } else if (state.cat === 'fav') {
      title.textContent = '아직 즐겨찾기가 없어요';
      desc.textContent = '카드 오른쪽 ★ 를 누르면 맨 위에 고정됩니다. 다시 누르면 해제됩니다.';
      btn.textContent = '＋ 에이전트 추가';
    } else {
      title.textContent = '이 분류에 등록된 에이전트가 없어요';
      desc.textContent = '＋ 에이전트 추가 버튼으로 이 분류에 새 카드를 넣어 보세요.';
      btn.textContent = '＋ 에이전트 추가';
      showBtn = true;
    }
    btn.hidden = !showBtn;
    btn.dataset.q = q;
    emptyBox.hidden = false;
  }

  function render() {
    var list = visibleEntries();

    /* header count + list head */
    agentCount.textContent = String(allEntries().length);
    var chip = CHIPS.filter(function (c) { return c.key === state.cat; })[0] || CHIPS[0];
    listTitle.textContent = chip.title;
    resultCount.textContent = list.length + (list.length === 1 ? ' AGENT' : ' AGENTS');

    /* cards */
    grid.innerHTML = list.map(cardHtml).join('');
    if (list.length === 0) {
      showEmpty(list);
    } else {
      emptyBox.hidden = true;
    }

    renderFilters();
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- card launch: native app scheme on mobile ---------- */
  grid.addEventListener('click', function (ev) {
    var hit = ev.target.closest ? ev.target.closest('.card-hit') : null;
    if (!hit) return;
    if (!isMobileDevice()) return;
    var card = hit.closest('.card');
    if (!card) return;
    var entry = findEntry(card.dataset.id);
    if (!entry || !entry.appUrl) return;
    ev.preventDefault();
    window.location.href = entry.appUrl;
  });

  /* ---------- favorites + delete (delegated) ---------- */
  grid.addEventListener('click', function (ev) {
    var star = ev.target.closest ? ev.target.closest('.star-btn') : null;
    var del = ev.target.closest ? ev.target.closest('.del-btn') : null;
    if (!star && !del) return;
    ev.preventDefault();
    ev.stopPropagation();

    var card = ev.target.closest('.card');
    if (!card) return;
    var id = card.dataset.id;
    var entry = findEntry(id);
    if (!entry) return;

    if (star) {
      var nowOn = !stateFavs[id];
      if (nowOn) stateFavs[id] = true; else delete stateFavs[id];
      saveFavs();
      render();
      if (nowOn) {
        var btn = grid.querySelector('.card[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"] .star-btn');
        if (btn) {
          btn.classList.add('pop');
          setTimeout(function () { btn.classList.remove('pop'); }, 420);
        }
      }
      toast(nowOn ? '★ ' + entry.name + ' — 맨 위에 고정했습니다' : entry.name + ' 즐겨찾기 해제');
      return;
    }

    if (del) {
      if (!entry.custom) return;
      if (!window.confirm('‘' + entry.name + '’ 카드를 삭제할까요?')) return;
      stateCustom = stateCustom.filter(function (c) { return c.id !== id; });
      if (stateFavs[id]) { delete stateFavs[id]; saveFavs(); }
      save(K_CUSTOM, stateCustom);
      render();
      toast('‘' + entry.name + '’ 카드를 삭제했습니다');
    }
  });

  /* ---------- filters (delegated) ---------- */
  filtersBox.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('.chip') : null;
    if (!btn) return;
    var cat = btn.dataset.cat;
    if (cat === state.cat) return;
    state.cat = cat;
    render();
  });

  /* ---------- search ---------- */
  function syncSearchClear() { searchClear.hidden = !searchInput.value; }
  searchInput.addEventListener('input', function () {
    state.q = searchInput.value;
    syncSearchClear();
    render();
  });
  searchClear.addEventListener('click', function () {
    searchInput.value = '';
    state.q = '';
    syncSearchClear();
    render();
    searchInput.focus();
  });

  /* ---------- theme ---------- */
  function applyTheme(t, persist) {
    document.documentElement.dataset.theme = t;
    var meta = $('#themeColor');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0A0D10' : '#F2EFE7');
    themeBtn.setAttribute('aria-label', t === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
    if (persist) save(K_THEME, t);
  }
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', false);

  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    applyTheme(next, true);
    render();
    toast(next === 'dark' ? '다크 모드' : '라이트 모드');
  });

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function (ev) {
      var saved = load(K_THEME, null);
      if (saved === 'light' || saved === 'dark') return;
      applyTheme(ev.matches ? 'dark' : 'light', false);
      render();
    };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  /* ---------- add-agent modal ---------- */
  var modal = $('#modal');
  var addForm = $('#addForm');
  var fName = $('#fName');
  var fUrl = $('#fUrl');
  var fDesc = $('#fDesc');
  var fCat = $('#fCat');
  var fTags = $('#fTags');
  var formErr = $('#formErr');
  var lastFocus = null;

  function openModal(prefill) {
    prefill = prefill || {};
    formErr.hidden = true;
    addForm.reset();
    [fName, fUrl, fDesc, fTags].forEach(function (el) { el.classList.remove('invalid'); });
    if (prefill.name) fName.value = prefill.name;
    if (prefill.url) fUrl.value = prefill.url;
    if (prefill.cat && CAT_LABEL[prefill.cat]) fCat.value = prefill.cat;
    else if (state.cat !== 'all' && state.cat !== 'fav') fCat.value = state.cat;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { fName.focus(); }, 30);
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $('#addBtn').addEventListener('click', function () { openModal(); });
  $('#emptyAdd').addEventListener('click', function () {
    var q = this.dataset.q || '';
    if (state.cat === 'fav') openModal({});
    else if (q) openModal({ name: q });
    else openModal({});
  });

  modal.addEventListener('click', function (ev) {
    if (ev.target.closest && ev.target.closest('[data-close]')) closeModal();
  });

  [fName, fUrl].forEach(function (el) {
    el.addEventListener('input', function () {
      el.classList.remove('invalid');
      formErr.hidden = true;
    });
  });

  addForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = fName.value.trim();
    var urlRaw = fUrl.value.trim();
    var url = normalizeUrl(urlRaw);

    fName.classList.toggle('invalid', !name);
    fUrl.classList.toggle('invalid', !url);

    if (!name) {
      formErr.textContent = '이름을 입력해 주세요.';
      formErr.hidden = false;
      fName.focus();
      return;
    }
    if (!url) {
      formErr.textContent = '주소(URL)를 확인해 주세요. 예: https://gemini.google.com';
      formErr.hidden = false;
      fUrl.focus();
      return;
    }

    var dup = allEntries().filter(function (e) { return e.url.replace(/\/+$/, '').toLowerCase() === url.replace(/\/+$/, '').toLowerCase(); })[0];
    if (dup) {
      formErr.textContent = '이미 등록된 주소입니다 — ‘' + dup.name + '’';
      formErr.hidden = false;
      fUrl.classList.add('invalid');
      fUrl.focus();
      return;
    }

    var tags = fTags.value.split(/[,，]/).map(function (t) { return t.trim().slice(0, 14); }).filter(Boolean).slice(0, 4);
    var cat = CAT_LABEL[fCat.value] ? fCat.value : 'work';
    var hash = 0;
    for (var i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
    var pal = PALETTE[hash % PALETTE.length];

    var entry = {
      id: 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      name: name.slice(0, 30),
      en: '',
      org: '',
      desc: fDesc.value.trim().slice(0, 120) || '직접 추가한 에이전트',
      url: url,
      cat: cat,
      tags: tags,
      brand: pal[0],
      brand2: pal[1],
      glyph: 'custom',
      custom: true
    };

    stateCustom.push(entry);
    save(K_CUSTOM, stateCustom);

    /* make sure the new card is visible */
    state.cat = 'all';
    state.q = '';
    searchInput.value = '';
    syncSearchClear();
    closeModal();
    render();
    toast('＋ ‘' + entry.name + '’ 카드를 추가했습니다');

    var node = grid.querySelector('.card[data-id="' + (window.CSS && CSS.escape ? CSS.escape(entry.id) : entry.id) + '"]');
    if (node && node.scrollIntoView) node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------- reset ---------- */
  $('#resetBtn').addEventListener('click', function () {
    if (!window.confirm('즐겨찾기와 직접 추가한 카드를 모두 지우고 기본 카드 5개 상태로 되돌릴까요?')) return;
    stateCustom = [];
    stateFavs = {};
    save(K_CUSTOM, stateCustom);
    saveFavs();
    state.cat = 'all';
    state.q = '';
    searchInput.value = '';
    syncSearchClear();
    render();
    toast('기본 상태로 초기화했습니다');
  });

  /* ---------- keyboard shortcuts ---------- */
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (!modal.hidden) { closeModal(); return; }
      if (document.activeElement === searchInput && searchInput.value) {
        searchInput.value = '';
        state.q = '';
        syncSearchClear();
        render();
      }
      return;
    }
    if (ev.key === '/' && modal.hidden) {
      var t = ev.target;
      var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
      ev.preventDefault();
      searchInput.focus();
    }
  });

  /* ---------- boot ---------- */
  render();
  syncSearchClear();

  /* ---------- PWA service worker ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* offline cache is optional */ });
    });
  }
})();
