(() => {
  // TKD
  const STORAGE_KEY = 'martial-repertoire-html-v1';
  const DONE_KEY = STORAGE_KEY + ':done';
  const TIMER_KEY = STORAGE_KEY + ':timer';
  const ASSESS_KEY = STORAGE_KEY + ':assessments';
  const GHSYNC_KEY = STORAGE_KEY + ':ghsync';

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function prettyDateDE(d) {
    let dd = String(d.getDate()).padStart(2, '0');
    let mm = String(d.getMonth() + 1).padStart(2, '0');
    let yyyy = d.getFullYear();
    return dd + '.' + mm + '.' + yyyy;
  }
  function toast(msg) {
    let t = document.getElementById('toast');
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.style.display = 'none'; }, 2200);
  }
  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  
  // ========= TKD Glossar (Variante 1: Polierte Themen-Accordions, initial zugeklappt, ohne Live-Suche) =========
  // Rendert die Kategorien aus TKD_GLOSSAR in #tkd-glossarList.
  // Funktioniert auch unter file:// (reine Inline-SVGs, keine externen Loads).
  function tkdGlossarIconSvg(name) {
    var attrs = 'class="tkdGlossSvg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    if (name === 'megaphone') {
      return '<svg ' + attrs + '><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
    }
    if (name === 'users') {
      return '<svg ' + attrs + '><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
    }
    if (name === 'hash') {
      return '<svg ' + attrs + '><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>';
    }
    if (name === 'body') {
      return '<svg ' + attrs + '><circle cx="12" cy="5" r="2.2"/><path d="M7 10h10"/><path d="M12 10v5"/><path d="M9 21l3-6 3 6"/></svg>';
    }
    if (name === 'bolt') {
      return '<svg ' + attrs + '><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    }
    if (name === 'compass') {
      return '<svg ' + attrs + '><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
    }
    return '<svg ' + attrs + '><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
  }

  function tkdGlossarMeta(catName) {
    var c = String(catName || '').toLowerCase();
    if (c.indexOf('zahlen') !== -1) {
      return { icon: 'hash', sub: 'Koreanisches Zählen bei Techniken & Dehnen', layout: 'numbers' };
    }
    if (c.indexOf('kommandos') !== -1 || c.indexOf('kuryong') !== -1) {
      return { icon: 'megaphone', sub: 'Dojang-Befehle für Beginn, Ablauf & Respekt', layout: 'cards' };
    }
    if (c.indexOf('personen') !== -1 || c.indexOf('ausrüstung') !== -1) {
      return { icon: 'users', sub: 'Trainingshalle, Kleidung, Gürtel & Anreden', layout: 'cards' };
    }
    if (c.indexOf('körperzonen') !== -1 || c.indexOf('kupso') !== -1) {
      return { icon: 'body', sub: 'Treffer- und Blockhöhen von Kopf bis Unterleib', layout: 'zones' };
    }
    if (c.indexOf('techniken') !== -1 || c.indexOf('disziplinen') !== -1) {
      return { icon: 'bolt', sub: 'Kihap, Formenlauf, Freikampf & Grundtechniken', layout: 'cards' };
    }
    if (c.indexOf('richtungen') !== -1 || c.indexOf('bewegungsarten') !== -1) {
      return { icon: 'compass', sub: 'Bewegungsachsen für Tritte, Blöcke & Stände', layout: 'directions' };
    }
    return { icon: 'book', sub: '', layout: 'cards' };
  }

  function tkdGlossarDirSvg(term) {
    var t = String(term || '').toLowerCase().trim();
    var attrs = 'class="tkdGlossSvg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    if (t === 'ap') {
      return '<svg ' + attrs + '><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>';
    }
    if (t === 'yop') {
      return '<svg ' + attrs + '><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
    }
    if (t === 'dwi') {
      return '<svg ' + attrs + '><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></svg>';
    }
    if (t === 'naeryo') {
      return '<svg ' + attrs + '><path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>';
    }
    if (t === 'dollyo') {
      return '<svg ' + attrs + '><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg>';
    }
    return '<svg ' + attrs + '><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
  }

  window.tkdRenderGlossar = function (filter) {
    try {
      var host = document.getElementById('tkd-glossarList');
      if (!host) return;
      host.innerHTML = '';
      var q = String(filter || '').toLowerCase().trim();
      var data = (typeof TKD_GLOSSAR !== 'undefined' && TKD_GLOSSAR) ? TKD_GLOSSAR : [];
      var groups = [];
      var totalItems = 0;

      function matchRow(row) {
        if (!q) return true;
        var hay = [row.k, row.u, row.d].map(function (x) { return String(x || '').toLowerCase(); }).join(' ');
        return hay.indexOf(q) !== -1;
      }

      (data || []).forEach(function (group) {
        var items = (group && group.items) ? group.items.slice() : [];
        if (q) items = items.filter(matchRow);
        if (!items.length) return;
        totalItems += items.length;
        groups.push({ cat: String((group && group.cat) || 'Glossar'), items: items });
      });

      var anyShown = groups.length > 0;
      var empty = document.getElementById('tkd-glossarEmpty');
      if (empty) empty.classList.toggle('hidden', anyShown);
      if (!anyShown) return;

      // Kompakte Steuerleiste (ohne Live-Suche): Gesamtzähler + Alle auf-/zuklappen
      var toolbar = document.createElement('div');
      toolbar.className = 'tkdGlossToolbar';
      toolbar.innerHTML = (
        '<span class="tkdGlossStats">' +
          '<strong>' + totalItems + '</strong> Begriffe · ' + groups.length + ' Kategorien' +
        '</span>' +
        '<button id="tkdGlossToggleAll" class="tkdGlossToggleBtn" type="button" aria-pressed="false">Alle aufklappen</button>'
      );
      host.appendChild(toolbar);

      var accEls = [];
      var toggleBtn = toolbar.querySelector('#tkdGlossToggleAll');

      function syncToggleBtn() {
        if (!toggleBtn) return;
        var allOpen = accEls.length > 0 && accEls.every(function (d) { return d.open; });
        toggleBtn.textContent = allOpen ? 'Alle zuklappen' : 'Alle aufklappen';
        toggleBtn.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
      }

      var chevronSvg = '<svg class="tkdGlossChevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

      groups.forEach(function (group) {
        var meta = tkdGlossarMeta(group.cat);

        // Kategorie als <details> (collapsible). Default: geschlossen.
        var det = document.createElement('details');
        det.className = 'miniCard tkdGlossAcc';
        try { det.open = false; } catch (e) {}
        try { det.removeAttribute('open'); } catch (e) {}

        var sum = document.createElement('summary');
        sum.className = 'k tkdGlossHead';
        sum.innerHTML = (
          '<span class="tkdGlossHeadMain">' +
            '<span class="tkdGlossCatIcon">' + tkdGlossarIconSvg(meta.icon) + '</span>' +
            '<span class="tkdGlossCatMeta">' +
              '<span class="tkdGlossCatTitle">' + escapeHtml(group.cat) + '</span>' +
              (meta.sub ? ('<span class="tkdGlossCatSub">' + escapeHtml(meta.sub) + '</span>') : '') +
            '</span>' +
          '</span>' +
          '<span class="tkdGlossHeadEnd">' +
            '<span class="tkdGlossCount">' + group.items.length + '</span>' +
            chevronSvg +
          '</span>'
        );
        det.appendChild(sum);

        var body = document.createElement('div');
        body.className = 'v tkdGlossBody';

        if (meta.layout === 'numbers' && !q) {
          var numGrid = document.createElement('div');
          numGrid.className = 'tkdGlossNumGrid';
          var hintText = '';

          group.items.forEach(function (row, idx) {
            if (!hintText && row.d && String(row.d).indexOf('Zählwort für') !== 0) {
              hintText = String(row.d);
            }
            var tile = document.createElement('div');
            tile.className = 'tkdGlossNumTile';
            tile.innerHTML = (
              '<span class="tkdGlossNumBadge">' + (idx + 1) + '</span>' +
              '<span class="tkdGlossNumText">' +
                '<span class="tkdGlossTerm">' + escapeHtml(String(row.k || '')) + '</span>' +
                (row.u ? ('<span class="tkdGlossNumTrans">' + escapeHtml(String(row.u)) + '</span>') : '') +
              '</span>'
            );
            numGrid.appendChild(tile);
          });
          body.appendChild(numGrid);

          if (hintText) {
            var hintEl = document.createElement('p');
            hintEl.className = 'tkdGlossNumHint';
            hintEl.textContent = hintText;
            body.appendChild(hintEl);
          }
        } else if (meta.layout === 'zones' && !q) {
          var zoneList = document.createElement('div');
          zoneList.className = 'tkdGlossZoneList';

          group.items.forEach(function (row, idx) {
            var kLow = String(row.k || '').toLowerCase();
            var activeIdx = kLow.indexOf('olgul') !== -1 ? 0 : (kLow.indexOf('momtong') !== -1 ? 1 : (kLow.indexOf('arae') !== -1 ? 2 : Math.min(idx, 2)));
            var dotsHtml = [0, 1, 2].map(function (pos) {
              return '<span class="tkdGlossZoneDot' + (pos === activeIdx ? ' is-active' : '') + '"></span>';
            }).join('');

            var card = document.createElement('div');
            card.className = 'tkdGlossZoneCard';
            card.innerHTML = (
              '<span class="tkdGlossZoneMeter" aria-hidden="true">' + dotsHtml + '</span>' +
              '<div class="tkdGlossZoneContent">' +
                '<div class="tkdGlossCardTop">' +
                  '<span class="tkdGlossTerm">' + escapeHtml(String(row.k || '')) + '</span>' +
                  (row.u ? ('<span class="tkdGlossTransPill">' + escapeHtml(String(row.u)) + '</span>') : '') +
                '</div>' +
                (row.d ? ('<p class="tkdGlossDesc">' + escapeHtml(String(row.d)) + '</p>') : '') +
              '</div>'
            );
            zoneList.appendChild(card);
          });
          body.appendChild(zoneList);
        } else if (meta.layout === 'directions' && !q) {
          var dirGrid = document.createElement('div');
          dirGrid.className = 'tkdGlossDirGrid';

          group.items.forEach(function (row) {
            var card = document.createElement('div');
            card.className = 'tkdGlossDirCard';
            card.innerHTML = (
              '<span class="tkdGlossDirBadge" aria-hidden="true">' + tkdGlossarDirSvg(row.k) + '</span>' +
              '<div class="tkdGlossDirContent">' +
                '<div class="tkdGlossCardTop">' +
                  '<span class="tkdGlossTerm">' + escapeHtml(String(row.k || '')) + '</span>' +
                  (row.u ? ('<span class="tkdGlossDirTrans">' + escapeHtml(String(row.u)) + '</span>') : '') +
                '</div>' +
                (row.d ? ('<p class="tkdGlossDesc">' + escapeHtml(String(row.d)) + '</p>') : '') +
              '</div>'
            );
            dirGrid.appendChild(card);
          });
          body.appendChild(dirGrid);
        } else {
          var cardGrid = document.createElement('div');
          cardGrid.className = 'tkdGlossCardGrid';

          group.items.forEach(function (row) {
            var card = document.createElement('div');
            card.className = 'tkdGlossCard';
            card.innerHTML = (
              '<div class="tkdGlossCardTop">' +
                '<span class="tkdGlossTerm">' + escapeHtml(String(row.k || '')) + '</span>' +
                (row.u ? ('<span class="tkdGlossTransPill">' + escapeHtml(String(row.u)) + '</span>') : '') +
              '</div>' +
              (row.d ? ('<p class="tkdGlossDesc">' + escapeHtml(String(row.d)) + '</p>') : '')
            );
            cardGrid.appendChild(card);
          });
          body.appendChild(cardGrid);
        }

        det.appendChild(body);
        det.addEventListener('toggle', syncToggleBtn);
        accEls.push(det);
        host.appendChild(det);
      });

      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          var allOpen = accEls.length > 0 && accEls.every(function (d) { return d.open; });
          var nextOpen = !allOpen;
          accEls.forEach(function (d) { d.open = nextOpen; });
          syncToggleBtn();
        });
      }
      syncToggleBtn();
    } catch (e) {
      // nie crashen
    }
  };

function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }

  function defaultHyongSelection() {
    let v = {}; TKD_VARIATIONS.forEach(function (x) { v[x] = false; });
    return { variations: v };
  }
  function defaultFormSelection() {
    let v = {}; WC_VARIATIONS.forEach(function (x) { v[x] = false; });
    return { variations: v };
  }
  function mapForStrings(arr) { let m = {}; arr.forEach(function (x) { m[x] = false; }); return m; }
  function mapForItems(arr) { let m = {}; arr.forEach(function (x) { m[x.t] = false; }); return m; }

  function makeInitialState() {
    let tkdHy = {}; HYONGS.forEach(function (h) { tkdHy[h.id] = defaultHyongSelection(); });
    let wcFo = {}; FORMS.forEach(function (f) { wcFo[f.id] = defaultFormSelection(); });
    return {
      tkd: {
        hyongs: tkdHy, combos: mapForStrings(COMBOS), sparring: mapForStrings(SPARRING), basics: (function () {
          let b = {}; Object.keys(BASICS).forEach(function (k) { BASICS[k].forEach(function (i) { b[i] = false; }); }); return b;
        })(), note: ''
      },
      wc: { forms: wcFo, grundlagen: mapForItems(GRUNDLAGEN), armhand: mapForItems(ARM_HAND), beine: mapForItems(BEINE), weitere: mapForItems(WEITERE_HAND), weapon: mapForItems(WEAPON), note: '' },
      other: { kraft: mapForItems(OTHER_KRAFT), boxen: mapForItems(OTHER_BOXEN), sonstiges: mapForItems(OTHER_SONST), kickboxen: mapForItems(OTHER_KICKBOXEN), animals: mapForItems(OTHER_ANIMALS), note: '' }
    };
  }

  function safeParseJSON(raw, fallback) { try { return JSON.parse(raw); } catch (e) { return fallback; } }
  function mergeBoolMap(baseMap, parsedMap) {
    let out = Object.assign({}, baseMap, parsedMap || {});
    Object.keys(out).forEach(function (k) { if (typeof out[k] !== 'boolean') out[k] = false; });
    return out;
  }
  function safeLoad() {
    let base = makeInitialState();
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    let parsed = safeParseJSON(raw, null);
    if (!parsed || typeof parsed !== 'object') return base;

    let merged = {
      tkd: {
        hyongs: Object.assign({}, base.tkd.hyongs, (parsed.tkd && parsed.tkd.hyongs) || {}),
        combos: mergeBoolMap(base.tkd.combos, parsed.tkd && parsed.tkd.combos),
        sparring: mergeBoolMap(base.tkd.sparring, parsed.tkd && parsed.tkd.sparring),
        basics: mergeBoolMap(base.tkd.basics, parsed.tkd && parsed.tkd.basics),
        note: (parsed.tkd && typeof parsed.tkd.note === 'string') ? parsed.tkd.note : ''
      },
      wc: {
        forms: Object.assign({}, base.wc.forms, (parsed.wc && parsed.wc.forms) || {}),
        grundlagen: mergeBoolMap(base.wc.grundlagen, parsed.wc && parsed.wc.grundlagen),
        armhand: mergeBoolMap(base.wc.armhand, parsed.wc && parsed.wc.armhand),
        beine: mergeBoolMap(base.wc.beine, parsed.wc && parsed.wc.beine),
        weitere: mergeBoolMap(base.wc.weitere, parsed.wc && parsed.wc.weitere),
        weapon: mergeBoolMap(base.wc.weapon, parsed.wc && parsed.wc.weapon),
        note: (parsed.wc && typeof parsed.wc.note === 'string') ? parsed.wc.note : ''
      },
      other: {
        kraft: mergeBoolMap(base.other.kraft, parsed.other && parsed.other.kraft),
        boxen: mergeBoolMap(base.other.boxen, parsed.other && parsed.other.boxen),
        sonstiges: mergeBoolMap(base.other.sonstiges, parsed.other && parsed.other.sonstiges),
        kickboxen: mergeBoolMap(base.other.kickboxen, parsed.other && parsed.other.kickboxen),
        animals: mergeBoolMap(base.other.animals, parsed.other && parsed.other.animals),
        note: (parsed.other && typeof parsed.other.note === 'string') ? parsed.other.note : ''
      }
    };

    // Migration: frühere Bezeichnung "Klimmzüge (optional)" → "Klimmzüge"
    if (merged.other.kraft['Klimmzüge (optional)']) merged.other.kraft['Klimmzüge'] = true;
    delete merged.other.kraft['Klimmzüge (optional)'];

    // Migration: "Pistol Squat" ist jetzt als Variante unter "Kniebeuge" integriert
    if (merged.other.kraft['Pistol Squat']) merged.other.kraft['Kniebeuge'] = true;
    delete merged.other.kraft['Pistol Squat'];

    HYONGS.forEach(function (h) {
      if (!merged.tkd.hyongs[h.id]) merged.tkd.hyongs[h.id] = defaultHyongSelection();
      if (!merged.tkd.hyongs[h.id].variations) merged.tkd.hyongs[h.id].variations = defaultHyongSelection().variations;
      TKD_VARIATIONS.forEach(function (v) { if (typeof merged.tkd.hyongs[h.id].variations[v] !== 'boolean') merged.tkd.hyongs[h.id].variations[v] = false; });
    });

    FORMS.forEach(function (f) {
      if (!merged.wc.forms[f.id]) merged.wc.forms[f.id] = defaultFormSelection();
      if (!merged.wc.forms[f.id].variations) merged.wc.forms[f.id].variations = defaultFormSelection().variations;
      WC_VARIATIONS.forEach(function (v) { if (typeof merged.wc.forms[f.id].variations[v] !== 'boolean') merged.wc.forms[f.id].variations[v] = false; });
    });

    return merged;
  }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { } }

  function getDoneMap() { return safeParseJSON(localStorage.getItem(DONE_KEY) || '{}', {}); }
  function saveDoneMap(m) { try { localStorage.setItem(DONE_KEY, JSON.stringify(m)); } catch (e) { } }
  function ensureDoneKeys(keys) {
    let map = getDoneMap();
    let present = {};
    keys.forEach(function (k) { present[k] = true; });
    Object.keys(map).forEach(function (k) { if (!present[k]) delete map[k]; });
    keys.forEach(function (k) { if (typeof map[k] !== 'boolean') map[k] = false; });
    saveDoneMap(map);
    return map;
  }

  // ========= Glossary =========
  const glossary = {};
  // Standard-Erklärungsbild (wird genutzt, wenn pro Begriff kein anderes Bild gesetzt ist)
  const DEFAULT_INFO_IMAGE = './pics/default.png';

  // Optional: pro Begriff individuelles Bild (nur Link)
  // Weitere Bilder können hier analog ergänzt werden: TERM_IMAGES['Begriff'] = 'https://...';
  const TERM_IMAGES = {
    'Chon-Ji Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/e1/1-e1bb1618.avif?src=images/stories/sonstiges/hyong/diagram/1.jpg&type=avif,75&hash=7e757bd5',
    'Tan-Gun Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/24/2-24df60a8.avif?src=images/stories/sonstiges/hyong/diagram/2.jpg&type=avif,75&hash=3c4f00ed',
    'To-San Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/4f/3-4f3ed6c6.avif?src=images/stories/sonstiges/hyong/diagram/3.jpg&type=avif,75&hash=3ecf06e8',
    'Won-Hyo Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/74/4-74cb815a.avif?src=images/stories/sonstiges/hyong/diagram/4.jpg&type=avif,75&hash=c7178f69',
    'Yul-Gok Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/ca/5_korr-caae026b.avif?src=images/stories/sonstiges/hyong/diagram/5_korr.jpg&type=avif,75&hash=1a54afae',
    'Chung-Gun Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/86/6-86f50919.avif?src=images/stories/sonstiges/hyong/diagram/6.jpg&type=avif,75&hash=d3186610',
    'Toi-Gye Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/2c/7-2cabfd37.avif?src=images/stories/sonstiges/hyong/diagram/7.jpg&type=avif,75&hash=43c9f6c4',
    'Hwa-Rang Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/26/8-2608db0e.avif?src=images/stories/sonstiges/hyong/diagram/8.jpg&type=avif,75&hash=e1e438d7',
    'Chung-Mu Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/df/9-dfa0306d.avif?src=images/stories/sonstiges/hyong/diagram/9.jpg&type=avif,75&hash=8489c110',
    'Gwang-Gae Hyong': 'https://taekwon-do-ingolstadt.de/media/yootheme/cache/de/10_korr-dec0bfad.avif?src=images/stories/sonstiges/hyong/diagram/10_korr.jpg&type=avif,75&hash=f48946ec',
  };

  // ========= Glossary Zusatzfelder: Häufige Fehler (f) & Coach Hinweise (c) =========
  // Schlüssel ist canonicalTerm(term). Einträge kurz, aber konkret technikbezogen.
  const ENTRY_EXTRAS = {
    // --- TKD Kicks ---
    'Ap Chagui': { f: 'Knie zu niedrig; Standfuß dreht nicht; Oberkörper kippt; kein Recoil (Bein bleibt draußen).', c: 'Kammer: Knie hoch → strecken → sofort zurück. Standfuß leicht eindrehen, Hüfte schiebt. Gerade Linie.' },
    'Naeryo Chagui': { f: 'Zu früh gestreckt (zu wenig Höhe); Rumpf kippt; Abwärtsweg unkontrolliert; instabile Landung.', c: 'Erst hoch ziehen, dann kontrolliert fällen. Rumpf stabil, Blick vorn. Langsam auf Ziel + saubere Landung.' },
    'Dollyo Chagui': { f: 'Knie nicht sauber hoch; Standfuß bleibt; Hüfte dreht zu wenig; Deckung fällt.', c: 'Knie hoch → Hüfte drehen → treffen → Recoil. Standfuß dreht mit. Deckhand oben.' },
    'Yop Chagui': { f: 'Hüfte nicht eingerastet; Treffer mit Spann; Körperlinie bricht; Rückzug fehlt.', c: 'Knie hoch, Ferse zielt, Hüfte einrasten, dann stoßen. Gerade rein/raus wie auf Schiene.' },
    'Pandae Dollyo Chagui': { f: 'Zu große Rotation; Balanceverlust; Trefferlinie unklar; Fußweg zu lang.', c: 'Kompakt bleiben. Erst langsam Winkel finden, dann Rhythmus/Speed.' },
    'Tui Chagui': { f: 'Blick zu spät; Kick driftet; zu viel Oberkörperdrehung; Standbein instabil.', c: 'Blick über Schulter zuerst. Ferse gerade nach hinten. Übe: drehen → schauen → stoßen.' },
    'Twio Yop Chagui': { f: 'Absprung ohne Kammer; Linie in der Luft verloren; Landung hart; Körper kippt.', c: 'Kammer vor Absprung. In der Luft Linie halten, nach Treffer zurückziehen. Landung weich (Knie federt).' },

    // --- Wing Chun Hand/Arm ---
    'Fook Sao': { f: 'Schulter hoch; Druck statt Gefühl; Ellenbogen driftet; Handgelenk steif.', c: 'Locker, Ellenbogenlinie halten. Kontakt wie Feder: konstant, weich.' },
    'Pak Sao': { f: 'Ausholen; Pak wird gehalten/gedrückt; kein gleichzeitiger Treffer.', c: 'Kurzer Impuls. Pak + Schlag gleichzeitig. Danach Linie übernehmen.' },
    'Tan Sao': { f: 'Ellenbogen steigt; blocken statt leiten; Körper bleibt passiv.', c: 'Ellenbogen tief, Handfläche offen. Druck seitlich leiten und mit Körper nach vorn.' },
    'Bong Sao': { f: 'Bong festgehalten; Ellenbogen zu hoch; Schulter öffnet; kein Übergang.', c: 'Bong ist Übergang. Winkel statt Kraft. Direkt in Tan/Fook/Lap wechseln.' },
    'Jam Sao': { f: 'Zu stark drücken; Zentrum öffnet; Struktur bricht.', c: 'Dosiert sinken, Zentrum bleibt. Danach wieder vorwärts/linie nehmen.' },
    'Lap Sao': { f: 'Zu lange ziehen; nur Arm; Öffnung nicht genutzt.', c: 'Lap kurz: greifen/ziehen und sofort schlagen/linie nehmen.' },
    'Man Sao': { f: 'Überstrecken; hart; Mittellinie offen.', c: 'Leicht, flexibel, zentriert. Als Sensor nutzen.' },
    'Wu Sao': { f: 'Passiv; zu weit hinten/oben; Ellenbogen driftet.', c: 'Zentrum aktiv schützen. Position so, dass Reaktion sofort möglich ist.' },
    'Huen Sao': { f: 'Zu große Kreise; Kontakt verloren.', c: 'Mini-Kreis. Im Kontakt bleiben, nur Linie ändern.' },
    'Lan Sao': { f: 'Arm gestreckt; Schulter arbeitet; ohne Stand/Rotation.', c: 'Aus Struktur + Körper. Winkel halten, Stand/Drehung nutzen, danach kontern.' },

    // --- Wing Chun Beine/Drills ---
    'Jing Gerk': { f: 'Zu groß geschwungen; Balance weg; Ausholen.', c: 'Kurz, stabil, direkt. Stopper: minimaler Weg, sofort zurück.' },
    'Yap Gerk': { f: 'Zu spät; Stand instabil; Linie unklar.', c: 'Früh abdrücken, Stand stabil. Winkel früh setzen.' },
    'Bong Gerk': { f: 'Zu weit geschwungen; Körper kippt.', c: 'Kompakt, Balance halten, Stand sofort herstellen.' },
    'Einarmiges Dan Chi': { f: 'Zu viel Kraft; Rhythmus bricht; Ellenbogenlinie weg.', c: 'Konstanter Rhythmus. Fühlen vor machen. Schultern entspannt.' },
    'Beidarmiges Pon Sao': { f: 'Große Kreise; Schultern hoch; Druck/Entlastung unklar.', c: 'Kleine Wege, klare Struktur. Kontakt konstant ohne Verkrampfen.' },
    'Chi Sao („Klebende Hände")': { f: 'Zu viel Druck; Schultern hoch; Ellenbogenlinie verloren; festhalten.', c: 'Kontakt wie Feder. Fokus: Ellenbogenlinie + Mittellinie. Erst langsam, dann schneller.' },

    // --- Formen (kurz, aber hilfreich) ---
    'Siu Nim Tao': { f: 'Zu viel Spannung; Schultern hoch; Bewegungen zu groß; Atmung fehlt.', c: 'Zeitlupe: Ellenbogenlinie, entspannte Handgelenke, ruhige Atmung. Stopps helfen.' },
    'Chum Kiu': { f: 'Drehung aus Schultern; Stand verliert Struktur; Arme entkoppeln.', c: 'Drehung aus Stand/Hüfte. Arme werden mitgenommen. Langsam mit Stopps üben.' },
    'Biu Tze': { f: 'Hektik; Struktur bricht; große Wege.', c: 'Kompakt und strukturiert. Sequenzen sauber üben, dann verbinden.' },

    // --- Kickboxen Flows ---
    'Flow 1': { f: 'Front-Kick zu tief/ohne Kammer; Roundhouse ohne Hüftdrehung; Seitenwechsel mit Stolpern; Atmung aus; kein Recoil.', c: 'Starte langsam: Kammer → strecken → Recoil pro Kick. Seitenwechsel bewusst als Schritt setzen. Erst sauber, dann Tempo.' },
    'Flow 2': { f: 'Jab zu weit ausgeholt; Hook ohne Hüfte; Roundhouse zu früh/zu tief; Seitenwechsel unsauber; Deckung vergessen.', c: 'Jab nur aus Schulter. Hook mit Hüftrotation einleiten. Roundhouse erst nach Hüftdrehung. Kombination fließend verbinden.' },
    'Flow 3': { f: 'Check zu spät/zu weich; Low-Kick ohne Hüfte; Jab-Cross-Jab zu langsam; Seitenwechsel mit Lücke in der Deckung.', c: 'Check aktiv und früh setzen. Low-Kick mit Hüfteindrehung für Power. Handkombination schnell und kompakt. Nach Abschluss Deckung schließen.' },

    // --- Animal Movements ---
    'Cat': { f: 'Kreuzgang schief (Arm und Bein auf derselben Seite); Hände/Füße schleifen am Boden; Rücken durchgedrückt oder zu stark gewölbt; Kopf schaut nach unten; Tempo zu hoch, Koordination geht verloren.', c: 'Erst 5-10 m langsam, Qualität vor Distanz. Knie 2-3 cm über dem Boden. Hände flach und breit aufstellen, Fersen Richtung Po. Blick nach vorn-unten, Nacken ruhig. Tempo erst steigern, wenn der diagonale Rhythmus sitzt.' },
    'Frog': { f: 'In der Hocke zu hoch, kein Stretch; mit gestreckten Beinen landen; nicht mit den Händen abfedern (Handgelenke und Schulter zahlen); Hüfte zu hoch, der Dehnverlust fehlt.', c: 'Federn statt abbremsen: Energie vorab speichern und in der Landung zurückgeben. 5-8 saubere Reps mit voller Erholung. Als Aufwärmübung vor dem Techniktraining. Landung zuerst mit den Händen, dann die Füße.' },
    'Bear': { f: 'Hüfte zu niedrig, sodass kein klares Dreieck entsteht; Knie gebeugt statt durchgestreckt; Fersen hochgezogen statt sanft Richtung Boden; Hohlkreuz statt langem, geradem Rücken; Schultern zu den Ohren hochgezogen oder Nacken eingeklemmt; Hände nicht flächig, Finger nicht gespreizt; Blick nach vorn statt durch die Beine.', c: 'Hüfte bewusst maximal nach oben schieben, dann die Knie strecken und die Fersen sanft Richtung Boden führen – wenn sie nicht ganz unten sind, ist das in Ordnung. Gewicht gleichmäßig auf Hände und Füße verteilen, die Linie von den Handwurzeln über das Steißbein zu den Fersen spannen. Kopf schwer zwischen die Oberarmen hängen lassen, Nacken weich. Statisch halten oder fließend in die Dehnung hineinatmen; Handgelenke und Schultern vorher mobilisieren.' },
    'Monkey': { f: 'Gewicht bleibt an den Beinen statt komplett auf den Händen; Hüfte schiebt sich nach vorn statt zu rotieren; Beine stampfen, statt sich zu entlasten und nachzuziehen; Nacken- und Schulterspannung steigt mit dem Tempo.', c: 'Das Gefühl "60 % Last auf den Händen" ist das Ziel. Hüfte pro Schritt 180° mitdrehen, ohne Anlauf. Langsam starten und Tempo nur erhöhen, wenn die Rotation sauber bleibt. Bewusst entspannt arbeiten.' },
    'Crab': { f: 'Becken zu tief, dadurch runder Rücken; Ellbogen durchgedrückt/locked; Gewicht nur auf den Händen oder nur auf den Füßen; Hüfte dreht mit nach vorn; Schultern schieben sich zu den Ohren.', c: 'Becken so hoch wie möglich, Rücken lang wie ein Tisch. Ellbogen leicht gebeugt in Richtung Rippen. Erst diagonal, dann seitlich als Variante. Guter Ausgleich zu den Bär-Bewegungen.' },
    'Horse': { f: 'Knie kippen nach innen; Gesäß zu weit nach hinten, Vorderfuß unbelastet; Rücken rund und Schultern einfallend; Knie über die Zehen hinaus; flache Knie und Ächzen statt Struktur.', c: 'Korrekt heißt: die Position 1-2 Minuten ruhig halten, nicht maximal. Knie aktiv nach vorn über die Zehen drücken. Gesäß leicht zurück, Fersen belasten, Vorderfuß bleibt voll. Bauchnabel zur Lende, Brust offen, Genick lang. Atmen, nicht anhalten.' },
    'Duck': { f: 'Fersen heben ab (die Bewegung wird aus dem Fuß "gestohlt"); Rücken rund, Schultern nach vorn; Hüfte hebt und senkt bei jedem Schritt; zu flach, obwohl die Beine es könnten; Knie zusammenfallen lassen.', c: 'Erst Mobilität aufbauen (Hüfte, Knöchel), dann die Übung. Fersen müssen am Boden bleiben, sonst langsamer und höher arbeiten. Hüfthöhe konstant halten, Blick nach vorn. 2x 10-15 kontrollierte Schritte je Richtung oder 20-30 s. Gewicht erst, wenn die Position sauber hält.' },
    'Crocodile': { f: 'Hüfte zu hoch; Rumpf durchsackt mit Schmerz in der Lende; Ellbogen zu weit außen gespreizt; Knie nicht zum Ellbogen, also kein echtes Krokodil; Tempo zu schnell, es wird ein Sprint statt einer Bewegung.', c: 'Härteste Übung des Sets - erst wenn Cat sitzt. 30 s langsam vorwärts oder rückwärts, zunächst nicht seitlich. Ellbogen nah am Rumpf, Körper parallel zum Boden. 2-3 Runden à 20-30 s mit 30-60 s Pause. Bei Handgelenk- oder Schulterproblemen mit Monkey überbrücken.' },
    'Side Monkey Squat Twist': { f: 'Hartes, unkontrolliertes Landen im Squat (Knie kippen nach innen); Körpergewicht bleibt auf den Beinen statt kurz über den Armen abgefangen zu werden; hektische Rotation ohne Balance beim Aufrichten; zu hohes Tempo auf Kosten von Knie- und Landekontrolle.', c: 'Zuerst langsam die seitliche Gewichtsverlagerung über die Hände und die weiche Landung im tiefen Squat üben, bevor der Surfbrett-Twist dynamisch eingebaut wird. Knie aktiv in Richtung Zehen führen, Rumpf stabil halten und gleichmäßig atmen.' },
    'Crawl Position Push-Up': { f: 'Knie berühren den Boden oder steigen zu hoch (Verlust der isometrischen Beinspannung); Schultern weichen hinter die Handgelenke aus; Rumpf sackt beim Absenken ins Hohlkreuz durch; Knie werden nicht weit genug zur Seite gedreht, sodass Platz für den Push-up fehlt.', c: 'Knie durchgehend wenige Zentimeter über dem Boden halten und Rumpf aktiv anspannen. Zunächst kontrolliert im Wechsel links/rechts arbeiten; erst wenn Rumpf-, Bein- und Schulterkontrolle stabil sitzen, mit Vorwärtskrabbeln kombinieren.' },

    // --- Krafttraining ---
    'L-Sit': { f: 'Schultern hochgezogen und passiv; Beine gebeugt oder sinken ab; Oberkörper kippt nach hinten oder rundet sich; Handgelenke überlastet, Atmung angehalten.', c: 'Erst Tuck-Sit, dann eine Ferse nach der anderen strecken. Schultern aktiv drücken, Becken leicht posterior kippen, kurze Sätze (5–10 s) mit sauberer Haltung.' },
    'Planche': { f: 'Schultern nicht weit genug vor; Ellenbogen gebeugt oder gebeugt bleibend; Hüfte zu hoch oder Becken sackt durch; Blick zu weit hinten, Linie bricht.', c: 'Progression: Tuck → Advanced Tuck → Straddle. Gewicht konsequent nach vorn verlagern, Schultern aktiv nach vorn-unten drücken, nur halten, wenn Rumpf und Beine eine Linie bilden.' },
    'Hängen (Klimmzugstange)': { f: 'Passiv in den Schultern einsacken; Daumen offen/falsch; Beine pendeln oder schwingen; Nacken verkrampft, Atmung flach.', c: 'Schultern bewusst nach unten ziehen (aktiv), gleichmäßig greifen, Körper ruhig lassen. Kurz hängen und Pausen einbauen, wenn Griff oder Schultern nachlassen.' },
    'Leg raises (Klimmzugstange)': { f: 'Schwung aus den Beinen/Hüfte; Hohlkreuz beim Heben; Schultern sacken ein; Beine nur kurz angehoben und unkontrolliert gesenkt.', c: 'Langsam heben und senken, Becken leicht posterior kippen, Schultern aktiv unten halten. Bei Unsicherheit erst Hanging Knee Raises, dann gestreckt.' },
    'Pike-Pushups': { f: 'Hüfte sinkt nach unten; Ellbogen zu weit gespreizt; Kopf kippt nach vorn statt zwischen die Hände; Handgelenke überstreckt oder schmerzhaft belastet.', c: 'Hüfte hoch lassen, Blick zwischen die Hände, Ellenbogen leicht nach außen führen. Range klein beginnen und kontrolliert steigern, bei Bedarf Füße erhöht ablegen.' },
    'Compression-Slide (bridge, L-Sit, with heels on ground)': { f: 'Fersen verlieren Bodenkontakt; zu schnell und schwungvoll gleiten; Becken kippt unkontrolliert; Schultern einklappen, Atmung stockt.', c: 'Sehr langsam und bewusst arbeiten, Fersen kontinuierlich am Boden führen, Schultern aktiv halten. Kleine Wiederholungen mit Fokus auf Kompression aus der Hüfte.' },
    'Farmers Carry': { f: 'Schultern hochgezogen oder einfallend; Oberkörper kippt oder rotiert; zu große/ungleichmäßige Schritte; Gewichte ungleich getragen; Luft angehalten.', c: 'Schultern aktiv tief, Rippen über dem Becken, Blick gerade. Kurze kontrollierte Schritte, gleichmäßig atmen. Steigerung über Distanz/Zeit, dann über Last.' },
    'Kniebeuge': { f: 'Knie kippen nach innen (Valgus); Fersen heben vom Boden ab; unterer Rücken rundet in der Tiefe; Oberkörper klappt zu stark nach vorn; zu schnelles Absinken ohne Spannung.', c: 'Gewicht gleichmäßig über den ganzen Fuß verteilen (Ferse, Groß- und Kleinzehenballen), Knie aktiv Richtung Zehen führen, Rumpf leicht anspannen. Varianten nach Tagesziel wählen (z. B. Sumo/Cossack für Mobilität, Jump für Explosivität, Pistol für einbeinige Kraft).' },
    'Liegestütz': { f: 'Hüfte hängt durch (Hohlkreuz) oder steht zu hoch; Ellenbogen stark nach außen abgespreizt (90°); halbe Bewegungsamplitude; Kopf fällt nach unten.', c: 'Bauch und Gesäß aktiv anspannen, Hände fest in den Boden schrauben und Brust kontrolliert absenken. Variante nach Trainingsziel wählen (z. B. Incline als Einstieg, Diamant für Trizeps, Explosive für Schnellkraft, Archer/Einarmig für Maximalkraft).' },
    'Klimmzüge': { f: 'Schwung holen aus Hüfte oder Beinen; halbe Wiederholungen ohne volle Streckung unten; Schultern hochgezogen zu den Ohren; Kinn überstreckt nach vorn statt Brust zur Stange zu ziehen.', c: 'Jede Wiederholung aus dem aktiven Hängen starten, Ellenbogen Richtung Hüfte ziehen und langsam ablassen. Variante nach Trainingsziel wählen (z. B. Chin-ups/Neutral-Grip als Einstieg, L-Sit für Core, Chest-to-Bar für Schnellkraft, Archer/Einarmig für Maximalkraft).' },
    'Pistol Squat': { f: 'Ferse hebt ab oder das Knie kippt nach innen; das freie Bein sinkt ab; Schwung aus dem Oberkörper; das Standbein knickt ein; zu schnell in die Tiefe.', c: 'Mit Festhalten an einer Stange oder einem Türrahmen starten, das Standbein auf eine kleine Erhöhung stellen und die freie Ferse leicht anheben. Langsam ablassen (3–4 s), kurz unten halten, kontrolliert hochdrücken. Pro Seite 3–5 saubere Wiederholungen; bei Knieschmerzen abbrechen und eine Regression wählen.' },
    'Get-Ups': { f: 'Mit zu viel Schwung oder Ego arbeiten; zu schweres Level wählen; Bewegungen ruckartig statt flüssig ausführen; harte Unterlage ohne Knieschutz.', c: 'Im Sitzen (Beine gestreckt) das passende Level wählen: C (>1 Hand/Hilfe), B (1 Hand), A (ohne Hände). Für die Knie möglichst auf Teppich oder Gras üben.' },
  };


  function normTermKey(s) { return String(s || '').trim(); }

  // NOTE: this avoids ES2018 Unicode codepoint escapes (\u{...}) to prevent syntax errors in some editors/browsers.
  function canonicalTerm(term) {
    let s = String(term || '').trim();

    // Remove leading emoji/symbol (surrogate pair or BMP symbols)
    s = s.replace(/^(?:[\u2600-\u27BF]|[\uD83C-\uDBFF][\uDC00-\uDFFF])\s*/, '');
    s = s.replace(/^[•\-]\s*/, '');

    // Strip leading roman numerals like "I " / "II "
    s = s.replace(/^(?:[IVX]+)\s+/i, '');

    // Strip some trailing meta parentheses (keep romanization parentheses like "(jeongul seogi)")
    let m = s.match(/\s*\(([^)]+)\)\s*$/);
    if (m) {
      let inside = String(m[1] || '').trim();
      let looksCode = /^[A-Z0-9\-]{1,8}$/.test(inside);
      let hasDigits = /[0-9]/.test(inside);
      let hasMetaWords = /(Sätze|Teile|x|—)/i.test(inside);
      let looksLowerRomanization = /^[a-zäöüß\s\-]+$/i.test(inside) && inside.toLowerCase() === inside && inside.indexOf(' ') !== -1;
      if ((looksCode || hasDigits || hasMetaWords) && !looksLowerRomanization) {
        s = s.replace(/\s*\([^)]+\)\s*$/, '').trim();
      }
    }
    return s;
  }


  function slugifyForPic(term) {
    // Robust: entfernt Emojis/Sonderzeichen, normalisiert Umlaute, macht snake_case.
    let s = String(term || '').trim();
    // Entferne führende Bullet/Striche
    s = s.replace(/^[\s•\-–—]+/, '');
    // Entferne gängige Emoji/Symbol-Starts (surrogate pair oder BMP)
    s = s.replace(/^(?:[\u2600-\u27BF]|[\uD83C-\uDBFF][\uDC00-\uDFFF])\s*/, '');
    s = canonicalTerm(s) || s;
    s = s.toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
    // Nur Buchstaben/Zahlen/Leerzeichen behalten
    s = s.replace(/[^a-z0-9\s]/g, ' ');
    // Mehrfachspaces -> underscore
    s = s.trim().replace(/\s+/g, '_');
    return s;
  }

  function termImageUrl(term) {
    const raw = String(term || '').trim();
    const canon = canonicalTerm(raw) || raw;

    // 1) Manuelle Overrides
    if (TERM_IMAGES && TERM_IMAGES[canon]) return TERM_IMAGES[canon];

    // 2) Automatisch: ./pics/<slug>.png
    const slug = slugifyForPic(raw);
    if (slug) return './pics/' + slug + '.png';

    // 3) Fallback
    return DEFAULT_INFO_IMAGE;
  }
  function termAudioUrl(term) {
    // Analog zum Bild: nutzt slugifyForPic(term) -> ./audio/<slug>.mp3
    try {
      const raw = String(term || '').trim();
      const slug = slugifyForPic(raw);
      if (!slug) return null;
      return './audio/' + slug + '.mp3';
    } catch(e){ return null; }
  }



  function addGloss(term, entry) { glossary[canonicalTerm(term)] = entry; }

  addGloss('Chi Sao („Klebende Hände")', {
    ctx: 'Wing Chun',
    t: '„Klebende Hände“ (Partnerdrill)',
    m: 'Kontakt-Drill am Unterarm: Druck/Entlastung fühlen, mit Struktur „kleben“ und reagieren.',
    z: 'Sensitivität, Reflexe, Öffnungen erkennen, Kontrolle der Mittellinie.',
    p: 'Ökonomie + Timing + Struktur (kleine Bewegung, große Wirkung).'
  });


  // ========= TKD: Einschrittkampf – Unterscheidungen (Popups) =========
  addGloss('Stufe: Ilbo', { ctx: 'Taekwondo', t: 'Ilbo (1 Schritt)', m: 'Ein Angriffsschritt -> Abwehr -> Konter.', z: 'Timing + Distanz.', p: 'Sauber vor schnell.' });
  addGloss('Stufe: Ibo', { ctx: 'Taekwondo', t: 'Ibo (2 Schritte)', m: 'Zwei Schritte/Sequenz, Übergänge halten.', z: 'Rhythmus + zweite Linie.', p: 'Position sichern.' });
  addGloss('Stufe: Sambo', { ctx: 'Taekwondo', t: 'Sambo (3 Schritte)', m: 'Längere Sequenz, dynamisch aber kontrolliert.', z: 'Struktur unter Tempo.', p: 'Stabilität vor Speed.' });
  addGloss('Angriff: Hand', { ctx: 'Taekwondo', t: 'Angriff Hand', m: 'Gerade Linie (Faust/Handkante).', z: 'Linie schließen -> kontern.', p: 'Kurze Wege.' });
  addGloss('Angriff: Fuß', { ctx: 'Taekwondo', t: 'Angriff Fuß', m: 'Kick-Linie (größere Distanz).', z: 'Kick-Timing + Balance.', p: 'Hüfte lesen.' });
  addGloss('Angriff: gemischt', { ctx: 'Taekwondo', t: 'Angriff gemischt', m: 'Hand+Fuß kombiniert (Distanzwechsel).', z: 'Übergänge erkennen.', p: 'Kontrolle.' });
  addGloss('Zielhöhe: tief', { ctx: 'Taekwondo', t: 'Ziel tief', m: 'Unteres Ziel (Bein/Unterkörper).', z: 'Stabilität + Timing.', p: 'Knie beugen statt kippen.' });
  addGloss('Zielhöhe: mittel', { ctx: 'Taekwondo', t: 'Ziel mittel', m: 'Rumpf (Standardlinie).', z: 'Distanz + Hüfte verbinden.', p: 'Treffer aus Stand+Hüfte.' });
  addGloss('Zielhöhe: hoch', { ctx: 'Taekwondo', t: 'Ziel hoch', m: 'Kopf/oben: Präzision + Kontrolle.', z: 'Balance + Recoil.', p: 'Kontrolle vor Power.' });
  addGloss('Verteidigung: Block', { ctx: 'Taekwondo', t: 'Block', m: 'Linie schließen/umlenken.', z: 'Schutz + Konterfenster.', p: 'Kompakt.' });
  addGloss('Verteidigung: Ausweichen', { ctx: 'Taekwondo', t: 'Ausweichen', m: 'Ziel aus Linie nehmen (Winkel/Schritt).', z: 'Timing + Winkel.', p: 'Wenig Bewegung.' });
  addGloss('Verteidigung: Abfangen', { ctx: 'Taekwondo', t: 'Abfangen', m: 'Früh stoppen/lenken.', z: 'Frühes Lesen.', p: 'Impuls statt Kraft.' });
  addGloss('Konter: Hand', { ctx: 'Taekwondo', t: 'Konter Hand', m: 'Direkter Abschluss per Handtechnik.', z: 'Schneller Treffer.', p: 'Kurze Linie.' });
  addGloss('Konter: Fuß', { ctx: 'Taekwondo', t: 'Konter Fuß', m: 'Abschluss per Kick.', z: 'Fenster auf Distanz.', p: 'Balance + Kammer.' });
  addGloss('Konter: Kombi', { ctx: 'Taekwondo', t: 'Konter Kombi', m: '2-3 Aktionen als Abschluss.', z: 'Rhythmuswechsel + Abschluss.', p: 'Sauber verbinden.' });
  addGloss('Struktur: fest', { ctx: 'Taekwondo', t: 'fest', m: 'Vorgegeben (Angriff/Abwehr/Konter).', z: 'Wiederholbarkeit.', p: 'Basics automatisieren.' });
  addGloss('Struktur: semi-free', { ctx: 'Taekwondo', t: 'semi-free', m: 'Teil vorgegeben, Teil variiert.', z: 'Anpassung im Rahmen.', p: 'Erkennen -> wählen -> sauber.' });
  addGloss('Struktur: free-attack', { ctx: 'Taekwondo', t: 'free-attack', m: 'Freier Angriff (kontrolliert) + strukturierte Reaktion.', z: 'Reaktion/Distanzlesen.', p: 'Safety + Reset.' });

  // --- Animal Movements (Weiteres) ---
  addGloss('Cat', { ctx: 'Weiteres', t: 'Katze (Cat Crawl)', m: 'Vierfüßler-Gehgang mit diagonalem Kreuzmuster: rechter Arm + linkes Bein, dann Seite wechseln. Knie bleiben 2-3 cm über dem Boden, Rücken ist lang und neutral, der Blick geht nach vorn-unten.', z: 'Wirbelsäulenmobilität und koordinative Basis für alle Vierfüßler- und Bodengangsformen.', p: 'Diagonaler Rhythmus, gleichmäßige Gewichtsverteilung, Blick voraus. Je schneller, desto sauberer die Diagonalen.' });
  addGloss('Frog', { ctx: 'Weiteres', t: 'Frosch (Frog Jump / Frogger)', m: 'Aus der tiefen Hocke explosiv abspringen und flach weit nach vorn springen; mit den Händen und dann den Füßen abfedern (Frogger-Variante), ohne zu stoppen.', z: 'Explosive Beinkraft, Landungsfähigkeit und Aufwärmen vor dem Training.', p: 'Feder statt Bremse - Energie abspeichern und in der Landung zurückgeben. Vollständige Erholung zwischen den Reps.' });
  addGloss('Bear', { ctx: 'Weiteres', t: 'Bär (Bear Pose)', m: 'Umgekehrtes V- bzw. Pyramiden-Setup: Der Hintern wird maximal nach oben Richtung Decke geschoben, sodass der Körper ein deutliches Dreieck mit dem Boden bildet. Der Rücken ist lang und gerade durchgestreckt, die Schultern aktiv geöffnet und von den Ohren weggezogen. Arme und Beine sind maximal gestreckt – die Hände flächig und fest mit gespreizten Fingern auf dem Boden, die Knie durchgestreckt, die Fersen versuchen sanft den Boden zu berühren. Der Kopf hängt entspannt zwischen den Oberarmen, der Nacken bleibt weich, der Blick geht durch die Beine nach hinten oder zu den Knien/Füßen.', z: 'Intensive Dehnung der Rückseite der Beine (Waden und Oberschenkelrückseite) sowie der Schultern; die hintere Kette wird aktiv unter Spannung und Länge gehalten.', p: 'Statische oder fließend gedehnte Haltung, bekannt als herabschauender Hund im Yoga. Die Kraft verteilt sich gleichmäßig zwischen Ober- und Unterkörper; die Körperseiten bilden eine gerade, gespannte Linie von den Handwurzeln bis zum Steißbein und von dort zu den Fersen. Kein Nackenzwicken.' });
  addGloss('Monkey', { ctx: 'Weiteres', t: 'Affe (Monkey Walk)', m: 'Handgestützter Seitwärtsgang, bei dem die Hüfte pro Schritt um 180° mitrotiert und die Beine nur kurz nachziehen; das Gewicht liegt vorwiegend auf den Händen.', z: 'Agilität, Hüftmobilität und die Fähigkeit, das Gewicht schnell zu verlagern.', p: 'Aus dem Kreuzgang der Katze entsteht eine Drehung. Agilität braucht eine tiefe, stabile Wurzel - nicht nur Schnelligkeit.' });
  addGloss('Crab', { ctx: 'Weiteres', t: 'Krabbe (Crab Walk / Reverse Tabletop)', m: 'Position mit Händen hinter dem Körper, Fingern zum Po, Becken zur Decke gedrückt und Füße als Dreifüßpunkt: das Becken wandert seitlich, diagonal oder nach vorn, der Rücken bleibt lang.', z: 'Rumpfextension, hintere Kette (Gesäß, Beinrückseite) und Schulterstabilität.', p: 'Becken hoch, Rücken lang, Gewicht zwischen Händen und Füßen pendeln lassen. Der Rücken bleibt aktiv, nicht passiv.' });
  addGloss('Horse', { ctx: 'Weiteres', t: 'Pferd (Horse Stance & Gangarten)', m: 'Tiefe, breite Ausfallstellung mit gebeugten Knien und Fersen Richtung Boden, dann in der Position Schrittfolgen ausführen: vor, seitlich oder rückwärts, ohne dass die Hüfte aufsteigt.', z: 'Beinkraft und Wurzel aus der unteren Körperhälfte, Ausdauer, Haltung im Alltag.', p: 'Wurzel statt Höhe - tiefer und ruhiger ist wirksamer als hoch und wackelig. Knie über den Zehen, Rücken lang, Blick frei.' });
  addGloss('Duck', { ctx: 'Weiteres', t: 'Ente (Duck Walk)', m: 'In der tiefen Hocke mit geschlossenen Knien und ganz am Boden bleibenden Fersen vorwärts gehen, Füße abwechselnd lösen, Hüfthöhe konstant halten.', z: 'Hüft- und Knöchelmobilität, Bein-Kontrolle und ein starker Übungseffekt für die Beinachse.', p: 'Ganz bleiben - Fersen am Boden. Die Hüfte ist das Lenkrad: eine Linie, ein Tempo, keine Störung.' });
  addGloss('Crocodile', { ctx: 'Weiteres', t: 'Krokodil (Crocodile Crawl)', m: 'Sehr niedriger Vierfüßler-Gang, Rumpf und Beine bleiben nahezu parallel zum Boden, Ellbogen eng am Körper, das Knie wandert zum gegenüberliegenden Ellbogen.', z: 'Maximales Core- und Rumpfkrafttraining, Körperspannung und Ausdauer.', p: 'Die härteste Form im Set - Qualität vor Distanz. Erst queren, dann längs. Bei Schulter- oder Handgelenksproblemen mit Cat überbrücken.' });
  addGloss('Side Monkey Squat Twist', { ctx: 'Weiteres', t: 'Side Monkey Squat Twist (Seitlicher Affen-Squat mit Rotation)', m: 'Aus dem tiefen Squat die Hände seitlich in Bewegungsrichtung aufsetzen, mit den Beinen abdrücken, das Körpergewicht kurz über den Armen abfangen und auf der anderen Seite der Hände wieder im Squat landen. Beim Aufrichten das seitliche Bein nach vorn drehen (ähnlich wie beim Absprung auf ein Surfbrett) und zurück in den Squat springen, danach im Flow zur Gegenseite.', z: 'Ganzkörper-Flow für Beinkraft, Beinmobilität, Core-Kraft durch Rotation, Oberkörper-/Stützkraft sowie Koordination.', p: 'Seitliches Abstützen, Landekontrolle im tiefen Squat und Rotation fordern Knie, Koordination und Ausdauer sofort. Gewicht kontrolliert über den Armen abfangen, weich im Squat landen und erst dann flüssig in den Seitenwechsel gehen.' });
  addGloss('Crawl Position Push-Up', { ctx: 'Weiteres', t: 'Crawl Position Push-Up (Liegestütz aus der Krabbelposition)', m: 'Start in der Krabbelposition mit gebeugten Beinen, Knien knapp über dem Boden unterhalb der Hüfte und Schultern über den Handgelenken. Die Knie zur Seite drehen, um Platz zu schaffen, die Brust Richtung Boden absenken (Push-up), wieder hochdrücken und in die Ausgangsposition zurückkehren – im Flow zur anderen Seite, später auch mit Vorwärtskrabbeln kombinierbar.', z: 'Oberkörper- bzw. Druckkraft, Beinstabilität und Core-Stabilität; über die Spannung an den Kniescheiben zusätzlich Knie, Fußgelenke und Quadrizeps.', p: 'Hohe isometrische Spannung in den Beinen bei gleichzeitiger Rumpf- und Schulterkontrolle. Knie konstant knapp über dem Boden und Schultern stabil über den Handgelenken halten; im Flow sauber zur Gegenseite wechseln.' });


  // --- Krafttraining (Weiteres) ---
  addGloss('L-Sit', { ctx: 'Weiteres', t: 'L-Sit (L-Sitz)', m: 'Aus dem Stütz auf den Händen die Beine geschlossen und gestreckt nach vorn heben, Rumpf aufrecht, Schultern aktiv über den Handgelenken, Becken leicht nach hinten kippen; Position ruhig halten.', z: 'Core-, Hüftbeuger- und Schulterkraft, aktive Kompression und Kontrolle der Körperlinie.', p: 'Schultern tief drücken statt hochziehen, Becken leicht posterior kippen, Beine auf Hüfthöhe oder höher. Lieber kurz und sauber als lange Wackel-Position, gleichmäßig atmen.' });
  addGloss('Planche', { ctx: 'Weiteres', t: 'Planche (Planche Hold)', m: 'Aus der Liegestützposition das Gewicht nach vorn verlagern, Schultern über und leicht vor den Handgelenken, Arme strecken, Beine geschlossen hinter sich anheben, Rumpf leicht runden und halten.', z: 'Schulter-, Trizeps- und Corekraft, stabile Schultern unter Hebelwirkung und Kontrolle der Körperlinie.', p: 'Handflächen breit aufstellen, Schultern aktiv nach vorn-unten drücken, Blick zwischen die Hände, Becken leicht einkrümmen. Nur so lange halten, wie die Linie sauber bleibt.' });
  addGloss('Hängen (Klimmzugstange)', { ctx: 'Weiteres', t: 'Hängen (Dead Hang an der Klimmzugstange)', m: 'Mit beiden Händen schulterbreit oder etwas breiter greifen, Arme strecken, Schultern aktiv nach unten ziehen, Rumpf ruhig lassen und die Beine entspannt hängen.', z: 'Griffkraft, aktive Schulterstabilität, Zugvorbereitung und Entlastung der Wirbelsäule nach dem Training.', p: 'Schultern von den Ohren weg ziehen statt passiv einzusacken, Daumen um die Stange, Blick gerade, ruhig atmen. Als aktives oder entspanntes Hängen variieren.' });
  addGloss('Leg raises (Klimmzugstange)', { ctx: 'Weiteres', t: 'Leg raises (Hanging Leg Raise)', m: 'Im Hängen die Beine geschlossen kontrolliert nach vorn heben, bis sie horizontal sind oder die Hände erreichen, dann langsam ohne Schwung senken. Erleichterung: Knie leicht beugen.', z: 'Unterbauch-, Hüftbeuger- und Core-Kraft, Kontrolle der Beckenkippung unter Zugbelastung.', p: 'Becken leicht nach hinten kippen statt Hohlkreuz, Schultern aktiv unten halten, heben und senken gleichmäßig langsam ausführen.' });
  addGloss('Pike-Pushups', { ctx: 'Weiteres', t: 'Pike-Pushups (Pike Push-up)', m: 'Aus dem Vierfüßler in die nach unten gerichtete Hundesstellung: Hüfte hoch, Beine fast gestreckt, Hände etwas vor den Schultern. Ellenbogen leicht nach außen beugen, Kopf kontrolliert zwischen die Hände senken und hochdrücken.', z: 'Schulter- und Trizepskraft, Grundlage für Handstand und Pressbewegungen.', p: 'Hüfte bleibt hoch, Blick zwischen die Hände, Fersen Richtung Boden. Langsam senken, kraftvoll ausdrücken, Handgelenk nicht überstrecken.' });
  addGloss('Compression-Slide (bridge, L-Sit, with heels on ground)', { ctx: 'Weiteres', t: 'Compression-Slide (Brücke → L-Sit, Fersen am Boden)', m: 'Aus der Brücke mit Händen hinter den Schultern und Fersen am Boden das Becken hochdrücken, dann mit aktiver Hüftbeugung und nach vorn gleitenden Fersen in die L-Sit-Kompression gehen. Fersen bleiben am Boden, Beine geschlossen.', z: 'Verbindung von Extension und Flexion: Hüftbeuger, Core und hintere Kette, aktive Kompression und Übergangskontrolle.', p: 'Sehr langsam gleiten, Fersen bleiben in Kontakt, Becken kontrolliert kippen, Schultern aktiv, Atem gleichmäßig. Die Kompression kommt aus der Hüfte, nicht aus dem Oberkörper.' });
  addGloss('Farmers Carry', { ctx: 'Weiteres', t: 'Farmers Carry (Farmer\'s Walk)', m: 'Gewichte (z. B. Kettlebells oder Kurzhanteln) beidseitig greifen, aufrichten und mit aufrechtem Oberkörper kontrolliert gehen; Schultern tief, Rumpf gespannt, Arme gestreckt an den Seiten.', z: 'Griffkraft, Rumpf- und Schulterstabilität, Haltungskontrolle im Gehen und Ganzkörper-Spannung.', p: 'Kurze, gleichmäßige Schritte, Blick gerade, Rippen über dem Becken, gleichmäßig atmen. Last zuerst moderat wählen und Distanz/Zeit sauber steigern.' });
  addGloss('Kniebeuge', {
    ctx: 'Weiteres',
    t: 'Squat (Kniebeuge)',
    m: 'Hüfte nach hinten/unten, Knie über Zehen, Fersen am Boden.',
    variants: [
      { name: 'Klassisch', desc: 'Schulterbreit, universelle Basis.' },
      { name: 'Sumo', desc: 'Weiter Stand, Zehen außen – Adduktoren & Hüfte.' },
      { name: 'Eng', desc: 'Füße schmal – Quadrizeps & Sprunggelenk.' },
      { name: 'Cossack', desc: 'Seitlich tief auf ein Bein – Hüftmobilität.' },
      { name: 'Split / Bulgarian', desc: 'Ausfallschritt (hinten ggf. erhöht) – Balance.' },
      { name: 'Pistol Squat', desc: 'Einbeinig tief, freies Bein vorn gestreckt.' },
      { name: 'Jump Squat', desc: 'Explosiv abspringen, weich landen.' }
    ],
    z: 'Beinkraft, Hüft-/Knöchelmobilität, Stabilität und Explosivität.',
    p: 'Beinachse stabil, Dreipunkt-Stand, neutraler Rücken – Qualität vor Tiefe.'
  });
  addGloss('Liegestütz', {
    ctx: 'Weiteres',
    t: 'Push-up (Liegestütz)',
    m: 'Körper in einer geraden Linie, Rumpf und Gesäß aktiv; kontrolliert absenken und kraftvoll hochdrücken.',
    variants: [
      { name: 'Standard-Liegestütze', desc: 'Basis: Brust, Schulter, Trizeps.' },
      { name: 'Breite Liegestütze', desc: 'Fokus: Brust.' },
      { name: 'Diamant- / Enge Liegestütze', desc: 'Fokus: Trizeps, innere Brust.' },
      { name: 'Incline Push-ups / Hände erhöht', desc: 'Leichter, untere Brust.' },
      { name: 'Decline Push-ups / Füße erhöht', desc: 'Schwerer, obere Brust, vordere Schulter.' },
      { name: 'Archer Push-ups', desc: 'Einarmige Vorstufe.' },
      { name: 'Pseudo Planche Push-ups', desc: 'Schultern weit nach vorne, Rumpf.' },
      { name: 'Explosive / Clap Push-ups', desc: 'Schnellkraft.' },
      { name: 'Einarmige Liegestütze', desc: 'Kraft, Anti-Rotation.' }
    ],
    z: 'Oberkörper-Druckkraft (Brust, Schultern, Trizeps), Rumpfspannung, Schnellkraft und Anti-Rotation.',
    p: 'Saubere Körperspannung von Kopf bis Ferse, Ellenbogen kontrolliert geführt (~45° statt stark abgespreizt) – Qualität vor Wiederholungszahl.'
  });
  addGloss('Klimmzüge', {
    ctx: 'Weiteres',
    t: 'Pull-up (Klimmzüge)',
    m: 'Aus dem aktiven Hängen Schulterblätter nach unten-hinten ziehen, Brust Richtung Stange führen und kontrolliert bis in die volle Streckung absenken.',
    variants: [
      { name: 'Standard-Klimmzüge / Pull-ups', desc: 'Obergriff, schulterbreit+: Rückenbreite, Latissimus.' },
      { name: 'Chin-ups', desc: 'Untergriff, schulterbreit: Bizeps, unterer/mittlerer Latissimus.' },
      { name: 'Neutral-Grip Pull-ups', desc: 'Parallelgriff: gelenkschonend, Brachialis, Rücken.' },
      { name: 'Weite Klimmzüge', desc: 'Starker Fokus: äußerer Latissimus, Teres major.' },
      { name: 'Enge Klimmzüge', desc: 'Fokus: Arme, Rumpf, untere Fasern.' },
      { name: 'Commando Pull-ups', desc: 'Seitlich zur Stange, wechselnde Seite: Anti-Rotation, Rücken/Arme.' },
      { name: 'Archer Pull-ups', desc: 'Gewicht einseitig verlagern: Vorstufe zu einarmigen Klimmzügen.' },
      { name: 'Explosive / Chest-to-Bar Pull-ups', desc: 'Brust an die Stange: Zugkraft, Schnellkraft.' },
      { name: 'L-Sit Pull-ups', desc: 'Beine gestreckt vorn: Core, Hüftbeuger, Zugkraft.' },
      { name: 'Einarmige Klimmzüge', desc: 'Maximalkraft, Rumpfspannung.' }
    ],
    z: 'Oberkörper-Zugkraft (Latissimus, oberer Rücken, Arme), Griffkraft, Schulterstabilität, Core und Schnellkraft.',
    p: 'Schultern aktiv von den Ohren wegziehen, kein Schwung aus den Beinen, volle Bewegungsamplitude – Kontrolle vor Wiederholungszahl.'
  });
  addGloss('Pistol Squat', { ctx: 'Weiteres', t: 'Pistol Squat (einseitige Kniebeuge)', m: 'Auf einem Bein stehen und das andere Bein gestreckt nach vorn anheben. Kontrolliert in die tiefe Hocke auf dem Standbein absenken – die Ferse bleibt am Boden, das Knie folgt der Fußachse – und ohne Schwung wieder aufrichten. Das freie Bein bleibt möglichst gestreckt und dient als Gegengewicht.', z: 'Einbeinige Beinkraft, Balance und Knöchel-/Hüftmobilität; verbessert Knie- und Hüftstabilität sowie die Kontrolle über die Körpermitte.', p: 'Qualität vor Tiefe: Ferse am Boden, Knie über dem Fuß, Rumpf aufrecht. Erst mit Zielhilfe (Stange/Türrahmen) oder auf einer Erhöhung arbeiten, dann Tiefe und freie Ausführung steigern.' });
  addGloss('Get-Ups', {
    ctx: 'Weiteres',
    t: 'Vom Boden aufstehen',
    m: 'Vom Sitzen kontrolliert aufstehen (und wieder hinunter). Stufen: C (>1 Hand/Hilfe), B (1 Hand), A (ohne Hände).',
    variantsTitle: 'Übungen (Level 1–10)',
    variants: [
      { name: 'L1 Rollover (C)', desc: 'Über Hände/Seite in Vierfüßler & Ausfallschritt hoch.' },
      { name: 'L2 Two-Handed Rock (C)', desc: '1 Bein anziehen, mit 2 Händen über Hüfte aufstehen.' },
      { name: 'L3 One-Hand Thread (B)', desc: '1 Hand + Gegenfuß stützen, anderes Bein durchfädeln.' },
      { name: 'L4 Tactical Get-Up (B)', desc: 'Bein unterlagern, gleiche Hand stützt, Ausfallschritt.' },
      { name: 'L5 Z-Sit Stand-Up (B)', desc: 'Z-Sitz, mit 1 Hand abdrücken & aufstehen (Hüftmobilität).' },
      { name: 'L6 Push to Squat (B)', desc: 'Fersen ans Gesäß, mit 1 Hand in tiefen Squat drücken.' },
      { name: 'L7 Fisherman Get-Up (A)', desc: 'Ohne Hände über Rumpf/Hüfte (leicht wippen) hoch.' },
      { name: 'L8 Z-Sit Get-Up (A)', desc: 'Aus dem Z-Sitz ohne Hände aufstehen.' },
      { name: 'L9 Cross-Legged (A)', desc: 'Knöchel kreuzen, Fersen anziehen und frei aufstehen.' },
      { name: 'L10 Squat Stand-Up (A)', desc: 'Direkt aus tiefem Squat ohne Hände aufstehen.' }
    ],
    z: 'Aktive Mobilität, Kraft, Balance und sicheres Aufstehen im Alltag.',
    p: 'Aktive Beweglichkeit statt nur passivem Dehnen – Bewegungsqualität vor Ego, Stufen C → B → A steigern.'
  });

  function tkdKickEntry(term) {
    let t = canonicalTerm(term);
    let map = {
      'Ap Chagui': { t: 'Fronttritt (nach vorn)', m: 'Knie hoch, Fußballen/Spann einsetzen; gerade nach vorn stoßen und sauber zurückziehen.', z: 'Distanz aufbauen, Timing für direkte Treffer, Kontrolle und Schnelligkeit.', p: 'Hüftvorschub, stabile Achse, Recoil – Präzision vor Power.' },
      'Naeryo Chagui': { t: 'Axttritt / Abwärtstritt', m: 'Bein hoch anheben und kontrolliert von oben nach unten „fällen“ (Ferse/Spann je nach Stil).', z: 'Abwärtsdruck, Guard brechen, Reichweite nutzen.', p: 'Balance, kontrollierte Hüfte, gerader Oberkörper – sauberer Winkel.' },
      'Dollyo Chagui': { t: 'Rundtritt', m: 'Knie anheben, Hüfte drehen, rund zur Seite einschlagen (Spann/Rist).', z: 'Treffer aus Winkel, Speed-Power, Hüftrotation trainieren.', p: 'Hüftrotation + Standstabilität + schnelles Recoil.' },
      'Yop Chagui': { t: 'Seittritt', m: 'Knie hoch, Hüfte „einrasten“, Ferse gerade seitlich stoßen.', z: 'Stopp-Kick, Distanz halten, starke Linie.', p: 'Körperlinie/Struktur, Ferse führt, Rumpfspannung.' },
      'Pandae Dollyo Chagui': { t: 'Gegen-Rundtritt / Reverse Roundhouse', m: 'Rundtritt mit Gegenbewegung/anderem Hüftwinkel – trifft oft „von außen“.', z: 'Winkelwechsel, unerwartete Linie, Timing.', p: 'Rotation + Balance; kontrollierter Fußweg.' },
      'Tui Chagui': { t: 'Rückwärtskick / Back Kick', m: 'Drehen, Blick über Schulter, Ferse gerade nach hinten stoßen.', z: 'Konter aus Distanz, starke Gerade, Timing beim Drehen.', p: 'Blick zuerst, Hüfte gerade, stabile Standachse.' },
      'Twio Yop Chagui': { t: 'Sprungseittritt', m: 'Abspringen und Seittritt in der Luft mit Ferse ausstoßen.', z: 'Explosivität, Distanz überbrücken, sauberes Treffen unter Dynamik.', p: 'Timing beim Absprung, Struktur in der Luft, sichere Landung.' }
    };
    return map[t] || null;
  }

  function wcTechEntry(term) {
    let t = canonicalTerm(term);
    let map = {
      'Fook Sao': { t: '„Kontrollierende/leitende Hand“', m: 'Unterarm führt kontrolliert, hält Kontakt und „fühlt“ Druck.', z: 'Kontakt halten, Linie kontrollieren, Übergänge vorbereiten.', p: 'Entspannte Struktur, Ellenbogenlinie, fühlen statt drücken.' },
      'Pak Sao': { t: '„Klatsch-/Schlaghand“', m: 'Kurzes Abklatschen/Abschlagen zur Öffnung, oft mit Gegenhand treffen.', z: 'Linie öffnen, Trefferfenster erzeugen.', p: 'Kurzer Weg, Timing, kein Ausholen.' },
      'Tan Sao': { t: '„Tragende Hand“', m: 'Handfläche oben; lenkt ab und schützt die Mittellinie.', z: 'Umlenken + direkt kontern.', p: 'Ellenbogen tief, Kraft leiten statt blocken.' },
      'Bong Sao': { t: '„Flügelarm“', m: 'Ellbogen als „Flügel“; lenkt Kraft um, schafft Winkel.', z: 'Druck umlenken, Übergang.', p: 'Winkel statt Muskelkraft.' },
      'Jam Sao': { t: '„Sinkender Arm/Ellenbogen“', m: 'Ellenbogen senkt; stabilisiert Struktur und leitet Druck nach unten.', z: 'Struktur unter Druck, Kontrolle.', p: 'Achse, Ellenbogenlinie, Kraft nach unten.' },
      'Lap Sao': { t: '„Ziehende/Greifende Hand“', m: 'Greifen und kurz ziehen, um Linie zu öffnen/Struktur zu brechen.', z: 'Öffnung schaffen, Gegner binden.', p: 'Timing vor Kraft; kurze Aktion.' },
      'Man Sao': { t: '„Frage-/Suchhand“', m: 'Vorderhand tastet Distanz und schützt Zentrum.', z: 'Distanzgefühl, sichere Annäherung.', p: 'Entspannung, Struktur, Timing.' },
      'Wu Sao': { t: '„Schützende Hand“', m: 'Rückhand schützt Zentrum als „Sicherheitsnetz“.', z: 'Zentrum sichern, Übergänge abfangen.', p: 'Ellenbogenlinie, Ökonomie.' },
      'Huen Sao': { t: '„Kreisende Hand“', m: 'Kreisende Ableitung/Öffnung zur Veränderung des Kontakts.', z: 'Linienwechsel, Übergänge.', p: 'Kleine Kreise, Timing.' },
      'Lan Sao': { t: '„Riegelarm/Bar Arm“', m: 'Seitliches Abriegeln/Abfangen, sperrt eine Linie.', z: 'Raum kontrollieren, Konterfenster.', p: 'Struktur + Winkel.' },
      'Jing Gerk': { t: 'Fronttritt', m: 'Kurzer gerader Tritt nach vorn, oft als Stopper.', z: 'Distanz halten, Timing stören.', p: 'Minimaler Weg, Struktur.' },
      'Yap Gerk': { t: '„Abdrückendes Bein“ (nach außen)', m: 'Abwehrbein drückt nach außen, lenkt Linie ab.', z: 'Linie öffnen, stabilisieren.', p: 'Timing, Stand.' },
      'Bong Gerk': { t: '„Schwingenbein“ (nach innen)', m: 'Nach innen abwehrende Beinbewegung zum Umlenken.', z: 'Linie schließen, Distanz.', p: 'Timing, Balance.' },
      'Einarmiges Dan Chi': { t: 'Einarmiger Kontakt-Drill (Vorstufe Chi Sao)', m: 'Ein Arm im Kontakt; Rollen/Wechseln im Rhythmus.', z: 'Kontaktgefühl, Timing, Basisreflexe.', p: 'Entspannung, Ellenbogenlinie.' },
      'Beidarmiges Pon Sao': { t: 'Beidarmiger Kontakt-Drill (Vorstufe Chi Sao)', m: 'Beide Arme im Kontakt; Struktur halten und wechseln.', z: 'Sensitivität, Koordination.', p: 'Struktur, Timing, kurze Wege.' }
    };
    return map[t] || null;
  }

  function looksKorean(term) { return /Chagui|Hyong|seogi|Magki|Palmok|Sudo|Pandae|Twio|Tui/i.test(term); }
  function looksWC(term) { return /\bSao\b|\bGerk\b|\bCuan\b|Siu Nim Tao|Chum Kiu|Biu Tze|Dan Chi|Pon Sao|Mittellinie/i.test(term); }

  function autoEntry(term, ctxHint) {
    let raw = normTermKey(term);
    let canon = canonicalTerm(raw);
    let ctx = ctxHint || (looksWC(canon) ? 'Wing Chun' : (looksKorean(canon) ? 'Taekwondo' : 'Weiteres'));

    if (ctx === 'Taekwondo') {
      let k = tkdKickEntry(canon);
      if (k) return { ctx: 'Taekwondo', t: k.t, m: k.m, z: k.z, p: k.p };

      if (/Vorwärts-Stellung/i.test(canon) || /jeongul seogi/i.test(raw)) {
        return { ctx: 'Taekwondo', t: 'Vorwärts-Stellung (jeongul seogi) – langer Stand nach vorn', m: 'Vorderes Knie beugt, hinteres Bein streckt; Gewicht stabil in Linie nach vorn.', z: 'Stabilität, Reichweite, Kraftübertragung.', p: 'Bodenverbindung, Hüfte ausrichten, saubere Knieachse.' };
      }
      if (/Rückwärts-Stellung/i.test(canon) || /hugul seogi/i.test(raw)) {
        return { ctx: 'Taekwondo', t: 'Rückwärts-Stellung (hugul seogi) – defensiver Stand', m: 'Gewicht eher hinten, vorderes Bein entlastet; schnelle Wechsel möglich.', z: 'Distanzkontrolle, Konter vorbereiten.', p: 'Gewichtsverlagerung, Balance, Timing.' };
      }
      if (/Sudo Daebi Magki/i.test(canon)) {
        return { ctx: 'Taekwondo', t: 'Handkanten-Schutzblock (Sudo Daebi Magki)', m: 'Handkante in Schutzposition; blockt/lenkt mit Struktur.', z: 'Schutz + Öffnung.', p: 'Kurze Wege, stabiler Stand.' };
      }
      if (/Palmok Daebi Magki/i.test(canon)) {
        return { ctx: 'Taekwondo', t: 'Unterarm-Schutzblock (Palmok Daebi Magki)', m: 'Unterarm in Schutzposition; kontrolliert ablenken/stoppen.', z: 'Zentrum schützen, Linie umlenken.', p: 'Kraft leiten, Schulter stabil.' };
      }
      if (/Hyong/i.test(canon)) {
        return { ctx: 'Taekwondo', t: 'Form (Hyong) – festgelegte Bewegungsabfolge', m: 'Abfolge von Blöcken, Schlägen und Ständen in festem Ablauf.', z: 'Koordination, Rhythmus, Präzision, Atmung.', p: 'Timing (langsam → schnell), Hüftarbeit, Stand.' };
      }
      if (/Chagui/i.test(canon)) {
        return { ctx: 'Taekwondo', t: 'Tritt (Chagui)', m: 'Tritttechnik aus Stand/Hüfte, sauber zurückziehen.', z: 'Trefferbild, Balance, Distanzgefühl.', p: 'Hüfte, Stand, Recoil.' };
      }
      if (/Magki/i.test(canon) || /Block/i.test(canon)) {
        return { ctx: 'Taekwondo', t: 'Block / Abwehr', m: 'Angriffslinie schließen, Winkel setzen, Struktur halten.', z: 'Schutz + Gegenangriff vorbereiten.', p: 'Körperachse, kurze Wege.' };
      }
      if (/ilbo daeryeon/i.test(raw) || /Einschrittkampf/i.test(canon)) {
        return { ctx: 'Taekwondo', t: 'Einschrittkampf (ilbo daeryeon)', m: 'Partnerdrill: Angriff/Abwehr in einem Schritt mit Distanzkontrolle.', z: 'Timing, Distanz, klare Technik unter Druck.', p: 'Stand + Atmung + Timing.' };
      }
    }

    if (ctx === 'Wing Chun') {
      let wc = wcTechEntry(canon);
      if (wc) return { ctx: 'Wing Chun', t: wc.t, m: wc.m, z: wc.z, p: wc.p };

      if (/Siu Nim Tao/i.test(canon)) {
        return { ctx: 'Wing Chun', t: '„Kleine Idee Form“', m: 'Grundform im Stand: Struktur, Hände, Ellenbogenlinie.', z: 'Basisstruktur, Kraftlinie, Koordination.', p: 'Ökonomie, Mittellinie, entspannte Stabilität.' };
      }
      if (/Chum Kiu/i.test(canon)) {
        return { ctx: 'Wing Chun', t: '„Arme suchende Form“', m: 'Form mit Körperdrehungen und Schritten; Hand–Körper Verbindung.', z: 'Winkel, Distanz, Rotation.', p: 'Timing + Struktur über Drehung.' };
      }
      if (/Biu Tze/i.test(canon)) {
        return { ctx: 'Wing Chun', t: '„Stoßende Finger“', m: 'Form mit Notfall-/Rettungsbewegungen und kurzen Impulsen.', z: 'Anpassungsfähigkeit, kurze Power.', p: 'Direktheit, Struktur.' };
      }
      if (/\bSao\b/i.test(canon)) {
        return { ctx: 'Wing Chun', t: 'Handform/Technik („Sao“)', m: 'Führen/lenken/kontrollieren entlang der Mittellinie.', z: 'Kontrolle, Öffnungen schaffen.', p: 'Ellenbogen tief, kurze Wege.' };
      }
      if (/\bGerk\b/i.test(canon)) {
        return { ctx: 'Wing Chun', t: 'Beintechnik („Gerk“)', m: 'Kurze, stabile Beinaktion als Stopper/Abwehr.', z: 'Distanz halten, Timing stören.', p: 'Minimaler Weg, Stand.' };
      }
      if (/\bCuan\b/i.test(canon)) {
        return { ctx: 'Wing Chun', t: 'Fausttechnik („Cuan“) / Weapon-Drill', m: 'Geradlinige, strukturierte Ausführung.', z: 'Trefferbild, Linie kontrollieren.', p: 'Linie, Distanz, Timing.' };
      }
      if (/Kampfstellung/i.test(canon)) {
        return { ctx: 'Wing Chun', t: 'Kampfstellung', m: 'Stabiler Stand, Mittellinie geschützt, bereit für Vorwärtsdruck.', z: 'Stabilität + Reaktion.', p: 'Struktur, Balance.' };
      }
      if (/Richtungs-Wechsel/i.test(canon)) {
        return { ctx: 'Wing Chun', t: 'Richtungs-Wechsel', m: 'Winkelwechsel über Schritt/Drehung; Linie neu ausrichten.', z: 'Besserer Winkel, Distanz kontrollieren.', p: 'Timing, Ökonomie.' };
      }
    }

    // Weiteres defaults
    if (ctx === 'Weiteres') {
      if (/Liegestütz/i.test(canon)) return { ctx: 'Weiteres', t: 'Push-up', m: 'Körper gerade, kontrolliert absenken/hochdrücken.', z: 'Brust/Trizeps/Core stärken.', p: 'Rumpfspannung, saubere Linie.' };
      if (/Kniebeuge/i.test(canon)) return { ctx: 'Weiteres', t: 'Squat', m: 'Hüfte nach hinten/unten, Knie stabil, aufrichten.', z: 'Beinkraft, Hüftstabilität.', p: 'Saubere Achse, Kontrolle.' };
      if (/Plank/i.test(canon)) return { ctx: 'Weiteres', t: 'Unterarmstütz', m: 'Halten in gerader Linie, Bauch/Glute aktiv.', z: 'Core-Stabilität.', p: 'Spannung dosieren, ruhig atmen.' };
      if (/Crunches/i.test(canon)) return { ctx: 'Weiteres', t: 'Bauch-Crunch', m: 'Rumpf kurz anheben, kontrolliert absenken.', z: 'Bauchkraft + Kontrolle.', p: 'Keine Schwungbewegung.' };
      if (/Klimmzüge/i.test(canon)) return { ctx: 'Weiteres', t: 'Pull-up', m: 'Hängen → hochziehen, kontrolliert senken.', z: 'Rücken/Griffkraft.', p: 'Saubere Schulterposition.' };
      if (/Jab-Cross/i.test(canon)) return { ctx: 'Weiteres', t: 'Gerade-1-2', m: 'Jab → Cross mit Rotation.', z: 'Rhythmus, Distanzgefühl.', p: 'Rotation aus Hüfte/Stand.' };
      if (/Hook-Hook/i.test(canon)) return { ctx: 'Weiteres', t: 'Hakenkombination', m: 'Seitliche Schläge mit Rotation und stabilem Stand.', z: 'Power aus Rotation.', p: 'Stand, Hüfte, Deckung.' };
      if (/Slip-Roll/i.test(canon)) return { ctx: 'Weiteres', t: 'Ausweichen + Abrollen', m: 'Slip (seitlich) + Roll (unter) – kontrolliert.', z: 'Defensiv-Timing, Konterfenster.', p: 'Kleine Bewegung, Blick.' };
      if (/Shadowboxing/i.test(canon)) return { ctx: 'Weiteres', t: 'Schattenboxen', m: 'Freie Runden: Kombinationen + Footwork ohne Partner.', z: 'Flow, Technikpflege, Kondition.', p: 'Sauberkeit vor Tempo.' };
      if (/Pratzen/i.test(canon)) return { ctx: 'Weiteres', t: 'Padwork', m: 'Schläge/Kicks auf Pratzen mit Timing/Ansage.', z: 'Trefferbild, Reaktion.', p: 'Timing, Distanz.' };
      if (/Seilspringen/i.test(canon)) return { ctx: 'Weiteres', t: 'Rope skipping', m: 'Gleichmäßige Sprünge, Rhythmus halten.', z: 'Warm-up, Fußarbeit, Kondition.', p: 'Leicht, elastisch.' };
      if (/Dehnen/i.test(canon) || /Cooldown/i.test(canon)) return { ctx: 'Weiteres', t: 'Dehnen / Cooldown', m: 'Sanftes Dehnen, Range ohne Schmerz erweitern.', z: 'Regeneration, Beweglichkeit.', p: 'Ruhig atmen, nicht reißen.' };
      if (/Mobility/i.test(canon)) return { ctx: 'Weiteres', t: 'Mobilität', m: 'Kontrollierte Gelenkbewegungen für Hüfte/Schulter.', z: 'Bewegungsqualität, Range.', p: 'Kontrolle, langsam steigern.' };
      if (/Flow 1/i.test(canon)) return { ctx: 'Weiteres', t: 'Kickboxen Flow 1 – Front-Kick → High-Roundhouse', m: 'Auftakt mit Front-Kick (hinteres Bein), direkt High-Roundhouse mit demselben Bein nachziehen, dann Seitenwechsel (Standbein wechseln) und Repeat auf der anderen Seite.', z: 'Kombinationsfluss, Beinwechsel, Hüftrotation beim Roundhouse, Timing und Rhythmus.', p: 'Kammer vor jedem Kick · Hüfte voll durchdrehen beim Roundhouse · Seitenwechsel explosiv · Atmung nicht anhalten · Recoil nicht vergessen.' };
      if (/Flow 2/i.test(canon)) return { ctx: 'Weiteres', t: 'Kickboxen Flow 2 – Jab → Hook → Roundhouse', m: 'Jab mit der Führhand (links), Hook mit der Schlaghand (rechts), dann Roundhouse mit dem vorderen Bein (links) – Hüfte voll mitdrehen. Danach Seitenwechsel und Repeat.', z: 'Hand-Fuß-Kombinationen, Gewichtsverlagerung, Rotation aus Hüfte und Stand, fließende Übergänge.', p: 'Jab kurz und präzise · Hook aus der Hüfte drehen · Roundhouse mit Körperrotation · Seitenwechsel sauber · Deckung nie fallen lassen.' };
      if (/Flow 3/i.test(canon)) return { ctx: 'Weiteres', t: 'Kickboxen Flow 3 – Check → Low-Kicks → Jab-Cross-Jab', m: 'Schienbein-Check mit links gegen tiefen Angriff, Low-Kick mit links, Low-Kick mit rechts, dann Jab-Cross-Jab (rechts-links-rechts) als Handkombination zum Abschluss. Seitenwechsel, Repeat.', z: 'Defensive (Check) in Kombination, Bein- und Handtechniken verbinden, Seitenwechsel, Rhythmus und Druckaufbau.', p: 'Check kompakt und früh · Low-Kick mit Hüfteindrehung · Jab-Cross-Jab sauberer Rhythmus · Nach der Handkombi nicht zu lang absetzen · Stand stabil halten.' };
    }

    return { ctx: ctx, t: '—', m: 'Kurze Übungsbeschreibung.', z: 'Technik, Kontrolle und Wiederholungsqualität verbessern.', p: 'Saubere Struktur, Timing und dosierte Spannung.' };
  }

  function ensureGlossary(term, ctxHint) {
    let raw = normTermKey(term);
    if (!raw) return null;
    let canon = canonicalTerm(raw) || raw;

    if (!glossary[canon]) glossary[canon] = autoEntry(raw, ctxHint);
    let entry = glossary[canon];

    // Zusatzfelder anreichern
    if (typeof ENTRY_EXTRAS !== 'undefined') {
      const extra = ENTRY_EXTRAS[canon] || ENTRY_EXTRAS[raw];
      if (extra) {
        if (!entry.f) entry.f = extra.f;
        if (!entry.c) entry.c = extra.c;
      }
    }

    // Fallbacks (niemals leer lassen)
    if (!entry.f) entry.f = 'Zu viel Tempo vor Struktur; fehlender Reset/Zurückziehen; Atmung anhalten; Guard/Balance vernachlässigen.';
    if (!entry.c) entry.c = 'Starte langsam (sauber → schnell). Setze pro Runde einen Fokus (z.B. Stand/Hüfte/Timing) und wiederhole bewusst.';

    glossary[canon] = entry;
    return entry;
  }

  // ========= Eigeneinschätzung (Stufen 0–4) & GitHub-Sync =========
  const ASSESS_LEVELS = [
    { v: 0, short: 'Offen', title: 'Offen / Start', desc: 'Noch nicht geübt oder neu im Repertoire', label: 'Offen / Start', color: '#94a3b8' },
    { v: 1, short: 'Start', title: 'Kennengelernt', desc: 'Grober Ablauf bekannt, noch stockend', label: 'Kennengelernt (grober Ablauf)', color: '#ef4444' },
    { v: 2, short: 'Übung', title: 'In Übung', desc: 'Ablauf sitzt, Tempo & Struktur im Aufbau', label: 'In Übung (noch unsicher/langsam)', color: '#f59e0b' },
    { v: 3, short: 'Sicher', title: 'Sicher', desc: 'Saubere Technik, stabil & kontrolliert', label: 'Sicher (saubere Technik)', color: '#0284c7' },
    { v: 4, short: 'Meister', title: 'Gemeistert', desc: 'Präzise, flüssig & jederzeit abrufbar', label: 'Gemeistert (präzise & abrufbar)', color: '#10b981' }
  ];
  const ASSESS_MIGRATIONS = {
    'Klimmzüge (optional)': 'Klimmzüge',
    'Pistol Squat': 'Kniebeuge'
  };
  const GH_SYNC_DEFAULTS = {
    repo: 'branding93/workout',
    branch: 'main',
    path: 'data/assessments.json',
    token: ''
  };

  function assessLevelMeta(level) {
    let idx = clamp(Math.round(Number(level) || 0), 0, 4);
    return ASSESS_LEVELS[idx] || ASSESS_LEVELS[0];
  }

  function assessmentKeyFor(term) {
    let raw = normTermKey(term);
    if (!raw) return '';
    let canon = canonicalTerm(raw) || raw;
    return ASSESS_MIGRATIONS[canon] || canon;
  }

  function makeEmptyAssessmentStore() {
    return { version: 1, updatedAt: null, items: {} };
  }

  function normalizeAssessmentStore(rawObj) {
    let out = makeEmptyAssessmentStore();
    if (!rawObj || typeof rawObj !== 'object') return out;
    if (typeof rawObj.updatedAt === 'string' && rawObj.updatedAt) out.updatedAt = rawObj.updatedAt;
    let srcItems = (rawObj.items && typeof rawObj.items === 'object') ? rawObj.items : {};
    Object.keys(srcItems).forEach(function (k) {
      let key = assessmentKeyFor(k);
      if (!key) return;
      let val = srcItems[k];
      let lvl = 0;
      let ts = null;
      if (typeof val === 'number') {
        lvl = clamp(Math.round(val), 0, 4);
      } else if (val && typeof val === 'object') {
        lvl = clamp(Math.round(Number(val.level) || 0), 0, 4);
        if (typeof val.updatedAt === 'string' && val.updatedAt) ts = val.updatedAt;
      } else {
        return;
      }
      let prev = out.items[key];
      let prevMs = prev && prev.updatedAt ? (Date.parse(prev.updatedAt) || 0) : -1;
      let curMs = ts ? (Date.parse(ts) || 0) : 0;
      if (!prev || curMs >= prevMs) {
        out.items[key] = { level: lvl, updatedAt: ts };
      }
    });
    return out;
  }

  function loadAssessments() {
    try {
      let raw = localStorage.getItem(ASSESS_KEY);
      if (!raw) return makeEmptyAssessmentStore();
      return normalizeAssessmentStore(safeParseJSON(raw, null));
    } catch (e) {
      return makeEmptyAssessmentStore();
    }
  }

  function saveAssessments(store) {
    try {
      localStorage.setItem(ASSESS_KEY, JSON.stringify(store));
    } catch (e) { }
  }

  let assessmentStore = loadAssessments();

  function getAssessmentLevel(term) {
    let key = assessmentKeyFor(term);
    if (!key) return 0;
    let entry = assessmentStore.items[key];
    return entry ? clamp(Math.round(Number(entry.level) || 0), 0, 4) : 0;
  }

  function setAssessmentLevel(term, level) {
    let key = assessmentKeyFor(term);
    if (!key) return 0;
    let lvl = clamp(Math.round(Number(level) || 0), 0, 4);
    let now = new Date().toISOString();
    assessmentStore.items[key] = { level: lvl, updatedAt: now };
    assessmentStore.updatedAt = now;
    saveAssessments(assessmentStore);
    return lvl;
  }

  function buildAssessRingSVG(level) {
    let m = assessLevelMeta(level);
    let segs = '';
    for (let i = 0; i < 4; i++) {
      let filled = m.v > i;
      let stroke = filled ? m.color : (m.v === 0 ? '#cbd5e1' : '#e2e8f0');
      let width = filled ? '2.6' : (m.v === 0 ? '1.8' : '1.6');
      segs += '<circle cx="12" cy="12" r="10" fill="none" stroke="' + stroke + '" stroke-width="' + width + '" stroke-dasharray="12 51" stroke-linecap="round" transform="rotate(' + (i * 90) + ' 12 12)"></circle>';
    }
    return '<svg class="assessRingSvg" viewBox="0 0 24 24" aria-hidden="true">' + segs + '</svg>';
  }

  function makeAssessRingButton(term, ctxHint) {
    let key = assessmentKeyFor(term);
    let lvl = getAssessmentLevel(key);
    let m = assessLevelMeta(lvl);
    let aria = 'Erklärung & Eigeneinschätzung: Stufe ' + m.v + ' von 4';
    let tip = 'Eigeneinschätzung: Stufe ' + m.v + '/4 (' + m.label + ') – klicken zum Anpassen';
    return (
      '<button class="infoBtn assessRingBtn lvl-' + m.v + ' js-term" type="button"' +
      ' aria-label="' + escapeAttr(aria) + '"' +
      ' title="' + escapeAttr(tip) + '"' +
      ' data-term="' + escapeAttr(term) + '"' +
      ' data-ctx="' + escapeAttr(ctxHint || '') + '"' +
      ' data-assess-key="' + escapeAttr(key) + '">' +
      buildAssessRingSVG(m.v) +
      '<span class="assessRingGlyph" aria-hidden="true">i</span>' +
      '</button>'
    );
  }

  function updateAssessRingButtonEl(btn, level) {
    if (!btn) return;
    let m = assessLevelMeta(level);
    btn.classList.remove('lvl-0', 'lvl-1', 'lvl-2', 'lvl-3', 'lvl-4');
    btn.classList.add('lvl-' + m.v);
    btn.setAttribute('aria-label', 'Erklärung & Eigeneinschätzung: Stufe ' + m.v + ' von 4');
    btn.setAttribute('title', 'Eigeneinschätzung: Stufe ' + m.v + '/4 (' + m.label + ') – klicken zum Anpassen');
    btn.innerHTML = buildAssessRingSVG(m.v) + '<span class="assessRingGlyph" aria-hidden="true">i</span>';
  }

  function refreshAssessmentRings(onlyCanonKey) {
    let nodes = document.querySelectorAll('.assessRingBtn[data-assess-key]');
    Array.prototype.slice.call(nodes).forEach(function (btn) {
      let k = btn.getAttribute('data-assess-key') || '';
      if (onlyCanonKey && k !== onlyCanonKey) return;
      updateAssessRingButtonEl(btn, getAssessmentLevel(k));
    });
  }

  // ---- GitHub Sync Config & Contents API ----
  function loadGhSyncConfig() {
    try {
      let raw = localStorage.getItem(GHSYNC_KEY);
      let parsed = raw ? safeParseJSON(raw, null) : null;
      return {
        repo: (parsed && typeof parsed.repo === 'string' && parsed.repo.trim()) ? parsed.repo.trim() : GH_SYNC_DEFAULTS.repo,
        branch: (parsed && typeof parsed.branch === 'string' && parsed.branch.trim()) ? parsed.branch.trim() : GH_SYNC_DEFAULTS.branch,
        path: (parsed && typeof parsed.path === 'string' && parsed.path.trim()) ? parsed.path.trim().replace(/^\/+/, '') : GH_SYNC_DEFAULTS.path,
        token: (parsed && typeof parsed.token === 'string') ? parsed.token.trim() : ''
      };
    } catch (e) {
      return Object.assign({}, GH_SYNC_DEFAULTS);
    }
  }

  function saveGhSyncConfig(cfg) {
    try {
      localStorage.setItem(GHSYNC_KEY, JSON.stringify({
        repo: (cfg.repo || GH_SYNC_DEFAULTS.repo).trim(),
        branch: (cfg.branch || GH_SYNC_DEFAULTS.branch).trim(),
        path: (cfg.path || GH_SYNC_DEFAULTS.path).trim().replace(/^\/+/, ''),
        token: (cfg.token || '').trim()
      }));
    } catch (e) { }
  }

  let ghSyncConfig = loadGhSyncConfig();
  let ghSyncState = {
    mode: ghSyncConfig.token ? 'ok' : 'local', // 'local' | 'ok' | 'busy' | 'err'
    message: ghSyncConfig.token
      ? ('GitHub Sync bereit (' + ghSyncConfig.repo + '@' + ghSyncConfig.branch + ').')
      : 'Nur lokal aktiv (noch kein GitHub-Token hinterlegt).',
    lastSyncAt: null
  };
  let _ghSyncChain = Promise.resolve();

  function utf8ToBase64(str) {
    let bytes = new TextEncoder().encode(String(str));
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    let clean = String(b64 || '').replace(/\s+/g, '');
    let bin = atob(clean);
    let bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function parseRepoSlug(repoStr) {
    let parts = String(repoStr || '').trim().split('/').filter(Boolean);
    if (parts.length !== 2) return null;
    return { owner: parts[0], repo: parts[1] };
  }

  function encodeRepoPath(p) {
    return String(p || '').replace(/^\/+/, '').split('/').filter(Boolean).map(encodeURIComponent).join('/');
  }

  function mergeAssessmentStores(localStore, remoteStore) {
    let merged = makeEmptyAssessmentStore();
    let localItems = (localStore && localStore.items) || {};
    let remoteItems = (remoteStore && remoteStore.items) || {};
    let keys = {};
    Object.keys(localItems).forEach(function (k) { keys[k] = true; });
    Object.keys(remoteItems).forEach(function (k) { keys[k] = true; });

    let localHasNewer = false;
    let remoteHasNewer = false;
    let latestMs = 0;

    Object.keys(keys).sort().forEach(function (k) {
      let l = localItems[k];
      let r = remoteItems[k];
      if (l && !r) {
        merged.items[k] = { level: clamp(Math.round(Number(l.level) || 0), 0, 4), updatedAt: l.updatedAt || null };
        localHasNewer = true;
      } else if (!l && r) {
        merged.items[k] = { level: clamp(Math.round(Number(r.level) || 0), 0, 4), updatedAt: r.updatedAt || null };
        remoteHasNewer = true;
      } else {
        let lMs = l.updatedAt ? (Date.parse(l.updatedAt) || 0) : 0;
        let rMs = r.updatedAt ? (Date.parse(r.updatedAt) || 0) : 0;
        if (rMs > lMs) {
          merged.items[k] = { level: clamp(Math.round(Number(r.level) || 0), 0, 4), updatedAt: r.updatedAt || null };
          if (r.level !== l.level || r.updatedAt !== l.updatedAt) remoteHasNewer = true;
        } else {
          merged.items[k] = { level: clamp(Math.round(Number(l.level) || 0), 0, 4), updatedAt: l.updatedAt || null };
          if (lMs > rMs || l.level !== r.level) localHasNewer = true;
        }
      }
      let curMs = merged.items[k].updatedAt ? (Date.parse(merged.items[k].updatedAt) || 0) : 0;
      if (curMs > latestMs) latestMs = curMs;
    });

    merged.updatedAt = latestMs ? new Date(latestMs).toISOString() : (localStore.updatedAt || remoteStore.updatedAt || null);
    return { store: merged, localHasNewer: localHasNewer, remoteHasNewer: remoteHasNewer };
  }

  function updateGhSyncUI() {
    let dot = document.getElementById('ghSyncDot');
    let btn = document.getElementById('ghSyncBtn');
    let statusEl = document.getElementById('ghSyncStatus');
    let heroBadge = document.getElementById('ghSyncHeroBadge');
    let heroDot = document.getElementById('ghSyncHeroDot');
    let heroBadgeText = document.getElementById('ghSyncHeroBadgeText');
    let popupHint = document.getElementById('glossAssessSyncHint');
    let popupDot = document.getElementById('glossAssessStatusDot');
    let mode = ghSyncState.mode || 'local';
    let modeLabel = (mode === 'ok') ? 'Synchronisiert'
      : (mode === 'busy') ? 'Sync läuft…'
        : (mode === 'err') ? 'Sync-Fehler'
          : 'Nur lokal';

    if (dot) {
      dot.classList.remove('is-local', 'is-ok', 'is-busy', 'is-err');
      dot.classList.add('is-' + mode);
    }
    if (heroDot) {
      heroDot.classList.remove('is-local', 'is-ok', 'is-busy', 'is-err');
      heroDot.classList.add('is-' + mode);
    }
    if (heroBadge) {
      heroBadge.classList.remove('is-local', 'is-ok', 'is-busy', 'is-err');
      heroBadge.classList.add('is-' + mode);
    }
    if (heroBadgeText) {
      heroBadgeText.textContent = modeLabel;
    }
    if (btn) {
      btn.title = 'GitHub Sync: ' + ghSyncState.message;
    }
    if (statusEl) {
      statusEl.textContent = 'Status: ' + ghSyncState.message;
      statusEl.classList.remove('is-local', 'is-ok', 'is-busy', 'is-err');
      statusEl.classList.add('is-' + mode);
    }
    let savedLvl = _glossAssessCanon ? getAssessmentLevel(_glossAssessCanon) : _glossAssessDraft;
    let isDirty = !!_glossAssessCanon && (_glossAssessDraft !== savedLvl);
    if (popupDot) {
      popupDot.classList.remove('is-dirty', 'is-err', 'is-local');
      if (isDirty) popupDot.classList.add('is-dirty');
      else if (ghSyncState.mode === 'err') popupDot.classList.add('is-err');
      else if (!ghSyncConfig.token) popupDot.classList.add('is-local');
    }
    if (popupHint) {
      popupHint.classList.toggle('is-dirty', isDirty);
      if (isDirty) {
        popupHint.textContent = 'Änderung noch nicht gespeichert';
      } else if (!ghSyncConfig.token) {
        popupHint.textContent = 'Gespeichert · Nur lokal';
      } else if (ghSyncState.mode === 'busy') {
        popupHint.textContent = 'Synchronisiere mit GitHub …';
      } else if (ghSyncState.mode === 'err') {
        popupHint.textContent = 'Lokal gespeichert (GitHub-Sync fehlgeschlagen)';
      } else {
        popupHint.textContent = 'Gespeichert · GitHub Sync aktiv';
      }
    }
  }

  function setGhSyncStatus(mode, message) {
    ghSyncState.mode = mode;
    ghSyncState.message = message;
    if (mode === 'ok') ghSyncState.lastSyncAt = new Date().toISOString();
    updateGhSyncUI();
  }

  function ghErrorText(status) {
    if (status === 401) return 'Token ungültig (401)';
    if (status === 403) return 'Keine Berechtigung – Contents: Read & Write prüfen (403)';
    if (status === 404) return 'Repository oder Branch nicht gefunden (404)';
    if (status === 409) return 'Konflikt bei gleichzeitigem Update (409)';
    return 'GitHub API Fehler (' + status + ')';
  }

  function ghFetchRemote(cfg) {
    let slug = parseRepoSlug(cfg.repo);
    if (!slug) return Promise.reject(new Error('Ungültiges Repository-Format (erwartet: owner/repo)'));
    let encPath = encodeRepoPath(cfg.path);
    if (!encPath) return Promise.reject(new Error('Dateipfad darf nicht leer sein'));
    let url = 'https://api.github.com/repos/' + encodeURIComponent(slug.owner) + '/' + encodeURIComponent(slug.repo) +
      '/contents/' + encPath + '?ref=' + encodeURIComponent(cfg.branch);

    return fetch(url, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer ' + cfg.token,
        'X-GitHub-Api-Version': '2022-11-28'
      }
    }).then(function (res) {
      if (res.status === 404) {
        return { exists: false, sha: null, store: makeEmptyAssessmentStore() };
      }
      if (!res.ok) {
        let err = new Error(ghErrorText(res.status));
        err.status = res.status;
        throw err;
      }
      return res.json().then(function (data) {
        let text = data && data.content ? base64ToUtf8(data.content) : '';
        let parsed = text ? safeParseJSON(text, null) : null;
        return {
          exists: true,
          sha: data && data.sha ? data.sha : null,
          store: normalizeAssessmentStore(parsed)
        };
      });
    });
  }

  function ghPutRemote(cfg, store, sha, commitMsg) {
    let slug = parseRepoSlug(cfg.repo);
    if (!slug) return Promise.reject(new Error('Ungültiges Repository-Format (erwartet: owner/repo)'));
    let encPath = encodeRepoPath(cfg.path);
    let url = 'https://api.github.com/repos/' + encodeURIComponent(slug.owner) + '/' + encodeURIComponent(slug.repo) +
      '/contents/' + encPath;

    let body = {
      message: commitMsg || 'Update exercise self-assessments',
      content: utf8ToBase64(JSON.stringify(store, null, 2) + '\n'),
      branch: cfg.branch
    };
    if (sha) body.sha = sha;

    return fetch(url, {
      method: 'PUT',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer ' + cfg.token,
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28'
      },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) {
        let err = new Error(ghErrorText(res.status));
        err.status = res.status;
        throw err;
      }
      return res.json();
    });
  }

  function enqueueGhSync(taskFn) {
    let run = _ghSyncChain.then(taskFn, taskFn);
    _ghSyncChain = run['catch'](function () { });
    return run;
  }

  function ghSyncPull(opts) {
    opts = opts || {};
    if (!ghSyncConfig.token) {
      setGhSyncStatus('local', 'Nur lokal aktiv (noch kein GitHub-Token hinterlegt).');
      return Promise.resolve({ skipped: true });
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setGhSyncStatus('err', 'Offline – lokaler Stand bleibt aktiv.');
      if (!opts.silent) toast('⚠️ Offline – GitHub-Sync nicht möglich');
      return Promise.resolve({ offline: true });
    }

    return enqueueGhSync(function () {
      let cfg = Object.assign({}, ghSyncConfig);
      setGhSyncStatus('busy', 'Lade Stand von GitHub …');
      return ghFetchRemote(cfg).then(function (remote) {
        let mergedRes = mergeAssessmentStores(assessmentStore, remote.store);
        assessmentStore = mergedRes.store;
        saveAssessments(assessmentStore);
        refreshAssessmentRings();
        if (_glossAssessCanon) renderPopupAssessment();

        let hasLocalItems = Object.keys(assessmentStore.items).length > 0;
        if (opts.pushIfLocalNewer && (mergedRes.localHasNewer || (!remote.exists && hasLocalItems))) {
          setGhSyncStatus('busy', 'Übertrage lokale Änderungen an GitHub …');
          return ghPutRemote(cfg, assessmentStore, remote.sha, 'Sync exercise self-assessments').then(function () {
            let count = Object.keys(assessmentStore.items).length;
            setGhSyncStatus('ok', 'Synchronisiert (' + count + ' Übungen) um ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '.');
            if (!opts.silent) toast('☁️ Mit GitHub synchronisiert (' + count + ' Einträge)');
            return { ok: true, count: count };
          });
        }

        let count = Object.keys(assessmentStore.items).length;
        setGhSyncStatus('ok', 'Geladen (' + count + ' Übungen) um ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '.');
        if (!opts.silent) toast('☁️ Stand von GitHub geladen (' + count + ' Einträge)');
        return { ok: true, count: count };
      })['catch'](function (err) {
        let msg = (err && err.message) ? err.message : 'Netzwerkfehler';
        setGhSyncStatus('err', 'Fehler: ' + msg);
        if (!opts.silent) toast('⚠️ GitHub-Sync fehlgeschlagen: ' + msg);
        return { ok: false, error: msg };
      });
    });
  }

  function ghPushAssessments(changedLabel) {
    if (!ghSyncConfig.token) return Promise.resolve({ skipped: true });
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setGhSyncStatus('err', 'Offline – lokal gespeichert, Push ausstehend.');
      return Promise.resolve({ ok: false, error: 'Offline' });
    }

    return enqueueGhSync(function () {
      let cfg = Object.assign({}, ghSyncConfig);
      let msg = changedLabel ? ('Update self-assessment: ' + changedLabel) : 'Update exercise self-assessments';

      function attempt(retryLeft) {
        setGhSyncStatus('busy', 'Übertrage an GitHub …');
        return ghFetchRemote(cfg).then(function (remote) {
          let mergedRes = mergeAssessmentStores(assessmentStore, remote.store);
          assessmentStore = mergedRes.store;
          saveAssessments(assessmentStore);
          refreshAssessmentRings();
          return ghPutRemote(cfg, assessmentStore, remote.sha, msg);
        })['catch'](function (err) {
          if (err && err.status === 409 && retryLeft > 0) {
            return attempt(retryLeft - 1);
          }
          throw err;
        });
      }

      return attempt(1).then(function () {
        let count = Object.keys(assessmentStore.items).length;
        setGhSyncStatus('ok', 'Synchronisiert (' + count + ' Übungen) um ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '.');
        return { ok: true };
      })['catch'](function (err) {
        let emsg = (err && err.message) ? err.message : 'Netzwerkfehler';
        setGhSyncStatus('err', 'Fehler: ' + emsg);
        return { ok: false, error: emsg };
      });
    });
  }

  // ---- GitHub Sync Modal Bindings ----
  function setGhTokenVisible(visible) {
    let tok = document.getElementById('ghTokenInput');
    let toggle = document.getElementById('ghTokenToggle');
    let show = !!visible;
    if (tok) tok.type = show ? 'text' : 'password';
    if (toggle) {
      toggle.textContent = show ? 'Verbergen' : 'Zeigen';
      toggle.setAttribute('aria-pressed', show ? 'true' : 'false');
      toggle.setAttribute('aria-label', show ? 'Token verbergen' : 'Token anzeigen');
    }
  }

  function openGhSyncModal() {
    let back = document.getElementById('ghSyncBack');
    if (!back) return;
    let tok = document.getElementById('ghTokenInput');
    let repo = document.getElementById('ghRepoInput');
    let br = document.getElementById('ghBranchInput');
    let path = document.getElementById('ghPathInput');
    if (tok) tok.value = ghSyncConfig.token || '';
    if (repo) repo.value = ghSyncConfig.repo || GH_SYNC_DEFAULTS.repo;
    if (br) br.value = ghSyncConfig.branch || GH_SYNC_DEFAULTS.branch;
    if (path) path.value = ghSyncConfig.path || GH_SYNC_DEFAULTS.path;
    setGhTokenVisible(false);
    updateGhSyncUI();
    back.classList.add('show');
    back.setAttribute('aria-hidden', 'false');
  }

  function closeGhSyncModal() {
    let back = document.getElementById('ghSyncBack');
    if (!back) return;
    setGhTokenVisible(false);
    back.classList.remove('show');
    back.setAttribute('aria-hidden', 'true');
  }

  function readGhSyncFormIntoConfig() {
    let tok = document.getElementById('ghTokenInput');
    let repo = document.getElementById('ghRepoInput');
    let br = document.getElementById('ghBranchInput');
    let path = document.getElementById('ghPathInput');
    ghSyncConfig = {
      token: tok ? tok.value.trim() : '',
      repo: (repo && repo.value.trim()) ? repo.value.trim() : GH_SYNC_DEFAULTS.repo,
      branch: (br && br.value.trim()) ? br.value.trim() : GH_SYNC_DEFAULTS.branch,
      path: (path && path.value.trim()) ? path.value.trim().replace(/^\/+/, '') : GH_SYNC_DEFAULTS.path
    };
    saveGhSyncConfig(ghSyncConfig);
  }

  (function bindGhSyncModal() {
    let openBtn = document.getElementById('ghSyncBtn');
    let closeBtn = document.getElementById('ghSyncClose');
    let back = document.getElementById('ghSyncBack');
    let saveBtn = document.getElementById('ghSyncSaveBtn');
    let nowBtn = document.getElementById('ghSyncNowBtn');
    let clearBtn = document.getElementById('ghSyncClearBtn');
    let tokToggle = document.getElementById('ghTokenToggle');

    if (openBtn) openBtn.addEventListener('click', openGhSyncModal);
    if (closeBtn) closeBtn.addEventListener('click', closeGhSyncModal);
    if (back) back.addEventListener('click', function (e) { if (e.target === back) closeGhSyncModal(); });
    if (tokToggle) {
      tokToggle.addEventListener('click', function () {
        let tok = document.getElementById('ghTokenInput');
        let isHidden = !tok || tok.type === 'password';
        setGhTokenVisible(isHidden);
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        readGhSyncFormIntoConfig();
        if (!ghSyncConfig.token) {
          setGhSyncStatus('local', 'Konfiguration ohne Token gespeichert (nur lokal).');
          toast('💾 Sync-Einstellungen lokal gespeichert');
          return;
        }
        if (!parseRepoSlug(ghSyncConfig.repo)) {
          setGhSyncStatus('err', 'Bitte Repository als owner/repo angeben.');
          toast('⚠️ Ungültiges Repository-Format');
          return;
        }
        saveBtn.disabled = true;
        ghSyncPull({ silent: false, pushIfLocalNewer: true }).then(function () {
          saveBtn.disabled = false;
        });
      });
    }

    if (nowBtn) {
      nowBtn.addEventListener('click', function () {
        readGhSyncFormIntoConfig();
        if (!ghSyncConfig.token) {
          toast('⚠️ Bitte zuerst einen GitHub-Token eingeben');
          return;
        }
        nowBtn.disabled = true;
        ghSyncPull({ silent: false, pushIfLocalNewer: true }).then(function () {
          nowBtn.disabled = false;
        });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        ghSyncConfig.token = '';
        saveGhSyncConfig(ghSyncConfig);
        let tok = document.getElementById('ghTokenInput');
        if (tok) tok.value = '';
        setGhSyncStatus('local', 'Token entfernt – Eigeneinschätzungen bleiben lokal erhalten.');
        toast('🔒 GitHub-Token entfernt');
      });
    }
  })();

  // ---- Popup-Eigeneinschätzung (#glossAssessDetails) ----
  let _glossAssessCanon = null;
  let _glossAssessRaw = '';
  let _glossAssessDraft = 0;

  function renderPopupAssessment() {
    let headRing = document.getElementById('glossAssessHeadRing');
    let badge = document.getElementById('glossAssessBadge');
    let dirtyDot = document.getElementById('glossAssessDirtyDot');
    let liveRing = document.getElementById('glossAssessLiveRing');
    let titleEl = document.getElementById('glossAssessTitle');
    let desc = document.getElementById('glossAssessDesc');
    let picker = document.getElementById('glossAssessPicker');
    let saveBtn = document.getElementById('glossAssessSave');

    let m = assessLevelMeta(_glossAssessDraft);
    let savedLvl = _glossAssessCanon ? getAssessmentLevel(_glossAssessCanon) : _glossAssessDraft;
    let isDirty = !!_glossAssessCanon && (_glossAssessDraft !== savedLvl);

    function setLvlClass(el, v) {
      if (!el) return;
      el.classList.remove('lvl-0', 'lvl-1', 'lvl-2', 'lvl-3', 'lvl-4');
      el.classList.add('lvl-' + v);
    }

    if (headRing) {
      setLvlClass(headRing, m.v);
      headRing.innerHTML = buildAssessRingSVG(m.v) + '<span class="glossAssessMiniNum">' + m.v + '</span>';
    }
    if (badge) {
      badge.textContent = m.short + ' · ' + m.v + '/4';
      setLvlClass(badge, m.v);
    }
    if (dirtyDot) {
      dirtyDot.classList.toggle('hidden', !isDirty);
    }
    if (liveRing) {
      setLvlClass(liveRing, m.v);
      liveRing.innerHTML = buildAssessRingSVG(m.v) +
        '<span class="glossAssessLiveCenter">' +
        '<span class="glossAssessLiveNum">' + m.v + '</span>' +
        '<span class="glossAssessLiveOf">von 4</span>' +
        '</span>';
    }
    if (titleEl) {
      titleEl.textContent = m.title;
      setLvlClass(titleEl, m.v);
    }
    if (desc) {
      desc.textContent = m.desc;
    }
    if (saveBtn) {
      saveBtn.textContent = isDirty ? '💾 Speichern' : '✓ Gespeichert';
    }
    if (picker) {
      picker.innerHTML = '';
      ASSESS_LEVELS.forEach(function (lvl) {
        let b = document.createElement('button');
        b.type = 'button';
        b.className = 'assessOpt lvl-' + lvl.v + (lvl.v === _glossAssessDraft ? ' active' : '');
        b.textContent = String(lvl.v);
        b.setAttribute('aria-pressed', lvl.v === _glossAssessDraft ? 'true' : 'false');
        b.setAttribute('title', 'Stufe ' + lvl.v + ': ' + lvl.title);
        b.addEventListener('click', function () {
          _glossAssessDraft = lvl.v;
          renderPopupAssessment();
        });
        picker.appendChild(b);
      });
    }
    updateGhSyncUI();
  }

  (function bindPopupAssessmentSave() {
    let saveBtn = document.getElementById('glossAssessSave');
    if (!saveBtn) return;
    saveBtn.addEventListener('click', function () {
      if (!_glossAssessCanon) return;
      let savedLvl = setAssessmentLevel(_glossAssessCanon, _glossAssessDraft);
      refreshAssessmentRings(_glossAssessCanon);
      renderPopupAssessment();

      if (!ghSyncConfig.token) {
        toast('💾 Stufe ' + savedLvl + '/4 lokal gespeichert');
        return;
      }

      saveBtn.disabled = true;
      toast('💾 Stufe ' + savedLvl + '/4 lokal gespeichert – synchronisiere …');
      ghPushAssessments(_glossAssessCanon).then(function (res) {
        saveBtn.disabled = false;
        if (res && res.ok) {
          toast('☁️ Stufe ' + savedLvl + '/4 auf GitHub gespeichert');
        } else if (res && res.error) {
          toast('⚠️ Lokal gespeichert – GitHub-Sync fehlgeschlagen (' + res.error + ')');
        }
      });
    });
  })();

  // ---- Glossar-Popup: Tabs, Disziplin-Theme & Hero-Audio ----
  const GLOSS_TAB_ORDER = ['overview', 'tech', 'coach'];

  function glossThemeForCtx(ctxLabel) {
    let s = String(ctxLabel || '').toLowerCase();
    if (s.indexOf('wing chun') !== -1 || s === 'wc') return 'wc';
    if (s.indexOf('kraft') !== -1 || s.indexOf('weiteres') !== -1 || s.indexOf('boxen') !== -1 ||
        s.indexOf('kickbox') !== -1 || s.indexOf('animal') !== -1 || s.indexOf('sonstig') !== -1) {
      return 'kraft';
    }
    return 'tkd';
  }

  function setGlossaryTab(tabId) {
    let target = (GLOSS_TAB_ORDER.indexOf(tabId) !== -1) ? tabId : 'overview';
    let tabs = document.querySelectorAll('#glossTabs .glossTab');
    tabs.forEach(function (btn) {
      let active = btn.getAttribute('data-gloss-tab') === target;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
    let panels = document.querySelectorAll('#glossaryBack .glossTabPanel');
    panels.forEach(function (panel) {
      let active = panel.getAttribute('data-gloss-panel') === target;
      panel.classList.toggle('hidden', !active);
    });
  }

  function formatGlossAudioTime(sec) {
    let s = (typeof sec === 'number' && isFinite(sec) && sec > 0) ? Math.floor(sec) : 0;
    let m = Math.floor(s / 60);
    let r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : String(r));
  }

  function updateGlossAudioUI() {
    let audioEl = document.getElementById('glossAudio');
    let iconEl = document.getElementById('glossAudioIcon');
    let timeEl = document.getElementById('glossAudioTime');
    let toggleEl = document.getElementById('glossAudioToggle');
    let progEl = document.getElementById('glossAudioProgress');
    if (!audioEl) return;
    let dur = (isFinite(audioEl.duration) && audioEl.duration > 0) ? audioEl.duration : 0;
    let cur = (isFinite(audioEl.currentTime) && audioEl.currentTime > 0) ? audioEl.currentTime : 0;
    let playing = !audioEl.paused && !audioEl.ended;
    if (iconEl) iconEl.textContent = playing ? '⏸' : '▶';
    if (toggleEl) toggleEl.setAttribute('aria-label', playing ? 'Audio pausieren' : 'Audio abspielen');
    if (timeEl) timeEl.textContent = formatGlossAudioTime(cur) + ' / ' + formatGlossAudioTime(dur);
    if (progEl) progEl.style.width = (dur > 0 ? Math.min(100, (cur / dur) * 100) : 0).toFixed(1) + '%';
  }

  function resetGlossAudio() {
    try {
      let aw = document.getElementById('glossAudioWrap');
      let at = document.getElementById('glossAudioTrack');
      let ae = document.getElementById('glossAudio');
      let progEl = document.getElementById('glossAudioProgress');
      if (ae) {
        try { ae.onloadedmetadata = null; ae.onerror = null; } catch (e) {}
        try { ae.pause(); } catch (e) {}
        try { ae.currentTime = 0; } catch (e) {}
        try { ae.removeAttribute('src'); if (ae.load) ae.load(); } catch (e) {}
      }
      if (aw) aw.style.display = 'none';
      if (at) at.style.display = 'none';
      if (progEl) progEl.style.width = '0%';
      updateGlossAudioUI();
    } catch (e) {}
  }

  (function bindGlossaryControls() {
    let tabList = document.getElementById('glossTabs');
    if (tabList) {
      let tabs = Array.prototype.slice.call(tabList.querySelectorAll('.glossTab'));
      tabs.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          setGlossaryTab(btn.getAttribute('data-gloss-tab'));
        });
        btn.addEventListener('keydown', function (e) {
          let nextIdx = null;
          if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = tabs.length - 1;
          if (nextIdx !== null) {
            e.preventDefault();
            let targetBtn = tabs[nextIdx];
            setGlossaryTab(targetBtn.getAttribute('data-gloss-tab'));
            targetBtn.focus();
          }
        });
      });
    }

    let audioEl = document.getElementById('glossAudio');
    let toggleEl = document.getElementById('glossAudioToggle');
    if (toggleEl && audioEl) {
      toggleEl.addEventListener('click', function () {
        if (!audioEl.getAttribute('src')) return;
        if (audioEl.paused || audioEl.ended) {
          if (audioEl.ended) {
            try { audioEl.currentTime = 0; } catch (e) {}
          }
          let p = audioEl.play();
          if (p && typeof p['catch'] === 'function') p['catch'](function () {});
        } else {
          audioEl.pause();
        }
      });
    }
    if (audioEl) {
      audioEl.addEventListener('play', updateGlossAudioUI);
      audioEl.addEventListener('pause', updateGlossAudioUI);
      audioEl.addEventListener('timeupdate', updateGlossAudioUI);
      audioEl.addEventListener('ended', function () {
        try { audioEl.currentTime = 0; } catch (e) {}
        updateGlossAudioUI();
      });
    }
  })();

  function openGlossary(term, ctxHint) {
    let raw = normTermKey(term);
    if (!raw) return;
    let canon = canonicalTerm(raw) || raw;
    let entry = ensureGlossary(raw, ctxHint);

    // Eigeneinschätzung im Popup vorbereiten (initial zugeklappt)
    _glossAssessCanon = assessmentKeyFor(raw) || canon;
    _glossAssessRaw = raw;
    _glossAssessDraft = getAssessmentLevel(_glossAssessCanon);
    const assessDet = document.getElementById('glossAssessDetails');
    if (assessDet) {
      assessDet.open = false;
      assessDet.removeAttribute('open');
    }
    renderPopupAssessment();

    let back = document.getElementById('glossaryBack');
    let modalEl = back ? back.querySelector('.modal') : null;
    let bodyEl = back ? back.querySelector('.modalBody') : null;
    document.getElementById('glossTitle').textContent = raw;
    const _ctxLabel = entry.ctx || ctxHint || '—';
    const _ctxDisplay = (_ctxLabel === 'Weiteres' ? 'Kraft' : _ctxLabel);
    document.getElementById('glossSub').textContent = 'Kontext: ' + _ctxDisplay;
    if (modalEl) {
      modalEl.setAttribute('data-ctx-theme', glossThemeForCtx(_ctxDisplay));
    }
    setGlossaryTab('overview');
    if (bodyEl) bodyEl.scrollTop = 0;

    document.getElementById('glossT').textContent = entry.t || '—';
    const _mEl = document.getElementById('glossM');
    if (_mEl) {
      _mEl.textContent = '';
      if (Array.isArray(entry.variants) && entry.variants.length) {
        if (entry.m) {
          const intro = document.createElement('div');
          intro.className = 'glossMoveIntro';
          intro.textContent = entry.m;
          _mEl.appendChild(intro);
        }
        const head = document.createElement('div');
        head.className = 'glossVariantsHead';
        head.textContent = entry.variantsTitle || 'Varianten';
        _mEl.appendChild(head);

        const ul = document.createElement('ul');
        ul.className = 'glossVariantList';
        entry.variants.forEach(function (v) {
          const li = document.createElement('li');
          const strong = document.createElement('strong');
          strong.textContent = (v.name || '') + ': ';
          li.appendChild(strong);
          li.appendChild(document.createTextNode(v.desc || ''));
          ul.appendChild(li);
        });
        _mEl.appendChild(ul);
      } else {
        _mEl.textContent = entry.m || '—';
      }
    }
    document.getElementById('glossZ').textContent = entry.z || '—';
    document.getElementById('glossP').textContent = entry.p || '—';

    // Zusätzliche Felder: Häufige Fehler & Coach Hinweise
    const _fEl = document.getElementById('glossF');
    if (_fEl) _fEl.textContent = entry.f || '—';
    const _cEl = document.getElementById('glossC');
    if (_cEl) _cEl.textContent = entry.c || '—';

    // Erklärungsbild: Default oder pro Begriff überschreibbar
    const imgEl = document.getElementById('glossImg');
    if (imgEl) {
      const src = (entry && entry.img) ? entry.img : termImageUrl(raw);
      // Fallback, falls Bilddatei nicht existiert
      imgEl.onerror = function () { this.onerror = null; this.src = DEFAULT_INFO_IMAGE; };
      imgEl.src = src;
      imgEl.alt = 'Erklärungsbild: ' + raw;
    }

    // Audio (optional): wenn ./audio/<slug>.mp3 existiert, im Hero-Header anzeigen
    resetGlossAudio();
    const audioWrap = document.getElementById('glossAudioWrap');
    const audioTrack = document.getElementById('glossAudioTrack');
    const audioEl = document.getElementById('glossAudio');
    if (audioWrap && audioEl) {
      const aSrc = termAudioUrl(raw);
      if (aSrc) {
        audioEl.onloadedmetadata = function () {
          try { audioWrap.style.display = ''; } catch (e) {}
          try { if (audioTrack) audioTrack.style.display = ''; } catch (e) {}
          updateGlossAudioUI();
        };
        audioEl.onerror = function () {
          resetGlossAudio();
        };
        try { audioEl.src = aSrc; if (audioEl.load) audioEl.load(); } catch (e) {}
      }
    }

    back.classList.add('show');
    back.setAttribute('aria-hidden', 'false');
    glossary[canon] = entry;
  }
  function openGlossLightbox() {
    let lb = document.getElementById('glossLightboxBack');
    let lbImg = document.getElementById('glossLightboxImg');
    let lbTitle = document.getElementById('glossLightboxTitle');
    let srcImg = document.getElementById('glossImg');
    let titleEl = document.getElementById('glossTitle');
    if (!lb || !lbImg || !srcImg) return;
    let src = srcImg.currentSrc || srcImg.getAttribute('src') || DEFAULT_INFO_IMAGE;
    let title = (titleEl && titleEl.textContent) ? titleEl.textContent : 'Erklärungsbild';
    lbImg.onerror = function () { this.onerror = null; this.src = DEFAULT_INFO_IMAGE; };
    lbImg.src = src;
    lbImg.alt = 'Vergrößertes Erklärungsbild: ' + title;
    if (lbTitle) lbTitle.textContent = title;
    lb.classList.add('show');
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeGlossLightbox() {
    let lb = document.getElementById('glossLightboxBack');
    if (!lb) return;
    lb.classList.remove('show');
    lb.setAttribute('aria-hidden', 'true');
  }
  function closeGlossary() {
    closeGlossLightbox();
    resetGlossAudio();
    _glossAssessCanon = null;
    let back = document.getElementById('glossaryBack');
    back.classList.remove('show');
    back.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('glossClose').addEventListener('click', closeGlossary);
  document.getElementById('glossOk').addEventListener('click', closeGlossary);
  document.getElementById('glossaryBack').addEventListener('click', function (e) { if (e.target === this) closeGlossary(); });
  (function bindGlossLightbox() {
    let zoomBtn = document.getElementById('glossImgZoomBtn');
    let lb = document.getElementById('glossLightboxBack');
    let lbClose = document.getElementById('glossLightboxClose');
    let lbImg = document.getElementById('glossLightboxImg');
    if (zoomBtn) zoomBtn.addEventListener('click', openGlossLightbox);
    if (lbClose) lbClose.addEventListener('click', closeGlossLightbox);
    if (lbImg) lbImg.addEventListener('click', closeGlossLightbox);
    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb || (e.target && e.target.classList && e.target.classList.contains('glossLightboxStage'))) {
          closeGlossLightbox();
        }
      });
    }
  })();
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      let lb = document.getElementById('glossLightboxBack');
      if (lb && lb.classList.contains('show')) {
        closeGlossLightbox();
        return;
      }
      closeGlossary();
      closeGhSyncModal();
    }
  });

  const makeTermUI = (term, ctxHint, prefixIcon, opts) => {
    const safe = escapeHtml(term);
    const icon = prefixIcon ? `${prefixIcon} ` : '';
    const showAssess = !(opts && opts.showAssessment === false);
    const infoHtml = showAssess
      ? makeAssessRingButton(term, ctxHint)
      : `<button class="infoBtn js-term" type="button" aria-label="Erklärung" data-term="${escapeAttr(term)}" data-ctx="${escapeAttr(ctxHint || '')}">ⓘ</button>`;
    return `
<span class="termWrap">
  <button class="termBtn js-term" type="button" data-term="${escapeAttr(term)}" data-ctx="${escapeAttr(ctxHint || '')}">${icon}${safe}</button>
  ${infoHtml}
</span>
`.trim();
  };

  // ========= Router + Swipe =========
  const viewOrder = ['tkd', 'wc', 'other', 'training', 'timer', 'quiz'];
  const allViews = ['start', 'tkd', 'wc', 'other', 'training', 'timer', 'quiz'];
  let currentView = 'start';

  // ===== Collapsible top navigation (hamburger) =====
  function navLabelFor(view) {
    if (view === 'start') return 'Start';
    if (view === 'tkd') return 'TKD';
    if (view === 'wc') return 'Wing Chun';
    if (view === 'other') return 'Kraft';
    if (view === 'training') return 'Training';
    if (view === 'timer') return 'Timer';
    if (view === 'quiz') return 'Quiz';
    return 'Menü';
  }
  function updateNavCurrentLabel(view) {
    var el = document.getElementById('navCurrentLabel');
    if (!el) return;
    el.textContent = navLabelFor(view || currentView);
  }
  function setMenuOpen(open) {
    var btn = document.getElementById('navMenuBtn');
    var panel = document.getElementById('navMenuPanel');
    if (!btn || !panel) return;
    var isOpen = !panel.classList.contains('hidden');
    var next = (open == null) ? !isOpen : !!open;
    panel.classList.toggle('hidden', !next);
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
  }
  function initNavMenu() {
    var btn = document.getElementById('navMenuBtn');
    var panel = document.getElementById('navMenuPanel');
    if (!btn || !panel) return;
    panel.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setMenuOpen();
    });
    // Menüband ↔ Panel: Panel-Einträge wechseln denselben View (additiv, IDs bleiben in der Rail)
    Array.prototype.slice.call(panel.querySelectorAll('[data-menu-view]')).forEach(function (item) {
      item.addEventListener('click', function () {
        var view = item.getAttribute('data-menu-view');
        if (view) navGo(view);
      });
    });
    document.addEventListener('click', function (e) {
      if (panel.classList.contains('hidden')) return;
      var t = e.target;
      if (t === btn || (btn.contains && btn.contains(t))) return;
      if (panel.contains && panel.contains(t)) return;
      setMenuOpen(false);
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenuOpen(false);
    });
  }
  function navGo(view) {
    showView(view);
    setMenuOpen(false);
  }
  function setNavActive(id) {
    var map = { navTKD: 'tkd', navWC: 'wc', navOTHER: 'other', navTRAIN: 'training', navTIMER: 'timer', navQUIZ: 'quiz' };
    ['navTKD', 'navWC', 'navOTHER', 'navTRAIN', 'navTIMER', 'navQUIZ'].forEach(function (b) {
      let el = document.getElementById(b);
      if (!el) return;
      let on = !!id && (b === id);
      el.classList.toggle('active', on);
      if (on) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
    var view = id ? (map[id] || currentView) : null;
    Array.prototype.slice.call(document.querySelectorAll('#navMenuPanel [data-menu-view]')).forEach(function (item) {
      let on = !!view && (item.getAttribute('data-menu-view') === view);
      item.classList.toggle('active', on);
      item.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  function updateStartTiles() {
    var counts = countSelectedAll();
    var setStat = function (id, text, isActive) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = text;
      el.classList.toggle('is-active', !!isActive);
    };
    setStat('start-stat-tkd', counts.tkd + ' aktiv', counts.tkd > 0);
    setStat('start-stat-wc', counts.wc + ' aktiv', counts.wc > 0);
    setStat('start-stat-other', counts.other + ' aktiv', counts.other > 0);

    var trainEl = document.getElementById('start-stat-training');
    if (trainEl) {
      if (counts.all > 0) {
        var data = collectTrainingItems();
        var keys = [];
        ['hyongs', 'combos', 'sparring', 'basics'].forEach(function (k) {
          (data.tkd[k] || []).forEach(function (it) { keys.push(it.key); });
        });
        ['forms', 'grundlagen', 'armhand', 'beine', 'weitere', 'weapon'].forEach(function (k) {
          (data.wc[k] || []).forEach(function (it) { keys.push(it.key); });
        });
        ['kraft', 'boxen', 'sonstiges', 'kickboxen', 'animals'].forEach(function (k) {
          (data.other[k] || []).forEach(function (it) { keys.push(it.key); });
        });
        var done = getDoneMap();
        var finished = keys.filter(function (k) { return !!done[k]; }).length;
        setStat('start-stat-training', finished + ' / ' + keys.length + ' erledigt', true);
      } else {
        setStat('start-stat-training', 'Noch kein Plan', false);
      }
    }

    var roundsVal = parseInt((document.getElementById('timer-rounds') || {}).value, 10);
    var workVal = parseInt((document.getElementById('timer-workSec') || {}).value, 10);
    var rounds = (isFinite(roundsVal) && roundsVal >= 1) ? roundsVal : 30;
    var workSec = (isFinite(workVal) && workVal >= 1) ? workVal : 2;
    var modeText = (document.getElementById('timer-mode-text') || {}).checked ? 'Text' : 'Signal';
    setStat('start-stat-timer', rounds + ' × ' + workSec + 's · ' + modeText, false);

    var quizTotal = 0;
    var banks = window.QUIZ_BANKS || {};
    ['tkd', 'wc', 'ma', 'kraft'].forEach(function (k) {
      if (Array.isArray(banks[k])) quizTotal += banks[k].length;
    });
    setStat('start-stat-quiz', (quizTotal || 700) + ' Fragen', false);
  }
  function showView(name) {
    currentView = name;
    let _root = document.getElementById('appRoot');
    if (_root) {
      _root.setAttribute('data-view', name);
      _root.setAttribute('data-theme', (name === 'tkd') ? 'tkd' : ((name === 'wc') ? 'wc' : 'neutral'));
    }
    allViews.forEach(function (v) {
      var el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('active', v === name);
    });
    if (name === 'start') setNavActive(null);
    else if (name === 'tkd') setNavActive('navTKD');
    else if (name === 'wc') setNavActive('navWC');
    else if (name === 'other') setNavActive('navOTHER');
    else if (name === 'training') setNavActive('navTRAIN');
    else if (name === 'timer') setNavActive('navTIMER');
    else if (name === 'quiz') setNavActive('navQUIZ');
    if (name === 'start') updateStartTiles();
    if (name === 'training') renderTraining();
    if (name === 'timer') timerUpdate();
    updateNavCurrentLabel(name);
    setBadge();
    try { window.scrollTo(0, 0); } catch (e) { }
  }
  (function () {
    const homeBtn = document.getElementById('brandHomeBtn');
    if (homeBtn) homeBtn.addEventListener('click', () => { navGo('start'); });
    Array.prototype.slice.call(document.querySelectorAll('#view-start [data-start-view]')).forEach(function (tile) {
      tile.addEventListener('click', function () {
        var target = tile.getAttribute('data-start-view');
        if (target) navGo(target);
      });
    });
  })();
  document.getElementById('navTKD').addEventListener('click', () => { showView('tkd'); });
  document.getElementById('navWC').addEventListener('click', () => { showView('wc'); });
  document.getElementById('navOTHER').addEventListener('click', () => { showView('other'); });
  document.getElementById('navTRAIN').addEventListener('click', () => { showView('training'); });
  document.getElementById('navTIMER').addEventListener('click', () => { showView('timer'); });
  (function () { const b = document.getElementById('navQUIZ'); if (b) b.addEventListener('click', () => { navGo('quiz'); }); })();

  const swipe = { active: false, x0: 0, y0: 0, x1: 0, y1: 0, locked: null, t0: 0 };
  function isInteractiveTarget(t) {
    if (!t) return false;
    let tag = (t.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' || tag === 'label') return true;
    if (t.closest && t.closest('input,textarea,select,button,label,.chips,.miniBtns,.tabs,.termWrap')) return true;
    return false;
  }
  function canSwipeStart(e) {
    if (currentView === 'start') return false;
    let ae = document.activeElement;
    if (ae && ((ae.tagName || '').toLowerCase() === 'input' || (ae.tagName || '').toLowerCase() === 'textarea')) return false;
    if (isInteractiveTarget(e.target)) return false;
    return true;
  }
  function goNext(dir) {
    if (currentView === 'start') return;
    let idx = viewOrder.indexOf(currentView);
    if (idx < 0) idx = 0;
    let next = idx + dir;
    if (next < 0 || next >= viewOrder.length) return;
    showView(viewOrder[next]);
  }
  document.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length !== 1) return;
    if (!canSwipeStart(e)) return;
    swipe.active = true;
    swipe.locked = null;
    swipe.t0 = Date.now();
    swipe.x0 = e.touches[0].clientX;
    swipe.y0 = e.touches[0].clientY;
    swipe.x1 = swipe.x0;
    swipe.y1 = swipe.y0;
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!swipe.active || !e.touches || e.touches.length !== 1) return;
    swipe.x1 = e.touches[0].clientX;
    swipe.y1 = e.touches[0].clientY;
    let dx = swipe.x1 - swipe.x0;
    let dy = swipe.y1 - swipe.y0;
    if (!swipe.locked) {
      if (Math.abs(dx) > 12 || Math.abs(dy) > 12) {
        swipe.locked = (Math.abs(dy) > Math.abs(dx)) ? 'scroll' : 'swipe';
      }
    }
    if (swipe.locked === 'scroll') return;
  }, { passive: true });
  document.addEventListener('touchend', function () {
    if (!swipe.active) return;
    swipe.active = false;
    if (swipe.locked !== 'swipe') return;
    let dx = swipe.x1 - swipe.x0;
    let dy = swipe.y1 - swipe.y0;
    if (Math.abs(dy) > Math.abs(dx)) return;
    if (Math.abs(dx) < 70) return;
    if (Date.now() - swipe.t0 < 80) return;
    if (dx < 0) goNext(+1); else goNext(-1);
  }, { passive: true });
  const wheelLock = { last: 0 };
  document.addEventListener('wheel', function (e) {
    if (currentView === 'start') return;
    if (Date.now() - wheelLock.last < 650) return;
    if (Math.abs(e.deltaX) < 70) return;
    if (Math.abs(e.deltaY) > 25) return;
    if (isInteractiveTarget(e.target)) return;
    let ae = document.activeElement;
    if (ae && ((ae.tagName || '').toLowerCase() === 'input' || (ae.tagName || '').toLowerCase() === 'textarea')) return;
    wheelLock.last = Date.now();
    if (e.deltaX > 0) goNext(+1); else goNext(-1);
  }, { passive: true });



  // ========= Quiz =========
  const quizState = { discipline: null, bank: null, questions: [], idx: 0, score: 0, answered: false };

  function pickUniqueQuestions(bank, n) {
    const out = [];
    const seen = new Set();
    const arr = (bank || []).slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    for (const q of arr) {
      const key = (q && q.q) ? String(q.q).trim() : '';
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push(q);
      if (out.length >= n) break;
    }
    return out;
  }

  function quizEls() {
    return {
      mode: document.getElementById('quiz-modePill'),
      progress: document.getElementById('quiz-progressPill'),
      score: document.getElementById('quiz-scorePill'),
      setup: document.getElementById('quiz-setup'),
      play: document.getElementById('quiz-play'),
      result: document.getElementById('quiz-result'),
      q: document.getElementById('quiz-question'),
      opts: document.getElementById('quiz-options'),
      next: document.getElementById('quiz-next'),
      feedback: document.getElementById('quiz-feedback'),
      start: document.getElementById('quiz-start'),
      pickTkd: document.getElementById('quiz-pick-tkd'),
      pickWc: document.getElementById('quiz-pick-wc'),
      pickMa: document.getElementById('quiz-pick-ma'),
      pickKraft: document.getElementById('quiz-pick-kraft'),
      restart: document.getElementById('quiz-restart'),
      again: document.getElementById('quiz-again'),
      resultText: document.getElementById('quiz-resultText'),
    };
  }

  function quizSetModeLabel() {
    let el = quizEls();
    if (!el.mode) return;
    if (!quizState.discipline) el.mode.textContent = 'Modus: Auswahl';
    else {
      var _labels = { tkd: 'Taekwondo', wc: 'Wing Chun', ma: 'Martial Arts', kraft: 'Kraft' };
      el.mode.textContent = 'Modus: ' + (_labels[quizState.discipline] || 'Martial Arts');
    }
  }

  function quizUpdateMeta() {
    let el = quizEls();
    if (el.score) el.score.textContent = 'Punkte: ' + quizState.score;
    if (el.progress) el.progress.textContent = 'Frage ' + (quizState.questions.length ? (quizState.idx + 1) : 0) + ' / 10';
    quizSetModeLabel();
  }

  function quizReset(all) {
    quizState.questions = [];
    quizState.idx = 0;
    quizState.score = 0;
    quizState.answered = false;
    if (all) quizState.discipline = null;

    let el = quizEls();
    if (!el.setup) return;
    el.setup.classList.remove('hidden');
    el.play.classList.add('hidden');
    el.result.classList.add('hidden');
    if (all) {
      if (el.pickTkd) el.pickTkd.classList.remove('primary');
      if (el.pickWc) el.pickWc.classList.remove('primary');
      if (el.pickMa) el.pickMa.classList.remove('primary');
      if (el.pickKraft) el.pickKraft.classList.remove('primary');
    }
    if (el.start) el.start.disabled = !quizState.discipline;
    if (el.feedback) el.feedback.textContent = '—';
    quizUpdateMeta();
  }

  function quizPick(d) {
    quizState.discipline = d;
    quizState.bank = (typeof QUIZ_BANKS !== 'undefined' && QUIZ_BANKS && QUIZ_BANKS[d]) ? QUIZ_BANKS[d] : [];
    let el = quizEls();
    if (el.start) el.start.disabled = !(quizState.bank && quizState.bank.length >= 10);
    if (el.pickTkd) el.pickTkd.classList.toggle('primary', d === 'tkd');
    if (el.pickWc) el.pickWc.classList.toggle('primary', d === 'wc');
    if (el.pickMa) el.pickMa.classList.toggle('primary', d === 'ma');
    if (el.pickKraft) el.pickKraft.classList.toggle('primary', d === 'kraft');
    quizSetModeLabel();
  }

  function quizStart() {
    quizReset(false);
    let bank = quizState.bank || [];
    quizState.questions = pickUniqueQuestions(bank, 10);
    quizState.idx = 0;
    quizState.score = 0;
    let el = quizEls();
    el.setup.classList.add('hidden');
    el.play.classList.remove('hidden');
    el.result.classList.add('hidden');
    quizRender();
  }

  function quizRender() {
    let el = quizEls();
    let qobj = quizState.questions[quizState.idx];
    if (!qobj) { quizFinish(); return; }
    quizState.answered = false;
    if (el.next) el.next.disabled = true;
    if (el.feedback) el.feedback.textContent = '—';
    if (el.q) el.q.textContent = qobj.q;
    if (el.opts) el.opts.innerHTML = '';
    (qobj.options || []).forEach(function (opt, i) {
      let b = document.createElement('button');
      b.type = 'button';
      b.className = 'quizOpt';
      b.textContent = String.fromCharCode(65 + i) + ') ' + opt;
      b.addEventListener('click', function () { quizAnswer(i); });
      el.opts.appendChild(b);
    });
    quizUpdateMeta();
  }

  function quizAnswer(i) {
    if (quizState.answered) return;
    quizState.answered = true;
    let el = quizEls();
    let qobj = quizState.questions[quizState.idx];
    let btns = el.opts ? Array.prototype.slice.call(el.opts.querySelectorAll('.quizOpt')) : [];
    btns.forEach(function (b, idx) {
      if (idx === qobj.a) b.classList.add('correct');
      if (idx === i && i !== qobj.a) b.classList.add('wrong');
      b.disabled = true;
    });
    if (i === qobj.a) {
      quizState.score += 1;
      if (el.feedback) el.feedback.textContent = '✅ Korrekt';
    } else {
      if (el.feedback) el.feedback.textContent = '❌ Falsch – richtig ist ' + String.fromCharCode(65 + qobj.a);
    }
    if (el.score) el.score.textContent = 'Punkte: ' + quizState.score;
    if (el.next) el.next.disabled = false;
  }

  function quizNext() {
    if (!quizState.answered) return;
    quizState.idx += 1;
    if (quizState.idx >= quizState.questions.length) { quizFinish(); return; }
    quizRender();
  }

  function quizFinish() {
    let el = quizEls();
    el.setup.classList.add('hidden');
    el.play.classList.add('hidden');
    el.result.classList.remove('hidden');
    quizUpdateMeta();
    let msg = 'Du hast ' + quizState.score + ' / 10 Punkte erreicht.';
    let extra = '';
    if (quizState.score === 10) extra = ' Perfekt – stark!';
    else if (quizState.score >= 8) extra = ' Sehr gut – weiter so!';
    else if (quizState.score >= 5) extra = ' Solide – mit Wiederholung wird es schnell besser.';
    else extra = ' Tipp: Nutze die Info-Popups (ⓘ) und wiederhole gezielt.';
    if (el.resultText) el.resultText.textContent = msg + extra;
  }

  function quizInit() {
    let el = quizEls();
    if (!el.start) return;
    if (el.pickTkd) el.pickTkd.addEventListener('click', function () { quizPick('tkd'); });
    if (el.pickWc) el.pickWc.addEventListener('click', function () { quizPick('wc'); });
    if (el.pickMa) el.pickMa.addEventListener('click', function () { quizPick('ma'); });
    if (el.pickKraft) el.pickKraft.addEventListener('click', function () { quizPick('kraft'); });
    if (el.start) el.start.addEventListener('click', quizStart);
    if (el.next) el.next.addEventListener('click', quizNext);
    if (el.restart) el.restart.addEventListener('click', function () { quizReset(true); });
    if (el.again) el.again.addEventListener('click', quizStart);
    quizReset(true);
  }

  // ========= Counts =========
  function countSelectedAll() {
    let tkd = 0, wc = 0, other = 0;

    HYONGS.forEach(function (h) {
      let sel = state.tkd.hyongs[h.id];
      let any = false;
      TKD_VARIATIONS.forEach(function (v) { if (sel && sel.variations && sel.variations[v]) any = true; });
      if (any) tkd += 1;
    });
    Object.keys(state.tkd.combos).forEach(function (k) { if (state.tkd.combos[k]) tkd += 1; });
    Object.keys(state.tkd.sparring).forEach(function (k) { if (state.tkd.sparring[k]) tkd += 1; });
    Object.keys(state.tkd.basics).forEach(function (k) { if (state.tkd.basics[k]) tkd += 1; });

    FORMS.forEach(function (f) {
      let sel = state.wc.forms[f.id];
      let any = false;
      WC_VARIATIONS.forEach(function (v) { if (sel && sel.variations && sel.variations[v]) any = true; });
      if (any) wc += 1;
    });
    function countMap(m) { let c = 0; Object.keys(m).forEach(function (k) { if (m[k]) c += 1; }); return c; }
    wc += countMap(state.wc.grundlagen);
    wc += countMap(state.wc.armhand);
    wc += countMap(state.wc.beine);
    wc += countMap(state.wc.weitere);
    wc += countMap(state.wc.weapon);

    other += countMap(state.other.kraft);
    other += countMap(state.other.boxen);
    other += countMap(state.other.sonstiges);
    other += countMap(state.other.kickboxen);
    other += countMap(state.other.animals);

    return { tkd: tkd, wc: wc, other: other, all: (tkd + wc + other) };
  }
  let _lastBadgeTotal = null;
  function pulseSelectedBadge() {
    let el = document.getElementById('selectedBadge');
    if (!el) return;
    el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
    setTimeout(function () { el.classList.remove('pulse'); }, 260);
  }
  function setBadge() {
    let counts = countSelectedAll();
    let total = counts.all; let _changed = (_lastBadgeTotal !== null && total !== _lastBadgeTotal);
    document.getElementById('selectedBadge').textContent = '📋 ' + total + ' aktiv';
    document.getElementById('kpi-tkd').textContent = String(counts.tkd);
    document.getElementById('kpi-wc').textContent = String(counts.wc);
    document.getElementById('kpi-other').textContent = String(counts.other);
    document.getElementById('kpi-all').textContent = String(total);
    document.getElementById('train-selectedCount').textContent = String(total); if (_changed) pulseSelectedBadge(); _lastBadgeTotal = total;
    updateStartTiles();
  }

  // ========= TKD Tabs =========
  function tkdSetActiveTab(name) {
    Array.prototype.slice.call(document.querySelectorAll('[data-tkd-tab]')).forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-tkd-tab') === name);
    });
    ['hyongs', 'kombos', 'ilbo', 'basics', 'glossar'].forEach(function (k) {
      document.getElementById('tkd-tab-' + k).classList.toggle('hidden', k !== name);
    });
    if (name === 'glossar') {
      try { window.tkdRenderGlossar(''); } catch(e){}
    }
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-tkd-tab]')).forEach(function (btn) {
    btn.addEventListener('click', function () { tkdSetActiveTab(btn.getAttribute('data-tkd-tab')); });
  });

  function tkdRenderHyongs(filter) {
    let host = document.getElementById('tkd-hyongList');
    host.innerHTML = '';
    let q = (filter || '').toLowerCase().trim();
    let shown = 0;

    HYONGS.forEach(function (h) {
      let text = (h.id + ' ' + h.name + ' ' + h.moves).toLowerCase();
      if (q && text.indexOf(q) === -1) return;
      shown++;

      let sel = state.tkd.hyongs[h.id];
      let belt = TKD_BELTS[h.belt];

      let el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `
<div class="itemTop">
  <div>
    <div class="row" style="gap:8px">
      <div class="title">${makeTermUI(`${h.id} ${h.name}`, 'Taekwondo', '')}</div>
      <span class="pill belt ${belt.cls || ''}" title="Gürtel: ${escapeAttr(belt.label)}" aria-label="Gürtel: ${escapeAttr(belt.label)}">${belt.emoji}</span>
      <span class="pill">${h.moves}x</span>
    </div>
  </div>
</div>
<div class="sep" style="margin:10px 0"></div>
<div class="chips" aria-label="Varianten"></div>
`.trim();

      let chips = el.querySelector('.chips');
      TKD_VARIATIONS.forEach(function (v) {
        let c = document.createElement('button');
        c.type = 'button';
        c.className = 'chip' + (sel.variations[v] ? ' on' : '');
        c.textContent = v;
        c.addEventListener('click', function (ev) {
          ev.stopPropagation();
          sel.variations[v] = !sel.variations[v];
          save();
          tkdRenderHyongs('');
          setBadge();
        });
        chips.appendChild(c);
      });

      host.appendChild(el);
    });

    let hyongEmpty = document.getElementById('tkd-hyongEmpty');
    if (hyongEmpty) hyongEmpty.classList.toggle('hidden', shown !== 0);
  }

  function tkdRenderCombos(filter) {
    let host = document.getElementById('tkd-comboList');
    host.innerHTML = '';
    let q = (filter || '').toLowerCase().trim();
    let shown = 0;

    COMBOS.forEach(function (c) {
      if (q && c.toLowerCase().indexOf(q) === -1) return;
      shown++;
      let el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `
<div class="checkRow">
  <label><input type="checkbox" ${state.tkd.combos[c] ? 'checked' : ''}> <span>${makeTermUI(c, 'Taekwondo', '🔁')}</span></label>
  <small>Kombinations-Drill</small>
</div>
`.trim();
      let cb = el.querySelector('input');
      cb.addEventListener('change', function () {
        state.tkd.combos[c] = !!cb.checked;
        save();
        setBadge();
      });
      host.appendChild(el);
    });

    let comboEmpty = document.getElementById('tkd-comboEmpty');
    if (comboEmpty) comboEmpty.classList.toggle('hidden', shown !== 0);
  }


  function tkdRenderIlbo() {
    var host = document.getElementById('tkd-ilboList');
    host.innerHTML = '';

    // Gruppen aus data.js (optional)
    var groups = (typeof TKD_SPARRING_GROUPS !== 'undefined' && TKD_SPARRING_GROUPS) ? TKD_SPARRING_GROUPS : null;
    var groupKeys = {};
    if (groups && Array.isArray(groups)) {
      groups.forEach(function (g) {
        (g.items || []).forEach(function (it) {
          var k = String(it && it.key ? it.key : '').trim();
          if (k) groupKeys[k] = true;
        });
      });
    }

    // Basis-Einschrittkampf (alles, was nicht Gruppen-Key ist)
    SPARRING.forEach(function (s) {
      if (groupKeys[String(s)]) return;
      var el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = (
        '<div class="checkRow">' +
        '<label><input type="checkbox" ' + (state.tkd.sparring[s] ? 'checked' : '') + '> ' +
        '<span>' + makeTermUI(s, 'Taekwondo', '🛡️') + '</span>' +
        '</label>' +
        '<small>Partner & Distanz</small>' +
        '</div>'
      );
      var cb = el.querySelector('input');
      cb.addEventListener('change', function () {
        state.tkd.sparring[s] = !!cb.checked;
        save();
        setBadge();
      });
      host.appendChild(el);
    });

    // Unterscheidungen als Obergruppen
    if (!groups || !Array.isArray(groups) || !groups.length) return;

    groups.forEach(function (g) {
      var items = (g.items || []).slice();
      if (!items.length) return;

      // ensure state keys
      items.forEach(function (it) {
        var k = String(it.key || '').trim();
        if (!k) return;
        if (typeof state.tkd.sparring[k] !== 'boolean') state.tkd.sparring[k] = false;
      });

      var allSelected = items.every(function (it) { return !!state.tkd.sparring[String(it.key)]; });
      var anySelected = items.some(function (it) { return !!state.tkd.sparring[String(it.key)]; });

      var box = document.createElement('div');
      box.className = 'item';
      box.innerHTML = (
        '<div class="groupHead">' +
        '<div class="groupTitle">' +
        '<span class="pill">' + escapeHtml(String(g.icon || 'Gruppe')) + '</span>' +
        escapeHtml(String(g.title || 'Gruppe')) +
        ' <span class="pill">' + items.length + '</span>' +
        '</div>' +
        '<div class="miniBtns">' +
        '<button class="mini" data-gact="all" type="button" ' + (allSelected ? 'disabled' : '') + '>Alle</button>' +
        '<button class="mini" data-gact="none" type="button" ' + (!anySelected ? 'disabled' : '') + '>Keine</button>' +
        '</div>' +
        '</div>' +
        '<div class="sep" style="margin:10px 0"></div>' +
        '<div class="list" style="gap:8px"></div>'
      );

      var list = box.querySelector('.list');

      // term UI: label anzeigen, key fürs Popup behalten
      function termUIKeyLabel(key, label, ctxHint) {
        var k = String(key || '').trim();
        var lab = String(label || k).trim();
        return (
          '<span class="termWrap">' +
          '<button class="termBtn js-term" type="button" data-term="' + escapeAttr(k) + '" data-ctx="' + escapeAttr(ctxHint || '') + '">' +
          escapeHtml(lab) +
          '</button>' +
          makeAssessRingButton(k, ctxHint) +
          '</span>'
        );
      }

      items.forEach(function (it) {
        var k = String(it.key || '').trim();
        if (!k) return;
        var label = (it.label != null) ? String(it.label) : k;
        var row = document.createElement('div');
        row.className = 'checkRow';
        row.innerHTML = '<label><input type="checkbox" ' + (state.tkd.sparring[k] ? 'checked' : '') + '> <span>' + termUIKeyLabel(k, label, 'Taekwondo') + '</span></label>';
        var cb = row.querySelector('input');
        cb.addEventListener('change', function () {
          state.tkd.sparring[k] = !!cb.checked;
          save();
          tkdRenderIlbo();
          setBadge();
        });
        list.appendChild(row);
      });

      box.addEventListener('click', function (e) {
        var t = e.target;
        if (!(t && t.classList && t.classList.contains('mini'))) return;
        var act = t.getAttribute('data-gact');
        if (act === 'all') items.forEach(function (it) { state.tkd.sparring[String(it.key)] = true; });
        if (act === 'none') items.forEach(function (it) { state.tkd.sparring[String(it.key)] = false; });
        save();
        tkdRenderIlbo();
        setBadge();
      });

      host.appendChild(box);
    });
  }


  function tkdGroupMeta(key) {
    if (key === 'overview') return { title: 'Übersicht', icon: '📋' };
    if (key === 'kicks') return { title: 'Kicks', icon: '👣' };
    if (key === 'blocks') return { title: 'Blöcke', icon: '🛡️' };
    if (key === 'strikes') return { title: 'Schläge', icon: '⚔️' };
    if (key === 'stances') return { title: 'Stellungen', icon: '✨' };
    return { title: key, icon: '✨' };
  }
  function tkdRenderBasics(filter) {
    let host = document.getElementById('tkd-basicsList');
    host.innerHTML = '';
    let q = (filter || '').toLowerCase().trim();
    let anyShown = false;

    Object.keys(BASICS).forEach(function (k) {
      let items = BASICS[k].slice();
      if (q) items = items.filter(function (i) { return i.toLowerCase().indexOf(q) !== -1; });
      if (!items.length) return;
      anyShown = true;

      let meta = tkdGroupMeta(k);
      let allSelected = items.every(function (i) { return !!state.tkd.basics[i]; });
      let anySelected = items.some(function (i) { return !!state.tkd.basics[i]; });

      let el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `
<div class="groupHead">
  <div class="groupTitle"><span class="pill">${meta.icon}</span>${meta.title} <span class="pill">${items.length}</span></div>
  <div class="miniBtns">
    <button class="mini" data-gact="all" type="button" ${allSelected ? 'disabled' : ''}>Alle</button>
    <button class="mini" data-gact="none" type="button" ${!anySelected ? 'disabled' : ''}>Keine</button>
  </div>
</div>
<div class="sep" style="margin:10px 0"></div>
<div class="list" style="gap:8px"></div>
`.trim();

      let list = el.querySelector('.list');
      items.forEach(function (i) {
        let row = document.createElement('div');
        row.className = 'checkRow';
        row.innerHTML = `<label><input type="checkbox" ${state.tkd.basics[i] ? 'checked' : ''}> <span>${makeTermUI(i, 'Taekwondo', '')}</span></label>`;
        let cb = row.querySelector('input');
        cb.addEventListener('change', function () {
          state.tkd.basics[i] = !!cb.checked;
          save();
          setBadge();
        });
        list.appendChild(row);
      });

      el.addEventListener('click', function (e) {
        let t = e.target;
        if (!t || !t.getAttribute) return;
        let gact = t.getAttribute('data-gact');
        if (gact === 'all') {
          items.forEach(function (i) { state.tkd.basics[i] = true; });
          save();
          tkdRenderBasics('');
          window.tkdRenderGlossar('');
          setBadge();
        }

        if (gact === 'none') {
          items.forEach(function (i) { state.tkd.basics[i] = false; });
          save();
          tkdRenderBasics('');
          window.tkdRenderGlossar('');
          setBadge();
        }
      });

      host.appendChild(el);
    });

    let basicsEmpty = document.getElementById('tkd-basicsEmpty');
    if (basicsEmpty) basicsEmpty.classList.toggle('hidden', anyShown);
  }

  // ========= WC Tabs =========
  function wcSetActiveTab(name) {
    Array.prototype.slice.call(document.querySelectorAll('[data-wc-tab]')).forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-wc-tab') === name);
    });
    ['forms', 'grundlagen', 'armhand', 'beine', 'weitere', 'weapon'].forEach(function (k) {
      document.getElementById('wc-tab-' + k).classList.toggle('hidden', k !== name);
    });
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-wc-tab]')).forEach(function (btn) {
    btn.addEventListener('click', function () { wcSetActiveTab(btn.getAttribute('data-wc-tab')); });
  });

  function wcRenderForms(filter) {
    let host = document.getElementById('wc-formList');
    host.innerHTML = '';
    let q = (filter || '').toLowerCase().trim();
    let shown = 0;

    FORMS.forEach(function (f) {
      let text = (f.id + ' ' + f.code + ' ' + f.name + ' ' + f.note + ' ' + f.parts).toLowerCase();
      if (q && text.indexOf(q) === -1) return;
      shown++;

      let sel = state.wc.forms[f.id];
      let lvl = WC_LEVELS[f.level];

      let el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `
<div class="itemTop">
  <div>
    <div class="row" style="gap:8px">
      <div class="title">${makeTermUI(`${f.id} ${f.name}`, 'Wing Chun', '')}</div>
      <span class="pill">${escapeHtml(f.code)}</span>
      <span class="pill level ${lvl.cls || ''}">${lvl.emoji} ${lvl.label}</span>
      <span class="pill">${escapeHtml(f.parts)}</span>
    </div>
    <div class="desc" style="margin-top:4px">${escapeHtml(f.note)}</div>
  </div>
</div>
<div class="sep" style="margin:10px 0"></div>
<div class="chips" aria-label="Varianten"></div>
`.trim();

      let chips = el.querySelector('.chips');
      WC_VARIATIONS.forEach(function (v) {
        let c = document.createElement('button');
        c.type = 'button';
        c.className = 'chip' + (sel.variations[v] ? ' on' : '');
        c.textContent = v;
        c.addEventListener('click', function (ev) {
          ev.stopPropagation();
          sel.variations[v] = !sel.variations[v];
          save();
          wcRenderForms('');
          setBadge();
        });
        chips.appendChild(c);
      });

      host.appendChild(el);
    });

    let formEmpty = document.getElementById('wc-formEmpty');
    if (formEmpty) formEmpty.classList.toggle('hidden', shown !== 0);
  }

  function wcRenderCheckboxList(hostId, emptyId, items, stateMap, filter, icon, defaultSmall) {
    let host = document.getElementById(hostId);
    host.innerHTML = '';
    let q = (filter || '').toLowerCase().trim();
    let shown = 0;

    items.forEach(function (it) {
      let text = (it.t + ' ' + (it.d || '')).toLowerCase();
      if (q && text.indexOf(q) === -1) return;
      shown++;
      let el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `
<div class="checkRow">
  <label><input type="checkbox" ${stateMap[it.t] ? 'checked' : ''}> <span>${makeTermUI(it.t, 'Wing Chun', icon)}</span></label>
  <small>${escapeHtml(it.d || defaultSmall || '')}</small>
</div>
`.trim();
      let cb = el.querySelector('input');
      cb.addEventListener('change', function () {
        stateMap[it.t] = !!cb.checked;
        save();
        setBadge();
      });
      host.appendChild(el);
    });

    let empty = document.getElementById(emptyId);
    if (empty) empty.classList.toggle('hidden', shown !== 0);
  }

  // ========= Other Tabs =========
  function otherSetActiveTab(name) {
    Array.prototype.slice.call(document.querySelectorAll('[data-other-tab]')).forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-other-tab') === name);
    });
    ['kraft', 'boxen', 'sonst', 'kickboxen', 'animals'].forEach(function (k) {
      document.getElementById('other-tab-' + k).classList.toggle('hidden', k !== name);
    });
  }
  Array.prototype.slice.call(document.querySelectorAll('[data-other-tab]')).forEach(function (btn) {
    btn.addEventListener('click', function () { otherSetActiveTab(btn.getAttribute('data-other-tab')); });
  });

  function otherRenderList(hostId, emptyId, items, stateMap, filter, icon, defaultSmall) {
    let host = document.getElementById(hostId);
    host.innerHTML = '';
    let q = (filter || '').toLowerCase().trim();
    let shown = 0;
    let lastGroup = '';

    items.forEach(function (it) {
      let text = (it.t + ' ' + (it.d || '')).toLowerCase();
      if (q && text.indexOf(q) === -1) return;
      shown++;
      if (it.g && it.g !== lastGroup) {
        let groupEl = document.createElement('div');
        groupEl.className = 'listGroupTitle';
        groupEl.textContent = it.g;
        host.appendChild(groupEl);
        lastGroup = it.g;
      }
      let el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `
<div class="checkRow">
  <label><input type="checkbox" ${stateMap[it.t] ? 'checked' : ''}> <span>${makeTermUI(it.t, 'Weiteres', it.i || icon)}</span></label>
  <small>${escapeHtml(it.d || defaultSmall || '')}</small>
</div>
`.trim();
      let cb = el.querySelector('input');
      cb.addEventListener('change', function () {
        stateMap[it.t] = !!cb.checked;
        save();
        setBadge();
      });
      host.appendChild(el);
    });

    let empty = document.getElementById(emptyId);
    if (empty) empty.classList.toggle('hidden', shown !== 0);
  }

  // ========= Training Summary (nur Subkategorien mit Auswahl anzeigen) =========
  function sectionCard(title, icon, count, innerHTML) {
    return `
<div class="item">
  <div class="itemTop">
    <div class="row" style="gap:10px">
      <span class="pill">${icon}</span>
      <div class="title">${escapeHtml(title)}</div>
    </div>
    <span class="pill">${count}</span>
  </div>
  <div class="sep" style="margin:10px 0"></div>
  ${innerHTML}
</div>
`.trim();
  }

  function collectTrainingItems() {
    let out = {
      tkd: { hyongs: [], combos: [], sparring: [], basics: [], note: '' },
      wc: { forms: [], grundlagen: [], armhand: [], beine: [], weitere: [], weapon: [], note: '' },
      other: { kraft: [], boxen: [], sonstiges: [], kickboxen: [], animals: [], note: '' }
    };

    HYONGS.forEach(function (h) {
      let sel = state.tkd.hyongs[h.id];
      let chosen = [];
      TKD_VARIATIONS.forEach(function (v) { if (sel.variations[v]) chosen.push(v); });
      if (!chosen.length) return;
      out.tkd.hyongs.push({
        key: 'TKD|Hyong|' + h.id,
        title: h.id + ' ' + h.name + ' (' + h.moves + 'x)',
        details: ['Varianten: ' + chosen.join(' · ')]
      });
    });

    Object.keys(state.tkd.combos).forEach(function (c) { if (state.tkd.combos[c]) out.tkd.combos.push({ key: 'TKD|Kombi|' + c, title: c, details: [] }); });
    Object.keys(state.tkd.sparring).forEach(function (s) { if (state.tkd.sparring[s]) out.tkd.sparring.push({ key: 'TKD|Ilbo|' + s, title: s, details: [] }); });
    Object.keys(state.tkd.basics).forEach(function (b) { if (state.tkd.basics[b]) out.tkd.basics.push({ key: 'TKD|Basic|' + b, title: b, details: [] }); });
    out.tkd.note = (state.tkd.note || '').trim();

    FORMS.forEach(function (f) {
      let sel = state.wc.forms[f.id];
      let chosen = [];
      WC_VARIATIONS.forEach(function (v) { if (sel.variations[v]) chosen.push(v); });
      if (!chosen.length) return;
      out.wc.forms.push({
        key: 'WC|Form|' + f.id,
        title: f.id + ' ' + f.name + ' (' + f.code + ')',
        details: [
          'Beschreibung: ' + f.note,
          'Teile/Sätze: ' + f.parts,
          'Varianten: ' + chosen.join(' · '),
        ]
      });
    });

    function selFromMap(map, prefix, arrOut, sourceItems) {
      let iconByTerm = {};
      (sourceItems || []).forEach(function (x) { if (x && x.i) iconByTerm[normTermKey(x.t)] = x.i; });
      Object.keys(map).forEach(function (k) { if (map[k]) arrOut.push({ key: prefix + k, title: k, details: [], icon: iconByTerm[normTermKey(k)] || '' }); });
    }
    selFromMap(state.wc.grundlagen, 'WC|Grund|', out.wc.grundlagen);
    selFromMap(state.wc.armhand, 'WC|Arm|', out.wc.armhand);
    selFromMap(state.wc.beine, 'WC|Bein|', out.wc.beine);
    selFromMap(state.wc.weitere, 'WC|Weitere|', out.wc.weitere);
    selFromMap(state.wc.weapon, 'WC|Weapon|', out.wc.weapon);
    out.wc.note = (state.wc.note || '').trim();

    selFromMap(state.other.kraft, 'OTHER|Kraft|', out.other.kraft);
    selFromMap(state.other.boxen, 'OTHER|Boxen|', out.other.boxen);
    selFromMap(state.other.sonstiges, 'OTHER|Sonstiges|', out.other.sonstiges);
    selFromMap(state.other.kickboxen, 'OTHER|Kickboxen|', out.other.kickboxen);
    selFromMap(state.other.animals, 'OTHER|Animal|', out.other.animals, OTHER_ANIMALS);
    out.other.note = (state.other.note || '').trim();

    return out;
  }

  function pickTrainingMotivation() {
    let c = countSelectedAll();
    let pool = [];
    if (c.tkd > 0) pool = pool.concat(TKD_MOTIVATION);
    if (c.wc > 0) pool = pool.concat(WC_MOTIVATION);
    if (c.other > 0) pool = pool.concat(OTHER_MOTIVATION);
    if (!pool.length) pool = pool.concat(TKD_MOTIVATION).concat(WC_MOTIVATION).concat(OTHER_MOTIVATION);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function updateTrainingProgress(keys, done) {
    let total = keys.length;
    let finished = keys.filter(function (k) { return !!done[k]; }).length;
    let pct = total ? Math.round((finished / total) * 100) : 0;
    document.getElementById('train-progressText').textContent = finished + ' / ' + total + ' erledigt';
    document.getElementById('train-progressBarFill').style.width = pct + '%';
  }

  function renderTraining() {
    document.getElementById('train-dateNow').textContent = prettyDateDE(new Date());

    let data = collectTrainingItems();
    let sections = [];
    let doneKeys = [];

    function listBlock(items, ctxHint) {
      if (!items.length) return '';
      let out = '<div class="list" style="gap:10px">';
      items.forEach(function (it) {
        doneKeys.push(it.key);
        let safeKey = escapeAttr(it.key);
        out += '<div class="summaryBox" style="border-style:solid">' +
          '<div class="doneRow">' +
          '<input type="checkbox" class="doneCb" data-key="' + safeKey + '">' +
          '<div>' +
          '<div class="doneTitle">' + makeTermUI(it.title, ctxHint, '', { showAssessment: false }) + '</div>' +
          (it.details && it.details.length ? '<div class="doneDetails">' + escapeHtml(it.details.join(' · ')) + '</div>' : '') +
          '</div>' +
          '</div>' +
          '</div>';
      });
      out += '</div>';
      return out;
    }
    function simpleList(items, ctxHint, icon) {
      if (!items.length) return '';
      let out = '<div class="list" style="gap:8px">';
      items.forEach(function (it) {
        doneKeys.push(it.key);
        let safeKey = escapeAttr(it.key);
        out += '<div class="summaryBox" style="border-style:solid">' +
          '<div class="doneRow">' +
          '<input type="checkbox" class="doneCb" data-key="' + safeKey + '">' +
          '<div class="doneTitle">' + makeTermUI(it.title, ctxHint, it.icon || icon || '', { showAssessment: false }) + '</div>' +
          '</div>' +
          '</div>';
      });
      out += '</div>';
      return out;
    }

    let tkdCount = data.tkd.hyongs.length + data.tkd.combos.length + data.tkd.sparring.length + data.tkd.basics.length;
    if (tkdCount > 0) {
      let inner = '';
      if (data.tkd.hyongs.length) inner += sectionCard('Hyongs', '⚔️', data.tkd.hyongs.length, listBlock(data.tkd.hyongs, 'Taekwondo'));
      if (data.tkd.combos.length) inner += sectionCard('Kombinationen', '🔁', data.tkd.combos.length, simpleList(data.tkd.combos, 'Taekwondo', '🔁'));
      if (data.tkd.sparring.length) inner += sectionCard('Einschrittkampf', '🛡️', data.tkd.sparring.length, simpleList(data.tkd.sparring, 'Taekwondo', '🛡️'));
      if (data.tkd.basics.length) inner += sectionCard('Grundübungen', '👣', data.tkd.basics.length, simpleList(data.tkd.basics, 'Taekwondo', ''));
      if (data.tkd.note) inner += sectionCard('Notiz (TKD)', '📝', 1, '<div class="summaryBox" style="border-style:solid">' + escapeHtml(data.tkd.note) + '</div>');
      sections.push(sectionCard('Taekwondo', '🥋', tkdCount, inner));
    }

    let wcCount = data.wc.forms.length + data.wc.grundlagen.length + data.wc.armhand.length + data.wc.beine.length + data.wc.weitere.length + data.wc.weapon.length;
    if (wcCount > 0) {
      let innerW = '';
      if (data.wc.forms.length) innerW += sectionCard('Formen', '⚔️', data.wc.forms.length, listBlock(data.wc.forms, 'Wing Chun'));
      if (data.wc.grundlagen.length) innerW += sectionCard('Grundlagen', '🧱', data.wc.grundlagen.length, simpleList(data.wc.grundlagen, 'Wing Chun', '🧱'));
      if (data.wc.armhand.length) innerW += sectionCard('Arm- & Handtechniken', '🤲', data.wc.armhand.length, simpleList(data.wc.armhand, 'Wing Chun', '🤲'));
      if (data.wc.beine.length) innerW += sectionCard('Beintechniken', '👣', data.wc.beine.length, simpleList(data.wc.beine, 'Wing Chun', '👣'));
      if (data.wc.weitere.length) innerW += sectionCard('Weiteres', '🧩', data.wc.weitere.length, simpleList(data.wc.weitere, 'Wing Chun', '🧩'));
      if (data.wc.weapon.length) innerW += sectionCard('Weapon Self Defence', '🛡️', data.wc.weapon.length, simpleList(data.wc.weapon, 'Wing Chun', '🛡️'));
      if (data.wc.note) innerW += sectionCard('Notiz (WC)', '📝', 1, '<div class="summaryBox" style="border-style:solid">' + escapeHtml(data.wc.note) + '</div>');
      sections.push(sectionCard('Wing Chun', '🥋', wcCount, innerW));
    }

    let otherCount = data.other.kraft.length + data.other.boxen.length + data.other.sonstiges.length + data.other.kickboxen.length + data.other.animals.length;
    if (otherCount > 0) {
      let innerO = '';
      if (data.other.kraft.length) innerO += sectionCard('Krafttraining', '🏋️', data.other.kraft.length, simpleList(data.other.kraft, 'Weiteres', '🏋️'));
      if (data.other.boxen.length) innerO += sectionCard('Boxen/Drills', '🥊', data.other.boxen.length, simpleList(data.other.boxen, 'Weiteres', '🥊'));
      if (data.other.sonstiges.length) innerO += sectionCard('Sonstiges', '🧘', data.other.sonstiges.length, simpleList(data.other.sonstiges, 'Weiteres', '🧘'));
      if (data.other.kickboxen.length) innerO += sectionCard('Kickboxen', '🥊', data.other.kickboxen.length, simpleList(data.other.kickboxen, 'Weiteres', '🥊'));
      if (data.other.animals.length) innerO += sectionCard('Animal Movements', '🐾', data.other.animals.length, simpleList(data.other.animals, 'Weiteres', '🐾'));
      if (data.other.note) innerO += sectionCard('Notiz (Kraft)', '📝', 1, '<div class="summaryBox" style="border-style:solid">' + escapeHtml(data.other.note) + '</div>');
      sections.push(sectionCard('Kraft', '🏋️', otherCount, innerO));
    }

    if (!sections.length) {
      sections.push('<div class="summaryBox">Noch keine Übungen ausgewählt. Gehe zu TKD / Wing Chun / Kraft und wähle etwas aus.</div>');
    }

    let host = document.getElementById('train-sections');
    host.innerHTML = sections.join('');

    let done = ensureDoneKeys(doneKeys);
    Array.prototype.slice.call(host.querySelectorAll('.doneCb')).forEach(function (cb) {
      let key = cb.getAttribute('data-key');
      cb.checked = !!done[key]; let box = cb.closest('.summaryBox'); if (box) { box.classList.add('trainingItem'); box.classList.toggle('done', cb.checked); }
      cb.addEventListener('change', function () {
        done[key] = !!cb.checked;
        saveDoneMap(done);
        updateTrainingProgress(doneKeys, done); if (box) box.classList.toggle('done', !!cb.checked);
      });
    });

    updateTrainingProgress(doneKeys, done);
    document.getElementById('train-motivationText').textContent = pickTrainingMotivation();
  }

  function copyTrainingText() {
    let d = new Date();
    let data = collectTrainingItems();
    let lines = [];
    lines.push('Martial Repertoire 🥋 – Heutiges Training (' + prettyDateDE(d) + ')');
    lines.push('');

    function addBlock(title, blocks) {
      lines.push(title + ':');
      blocks.forEach(function (b) {
        lines.push('- ' + b.title);
        (b.details || []).forEach(function (dd) { lines.push(' • ' + dd); });
      });
      lines.push('');
    }
    function addSimple(title, arr) {
      lines.push(title + ':');
      arr.forEach(function (x) { lines.push('- ' + x.title); });
      lines.push('');
    }

    if (data.tkd.hyongs.length || data.tkd.combos.length || data.tkd.sparring.length || data.tkd.basics.length) {
      lines.push('Taekwondo:'); lines.push('');
      if (data.tkd.hyongs.length) addBlock('Hyongs', data.tkd.hyongs);
      if (data.tkd.combos.length) addSimple('Kombinationen', data.tkd.combos);
      if (data.tkd.sparring.length) addSimple('Einschrittkampf', data.tkd.sparring);
      if (data.tkd.basics.length) addSimple('Grundübungen', data.tkd.basics);
      if (data.tkd.note) { lines.push('Notiz:'); lines.push(data.tkd.note); lines.push(''); }
    }
    if (data.wc.forms.length || data.wc.grundlagen.length || data.wc.armhand.length || data.wc.beine.length || data.wc.weitere.length || data.wc.weapon.length) {
      lines.push('Wing Chun:'); lines.push('');
      if (data.wc.forms.length) addBlock('Formen', data.wc.forms);
      if (data.wc.grundlagen.length) addSimple('Grundlagen', data.wc.grundlagen);
      if (data.wc.armhand.length) addSimple('Arm- & Handtechniken', data.wc.armhand);
      if (data.wc.beine.length) addSimple('Beintechniken', data.wc.beine);
      if (data.wc.weitere.length) addSimple('Weiteres', data.wc.weitere);
      if (data.wc.weapon.length) addSimple('Weapon Self Defence', data.wc.weapon);
      if (data.wc.note) { lines.push('Notiz:'); lines.push(data.wc.note); lines.push(''); }
    }
    if (data.other.kraft.length || data.other.boxen.length || data.other.sonstiges.length || data.other.kickboxen.length || data.other.animals.length) {
      lines.push('Kraft:'); lines.push('');
      if (data.other.kraft.length) addSimple('Krafttraining', data.other.kraft);
      if (data.other.boxen.length) addSimple('Boxen/Drills', data.other.boxen);
      if (data.other.sonstiges.length) addSimple('Sonstiges', data.other.sonstiges);
      if (data.other.kickboxen.length) addSimple('Kickboxen', data.other.kickboxen);
      if (data.other.animals.length) addSimple('Animal Movements', data.other.animals);
      if (data.other.note) { lines.push('Notiz:'); lines.push(data.other.note); lines.push(''); }
    }

    let text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('📋 Training kopiert'); })['catch'](function () { toast('Kopieren nicht möglich'); console.log(text); });
    } else {
      try {
        let ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy');
        document.body.removeChild(ta);
        toast('📋 Training kopiert');
      } catch (e) { toast('Kopieren nicht möglich'); console.log(text); }
    }
  }

  // ========= Timer =========
  const _timer = { t: null, mode: 'work', remaining: 0, round: 0, paused: true, total: 0 };

  function fmt(s) {
    s = Math.max(0, Number(s) || 0);
    let m = Math.floor(s / 60), ss = s % 60;
    return String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }

  // ===== Timer Settings Helpers =====
  function timerGetWorkSec(){
    var v = parseInt((document.getElementById('timer-workSec') || {}).value || '60', 10);
    return clamp(isNaN(v) ? 60 : v, 1, 3600);
  }
  function timerGetRestSec(){
    var v = parseInt((document.getElementById('timer-restSec') || {}).value || '30', 10);
    return clamp(isNaN(v) ? 30 : v, 0, 3600);
  }
  function timerGetRounds(){
    var v = parseInt((document.getElementById('timer-rounds') || {}).value || '8', 10);
    return clamp(isNaN(v) ? 8 : v, 1, 200);
  }
  function timerGetVolume(){
    // Slider 0..100 (%), returns 0..1
    try {
      var el = document.getElementById('timer-volume');
      if (!el) return 0.25;
      var v = parseInt(el.value || '25', 10);
      v = isNaN(v) ? 25 : v;
      v = clamp(v, 0, 100);
      return v / 100;
    } catch(e){ return 0.25; }
  }
  function timerGetSoundMode(){
    try {
      var rText = document.getElementById('timer-mode-text');
      var rSignal = document.getElementById('timer-mode-signal');
      if (rText && rText.checked) return 'text';
      if (rSignal && rSignal.checked) return 'signal';
      return 'signal';
    } catch(e){ return 'signal'; }
  }
  function timerGetTtsWord(){
    try {
      var el = document.getElementById('timer-ttsWord');
      var v = (el && el.value) ? String(el.value) : 'Kick!';
      if (v === 'shadow') {
        var words = ['Kick!','Block!','Step!','Hit!'];
        return words[Math.floor(Math.random() * words.length)];
      }
      return v;
    } catch(e){ return 'Kick!'; }
  }


  // ===== Shadowboxing Silhouette =====
  var _shadowboxState = { enabled: false, kind: '', zone: '' };

  function timerIsShadowboxingEnabled(){
    try {
      var mode = timerGetSoundMode();
      var el = document.getElementById('timer-ttsWord');
      var v = (el && el.value) ? String(el.value) : '';
      return mode === 'text' && v === 'shadow';
    } catch(e){ return false; }
  }

  function shadowboxSupportedZones(word){
    if (word === 'Hit!') return ['oben', 'mitte', 'unten'];
    if (word === 'Kick!' || word === 'Block!') return ['oben', 'mitte', 'unten', 'bein'];
    return [];
  }

  function shadowboxCommandKind(word){
    if (word === 'Block!') return 'block';
    if (word === 'Hit!') return 'hit';
    if (word === 'Kick!') return 'kick';
    return '';
  }

  function shadowboxPickZone(word){
    var zones = shadowboxSupportedZones(word);
    if (!zones.length) return '';
    return zones[Math.floor(Math.random() * zones.length)];
  }

  function shadowboxRender(){
    try {
      var wrap = document.getElementById('shadowbox-silhouette-wrap');
      var marker = document.getElementById('shadowbox-targetMarker');
      if (!wrap || !marker) return;
      _shadowboxState.enabled = timerIsShadowboxingEnabled();
      wrap.classList.toggle('hidden', !_shadowboxState.enabled);
      wrap.setAttribute('aria-hidden', _shadowboxState.enabled ? 'false' : 'true');
      marker.className = 'shadowboxTargetMarker';
      if (!_shadowboxState.enabled || !_shadowboxState.kind || !_shadowboxState.zone) return;
      marker.classList.add('is-visible', 'sb-zone-' + _shadowboxState.zone, 'sb-kind-' + _shadowboxState.kind);
    } catch(e){}
  }

  function shadowboxClearMarker(){
    _shadowboxState.kind = '';
    _shadowboxState.zone = '';
    shadowboxRender();
  }

  function shadowboxApplyCommand(word){
    if (!timerIsShadowboxingEnabled()) {
      shadowboxClearMarker();
      return;
    }
    var kind = shadowboxCommandKind(word);
    if (!kind) {
      shadowboxClearMarker();
      return;
    }
    _shadowboxState.kind = kind;
    _shadowboxState.zone = shadowboxPickZone(word);
    shadowboxRender();
  }

  // ===== Timer Sounds (WebAudio, no files) =====
  var _timerSound = { ctx: null, master: null };

  function ensureAudio(){
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!_timerSound.ctx) {
        _timerSound.ctx = new Ctx();
        _timerSound.master = _timerSound.ctx.createGain();
        _timerSound.master.gain.value = timerGetVolume();
        _timerSound.master.connect(_timerSound.ctx.destination);
      } else {
        try { _timerSound.master.gain.value = timerGetVolume(); } catch(e){}
      }
      if (_timerSound.ctx.state === 'suspended') {
        _timerSound.ctx.resume()['catch'](function(){});
      }
      return _timerSound.ctx;
    } catch(e){ return null; }
  }

  function beep(freq, durMs, wave, amp){
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = wave || 'sine';
      o.frequency.value = freq || 880;
      var a = (typeof amp === 'number') ? amp : 0.35; // per-beep amplitude
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, a), ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (durMs/1000));
      o.connect(g);
      g.connect(_timerSound.master || ctx.destination);
      o.start();
      o.stop(ctx.currentTime + (durMs/1000) + 0.02);
    } catch(e){}
  }

  function playTimerSignal(kind){
    // Only in Signal mode
    if (timerGetSoundMode() !== 'signal') return;
    try {
      if (kind === 'round') { beep(880, 140, 'square', 0.35); return; }
      if (kind === 'pause_start') { beep(330, 120, 'sine', 0.30); beep(330, 120, 'sine', 0.30); return; }
      if (kind === 'pause_end') { beep(660, 120, 'sine', 0.30); beep(660, 120, 'sine', 0.30); return; }
      if (kind === 'finished') { beep(523.25, 900, 'sawtooth', 0.38); return; }
    } catch(e){}
  }

  function speakWord(word){
    // Plays MP3 from ./audio instead of SpeechSynthesis (more reliable on iPhone/PWA)
    try {
      var w = String(word || '').trim();
      if (!w) return;

      var map = {
        'Kick!': 'Kick!.mp3',
        'Hit!': 'Hit!.mp3',
        'Step!': 'Step!.mp3',
        'Block!': 'Block!.mp3',
        'Go!': 'Go!.mp3'
      };
      var file = map[w] || (w + '.mp3');

      // Support both raw and encoded URLs (because filenames contain '!')
      var rawSrc = 'audio/' + file;
      var encSrc = 'audio/' + file.replace('!', '%21');

      var a = null;
      a = _wordAudioCache[rawSrc] || _wordAudioCache[encSrc];
      if (!a) {
        a = new Audio(rawSrc);
        a.preload = 'auto';
        a.addEventListener('error', function(){
          try {
            // fallback to encoded path
            if (a.src.indexOf('%21') === -1) {
              a.src = encSrc;
              a.load();
              a.play()['catch'](function(){});
            }
          } catch(e2){}
        });
        _wordAudioCache[rawSrc] = a;
        _wordAudioCache[encSrc] = a;
      }

      // allow overlap by cloning if currently playing
      if (!a.paused && !a.ended) {
        var b = new Audio(a.src);
        b.volume = 1.0;
        b.play()['catch'](function(){});
        return;
      }

      a.currentTime = 0;
      a.volume = 1.0;
      var p = a.play();
      if (p && p['catch']) p['catch'](function(){});
    } catch(e){}
  }

  var _wordAudioCache = (typeof _wordAudioCache !== 'undefined' && _wordAudioCache) ? _wordAudioCache : {};

  function unlockWordAudio(){
    // iOS requires a user gesture before audio can autoplay from timer ticks
    try {
      if (unlockWordAudio._done) return;
      unlockWordAudio._done = true;
      var words = ['Kick!','Hit!','Step!','Block!','Go!'];
      words.forEach(function(w){
        try {
          var file = (w + '.mp3');
          var a = _wordAudioCache['audio/' + file] || new Audio('audio/' + file);
          a.preload = 'auto';
          a.muted = true;
          a.volume = 0;
          var pr = a.play();
          if (pr && pr.then) {
            pr.then(function(){
              setTimeout(function(){ try { a.pause(); a.currentTime = 0; a.muted = false; a.volume = 1.0; } catch(e2){} }, 50);
            })['catch'](function(){ try { a.muted = false; a.volume = 1.0; } catch(e3){} });
          }
          _wordAudioCache['audio/' + file] = a;
        } catch(e1){}
      });
    } catch(e){}
  }

  // ===== Visual Callout / Overlay =====
  function showTimerCallout(text){
    try {
      var t = String(text || '').trim();
      if (!t) return;
      var el = document.getElementById('timer-callout');
      if (!el) {
        el = document.createElement('div');
        el.id = 'timer-callout';
        el.setAttribute('aria-live', 'polite');
        el.style.position = 'fixed';
        el.style.left = '50%';
        el.style.top = '18%';
        el.style.transform = 'translateX(-50%)';
        el.style.zIndex = '99999';
        el.style.padding = '14px 18px';
        el.style.borderRadius = '18px';
        el.style.background = 'rgba(15,23,42,0.92)';
        el.style.color = '#fff';
        el.style.fontWeight = '900';
        el.style.fontSize = '28px';
        el.style.letterSpacing = '0.5px';
        el.style.boxShadow = '0 14px 40px rgba(0,0,0,0.25)';
        el.style.maxWidth = '86vw';
        el.style.textAlign = 'center';
        el.style.opacity = '0';
        el.style.transition = 'opacity 160ms ease, transform 160ms ease';
        document.body.appendChild(el);
      }
      el.textContent = t;
      el.style.opacity = '1';
      el.style.transform = 'translateX(-50%) scale(1.02)';
      clearTimeout(el._hideT);
      el._hideT = setTimeout(function(){
        try {
          el.style.opacity = '0';
          el.style.transform = 'translateX(-50%) scale(0.98)';
        } catch(e2){}
      }, 900);
    } catch(e){}
  }


  // Timer – Fortschrittsring (visuell)
  const _timerRing = { prog: null, C: 0 };
  function timerRingInit() {
    let prog = document.getElementById('timer-ringProgress');
    if (!prog) return;
    let r = Number(prog.getAttribute('r')) || 52;
    let C = 2 * Math.PI * r;
    _timerRing.prog = prog;
    _timerRing.C = C;
    prog.style.strokeDasharray = String(C);
    prog.style.strokeDashoffset = '0';
  }
  function timerRingSet(progress) {
    if (!_timerRing.prog) return;
    let p = Number(progress) || 0;
    if (p < 0) p = 0;
    if (p > 1) p = 1;
    _timerRing.prog.style.strokeDashoffset = String(_timerRing.C * (1 - p));
  }

  function timerLoad() { return safeParseJSON(localStorage.getItem(TIMER_KEY) || '{}', {}); }

  function timerSave() {
    try {
      localStorage.setItem(TIMER_KEY, JSON.stringify({
        work: Number((document.getElementById('timer-workSec') || {}).value),
        rest: Number((document.getElementById('timer-restSec') || {}).value),
        rounds: Number((document.getElementById('timer-rounds') || {}).value),
        volume: timerGetVolume(),
        soundMode: timerGetSoundMode(),
        ttsWord: (document.getElementById('timer-ttsWord') || {}).value || 'Kick!'
      }));
    } catch (e) { }
    updateStartTiles();
  }

  function timerUpdate() {
    document.getElementById('timer-display').textContent = fmt(_timer.remaining);
    document.getElementById('timer-phase').textContent = _timer.t ? (_timer.mode === 'work' ? 'WORK' : 'PAUSE') : '-';
    let rounds = timerGetRounds();
    document.getElementById('timer-round').textContent = (_timer.t ? (_timer.round + 1) : 0) + ' / ' + rounds;

    let total = Number(_timer.total) || 0;
    let rem = Number(_timer.remaining) || 0;
    if (!total) {
      total = timerGetWorkSec();
      rem = Number(_timer.remaining) || total;
    }
    timerRingSet(total > 0 ? (rem / total) : 0);
  }

  function timerStopInternal() {
    if (_timer.t) { clearInterval(_timer.t); _timer.t = null; }
    _timer.paused = true;
    shadowboxClearMarker();
    timerUpdate();
  }

  // Round completion:
  // - If restSec > 0, a round completes when PAUSE ends (work + pause)
  // - If restSec == 0, a round completes when WORK ends
  function timerTick() {
    timerUpdate();

    if (_timer.remaining <= 0) {
      var restSec = timerGetRestSec();
      var rounds = timerGetRounds();

      if (_timer.mode === 'work') {
        if (restSec > 0) {
          // Work -> Pause
          _timer.mode = 'rest';
          playTimerSignal('pause_start');
          _timer.remaining = restSec;
          _timer.total = _timer.remaining;
        } else {
          // Pause=0: round completes at end of work
          _timer.round++;
          if (timerGetSoundMode() === 'text') { var __w = timerGetTtsWord(); shadowboxApplyCommand(__w); showTimerCallout(__w); speakWord(__w); } else { shadowboxClearMarker(); playTimerSignal('round'); }
          if (_timer.round >= rounds) {
            timerStopInternal();
            playTimerSignal('finished');
            toast('⏱️ Timer fertig – stark!');
            return;
          }
          _timer.mode = 'work';
          _timer.remaining = timerGetWorkSec();
          _timer.total = _timer.remaining;
        }
      } else {
        // Pause finished -> round completes
        _timer.round++;
        playTimerSignal('pause_end');
        if (timerGetSoundMode() === 'text') { var __w = timerGetTtsWord(); shadowboxApplyCommand(__w); showTimerCallout(__w); speakWord(__w); } else { shadowboxClearMarker(); playTimerSignal('round'); }

        if (_timer.round >= rounds) {
          timerStopInternal();
          playTimerSignal('finished');
          toast('⏱️ Timer fertig – stark!');
          return;
        }
        _timer.mode = 'work';
        _timer.remaining = timerGetWorkSec();
        _timer.total = _timer.remaining;
      }

      timerUpdate();
    }

    _timer.remaining--;
  }

  function timerStart() {
    timerSave();
    shadowboxRender();
    if (timerGetSoundMode && timerGetSoundMode() === 'text') unlockWordAudio();
    // Unlock audio/tts on user gesture
    ensureAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch(e){}

    if (_timer.t) return;

    if (_timer.paused && _timer.remaining <= 0) {
      _timer.mode = 'work';
      _timer.round = 0;
      _timer.remaining = timerGetWorkSec();
      _timer.total = _timer.remaining;
    }

    _timer.paused = false;
    _timer.t = setInterval(timerTick, 1000);
    timerUpdate();
  }

  function timerPause() {
    if (!_timer.t) return;
    ensureAudio();

    clearInterval(_timer.t);
    _timer.t = null;
    _timer.paused = true;
    shadowboxClearMarker();
    timerUpdate();
  }

  function timerReset() {
    timerStopInternal();
    _timer.mode = 'work';
    _timer.round = 0;
    _timer.remaining = timerGetWorkSec();
    _timer.total = _timer.remaining;
    timerUpdate();
  }

  function timerInit() {
    let conf = timerLoad();
    if (typeof conf.work === 'number') document.getElementById('timer-workSec').value = conf.work;
    if (typeof conf.rest === 'number') document.getElementById('timer-restSec').value = conf.rest;
    if (typeof conf.rounds === 'number') document.getElementById('timer-rounds').value = conf.rounds;

    // Volume UI
    var volEl = document.getElementById('timer-volume');
    var volValEl = document.getElementById('timer-volumeVal');
    if (volEl) {
      var vv = (typeof conf.volume === 'number') ? conf.volume : timerGetVolume();
      vv = isNaN(vv) ? 0.25 : vv;
      vv = Math.max(0, Math.min(1, vv));
      volEl.value = String(Math.round(vv * 100));
      if (volValEl) volValEl.textContent = String(Math.round(vv * 100)) + '%';

      var updVol = function(){
        var v = parseInt(volEl.value || '25', 10);
        if (isNaN(v)) v = 25;
        v = clamp(v, 0, 100);
        volEl.value = String(v);
        if (volValEl) volValEl.textContent = String(v) + '%';
        try { if (_timerSound.master) _timerSound.master.gain.value = v/100; } catch(e){}
        timerSave();
      };
      volEl.addEventListener('input', updVol);
      volEl.addEventListener('change', updVol);
      updVol();
    }

    // Sound/Text mode UI
    var mSig = document.getElementById('timer-mode-signal');
    var mTxt = document.getElementById('timer-mode-text');
    var ttsWrap = document.getElementById('timer-ttsWrap');
    var ttsSel = document.getElementById('timer-ttsWord');
    if (mSig && mTxt) {
      var sm = (typeof conf.soundMode === 'string') ? conf.soundMode : 'signal';
      sm = (sm === 'text') ? 'text' : 'signal';
      mSig.checked = (sm === 'signal');
      mTxt.checked = (sm === 'text');
    }
    if (ttsSel && typeof conf.ttsWord === 'string') {
      ttsSel.value = conf.ttsWord;
    }

    var applyModeUi = function(){
      var mode = timerGetSoundMode();
      if (ttsWrap) ttsWrap.style.display = (mode === 'text') ? '' : 'none';
      var volWrap = document.getElementById('timer-volWrap');
      if (volWrap) volWrap.style.display = (mode === 'signal') ? '' : 'none';
      if (mode !== 'text') shadowboxClearMarker(); else shadowboxRender();
      timerSave();
    };

    if (mSig) mSig.addEventListener('change', applyModeUi);
    if (mTxt) mTxt.addEventListener('change', applyModeUi);
    if (ttsSel) ttsSel.addEventListener('change', function(){ shadowboxClearMarker(); timerSave(); });
    applyModeUi();

    document.getElementById('timer-start').addEventListener('click', timerStart);
    document.getElementById('timer-pause').addEventListener('click', timerPause);
    document.getElementById('timer-reset').addEventListener('click', timerReset);

    ['timer-workSec', 'timer-restSec', 'timer-rounds'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', function () {
        if (id === 'timer-workSec') this.value = String(clamp(parseInt(this.value || '60', 10), 1, 3600));
        if (id === 'timer-restSec') this.value = String(clamp(parseInt(this.value || '30', 10), 0, 3600));
        if (id === 'timer-rounds') this.value = String(clamp(parseInt(this.value || '8', 10), 1, 200));
        timerSave();
        if (!_timer.t) {
          _timer.remaining = timerGetWorkSec();
          _timer.total = _timer.remaining;
          timerUpdate();
        }
      });
    });

    _timer.remaining = timerGetWorkSec();
    _timer.total = _timer.remaining;
    timerRingInit();
    shadowboxRender();
    timerUpdate();
  }


  // ========= Reset =========
  function resetAll() {
    state = makeInitialState();
    save();
    saveDoneMap({});
    rerenderAll();
    toast('↺ Alles zurückgesetzt');
    if (currentView === 'training') renderTraining();
  }

  // ========= Global term click delegation =========
  document.addEventListener('click', function (e) {
    let t = e.target;
    if (!t) return;
    let btn = t.closest ? t.closest('.js-term') : null;
    if (!btn) return;
    e.stopPropagation();
    let term = btn.getAttribute('data-term') || btn.textContent;
    let ctx = btn.getAttribute('data-ctx') || '';
    openGlossary(term, ctx);
  }, true);

  // ========= Init =========
  let state = safeLoad();

  document.getElementById('train-copyBtn').addEventListener('click', copyTrainingText);
  document.getElementById('train-motivationBtn').addEventListener('click', function () {
    let m = pickTrainingMotivation();
    document.getElementById('train-motivationText').textContent = m;
    toast('💪 ' + m);
  });
  document.getElementById('train-newMotivationBtn').addEventListener('click', function () {
    let m = pickTrainingMotivation();
    document.getElementById('train-motivationText').textContent = m;
    toast('✨ ' + m);
  });
  document.getElementById('train-resetDoneBtn').addEventListener('click', function () {
    let host = document.getElementById('train-sections');
    let keys = Array.prototype.slice.call(host.querySelectorAll('.doneCb')).map(function (cb) { return cb.getAttribute('data-key'); });
    let done = getDoneMap();
    keys.forEach(function (k) { done[k] = false; });
    saveDoneMap(done);
    Array.prototype.slice.call(host.querySelectorAll('.doneCb')).forEach(function (cb) { cb.checked = false; });
    updateTrainingProgress(keys, done);
    toast('↺ Fortschritt zurückgesetzt');
  });

  document.getElementById('resetAllBtn').addEventListener('click', resetAll);

  // Prefill glossary so every term has an entry
  (function prefillGlossary() {
    HYONGS.forEach(function (h) { ensureGlossary(h.id + ' ' + h.name, 'Taekwondo'); ensureGlossary(h.name, 'Taekwondo'); });
    COMBOS.forEach(function (c) { ensureGlossary(c, 'Taekwondo'); });
    SPARRING.forEach(function (s) { ensureGlossary(s, 'Taekwondo'); });
    Object.keys(BASICS).forEach(function (k) { BASICS[k].forEach(function (i) { ensureGlossary(i, 'Taekwondo'); }); });

    FORMS.forEach(function (f) {
      ensureGlossary(f.id + ' ' + f.name, 'Wing Chun');
      ensureGlossary(f.name, 'Wing Chun');
      ensureGlossary(f.id + ' ' + f.name + ' (' + f.code + ')', 'Wing Chun');
    });
    GRUNDLAGEN.forEach(function (x) { ensureGlossary(x.t, 'Wing Chun'); });
    ARM_HAND.forEach(function (x) { ensureGlossary(x.t, 'Wing Chun'); });
    BEINE.forEach(function (x) { ensureGlossary(x.t, 'Wing Chun'); });
    WEITERE_HAND.forEach(function (x) { ensureGlossary(x.t, 'Wing Chun'); });
    WEAPON.forEach(function (x) { ensureGlossary(x.t, 'Wing Chun'); });

    OTHER_KRAFT.forEach(function (x) { ensureGlossary(x.t, 'Weiteres'); });
    OTHER_BOXEN.forEach(function (x) { ensureGlossary(x.t, 'Weiteres'); });
    OTHER_SONST.forEach(function (x) { ensureGlossary(x.t, 'Weiteres'); });
    OTHER_KICKBOXEN.forEach(function (x) { ensureGlossary(x.t, 'Weiteres'); });
    OTHER_ANIMALS.forEach(function (x) { ensureGlossary(x.t, 'Weiteres'); });
  })();

  function rerenderAll() {
    tkdRenderHyongs('');
    tkdRenderCombos('');
    tkdRenderIlbo();
    tkdRenderBasics('');
    window.tkdRenderGlossar('');

    wcRenderForms('');
    wcRenderCheckboxList('wc-grundlagenList', 'wc-grundlagenEmpty', GRUNDLAGEN, state.wc.grundlagen, '', '🧱', 'Grundlagen');
    wcRenderCheckboxList('wc-armhandList', 'wc-armhandEmpty', ARM_HAND, state.wc.armhand, '', '🤲', 'Technik');
    wcRenderCheckboxList('wc-beineList', 'wc-beineEmpty', BEINE, state.wc.beine, '', '👣', 'Bein');
    wcRenderCheckboxList('wc-weitereList', 'wc-weitereEmpty', WEITERE_HAND, state.wc.weitere, '', '🧩', 'Hand');
    wcRenderCheckboxList('wc-weaponList', 'wc-weaponEmpty', WEAPON, state.wc.weapon, '', '🛡️', 'Weapon');

    otherRenderList('other-kraftList', 'other-kraftEmpty', OTHER_KRAFT, state.other.kraft, '', '🏋️', 'Kraft');
    otherRenderList('other-boxenList', 'other-boxenEmpty', OTHER_BOXEN, state.other.boxen, '', '🥊', 'Boxen');
    otherRenderList('other-sonstList', 'other-sonstEmpty', OTHER_SONST, state.other.sonstiges, '', '🧘', 'Sonstiges');
    otherRenderList('other-kickboxenList', 'other-kickboxenEmpty', OTHER_KICKBOXEN, state.other.kickboxen, '', '🥊', 'Kickboxen');
    otherRenderList('other-animalsList', 'other-animalsEmpty', OTHER_ANIMALS, state.other.animals, '', '🐾', 'Animal');

    document.getElementById('train-dateNow').textContent = prettyDateDE(new Date());
    setBadge();
  }

  initNavMenu();
  quizInit();
  // Timer init
  timerInit();

  // First render
  rerenderAll();
  showView('start');
  setBadge();
  updateGhSyncUI();
  if (ghSyncConfig.token && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
    ghSyncPull({ silent: true, pushIfLocalNewer: false });
  }
  // ========= PWA: Service Worker Registrierung =========
  if ((location.protocol === 'http:' || location.protocol === 'https:') && 'serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js')['catch'](function (err) {
        console.warn('Service Worker Registrierung fehlgeschlagen:', err);
      });
    });
  }


})();
