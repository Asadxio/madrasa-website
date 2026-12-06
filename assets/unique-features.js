/* ============================================================
   MADARSA TUS SALIKAT LIL BANAT — 12 UNIQUE FEATURES SCRIPT
   Scoped initializers: only runs widgets present on current page
   ============================================================ */
(function () {
  'use strict';

  var REDUCED_MOTION = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  function pulse(ms) {
    try {
      if (navigator && typeof navigator.vibrate === 'function' && !REDUCED_MOTION()) {
        navigator.vibrate(ms || 12);
      }
    } catch (e) {}
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── 1. LIVE "PARDA SHIELD" CLASSROOM SIMULATOR ──────────────────────────── */
  function initPardaShield() {
    document.querySelectorAll('.mslb-parda-sim').forEach(function (box) {
      var btn = box.querySelector('.mslb-parda-toggle');
      var status = box.querySelector('.mslb-parda-status');
      if (!btn || box.dataset.bound) return;
      box.dataset.bound = '1';

      btn.addEventListener('click', function () {
        var shielded = box.classList.toggle('is-shielded');
        btn.setAttribute('aria-pressed', shielded ? 'true' : 'false');
        btn.textContent = shielded ? '🔒 Camera Locked (Parda Active)' : '👁 Preview Camera-Off Lock';
        if (status) {
          status.textContent = shielded
            ? 'Student Camera: Hardware-Off • Mic + Live Kitaab Screen Only'
            : 'Click to engage Girls-Only Parda Shield shutter';
        }
        pulse(14);
      });
    });
  }

  /* ── 2. DUAL-PERSPECTIVE ADMISSIONS SWITCH (STUDENT VS PARENT/WALI) ─────── */
  function initPerspectiveSwitch() {
    document.querySelectorAll('.mslb-perspective-box').forEach(function (box) {
      if (box.dataset.bound) return;
      box.dataset.bound = '1';
      var btns = box.querySelectorAll('.mslb-perspective-btn');
      var panes = box.querySelectorAll('.mslb-perspective-pane');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-pane');
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panes.forEach(function (p) {
            p.classList.toggle('is-active', p.getAttribute('data-pane') === target);
          });
          pulse(10);
        });
      });
    });
  }

  /* ── 7. CARVED WOODEN KITAAB SHELF (DARSE NIZAMI LEVEL 1–5) ─────────────── */
  function initKitabShelf() {
    var BOOKS = {
      '1': {
        level: 'Rabiya — Level 1 of 5',
        title: 'Foundational Deeniyat & Adab',
        teacher: 'Ustadha Salika Sumra Fatma',
        timing: 'Weekdays • 6:30 PM – 7:30 PM IST (Sun Off)',
        fee: '₹500 / month',
        summary: 'Essential aqeedah, daily masail, basic tajweed habits, and foundational Islamic character for beginners.',
        href: '/courses/rabiya-alimah-foundation/'
      },
      '2': {
        level: 'Ula — Level 2 of 5',
        title: 'Elementary Arabic & Fiqh Foundations',
        teacher: 'Ustadha Afnaz Razviya',
        timing: 'Mon–Thu • 3:00 PM – 4:00 PM IST',
        fee: '₹500 / month',
        summary: 'Introductory Arabic grammar (Sarf-o-Nahw), basic Fiqh texts, and Quranic vocabulary building.',
        href: '/courses/ula-alimah-year-1/'
      },
      '3': {
        level: 'Aidadiya — Level 3 of 5',
        title: 'Intermediate Arabic & Classical Texts',
        teacher: 'Ustadha Anjum Razviya',
        timing: 'Mon–Thu • 4:00 PM – 5:00 PM IST',
        fee: '₹500 / month',
        summary: 'Structured classical grammar mastery, Hanafi Fiqh primers, and guided reading of Arabic prose.',
        href: '/courses/aidadiya-alimah-year-2/'
      },
      '4': {
        level: 'Salisa — Level 4 of 5',
        title: 'Upper Intermediate Fiqh, Tafseer & Hadith',
        teacher: 'Ustadha Afnaz Razviya',
        timing: 'Mon–Thu • 5:00 PM – 6:00 PM IST',
        fee: '₹500 / month',
        summary: 'Deeper study of Quranic Tafseer, Usool-e-Hadith, and practical Hanafi jurisprudence for sisters.',
        href: '/courses/salisa-alimah-year-3/'
      },
      '5': {
        level: 'Khamsa — Level 5 of 5 (Sanad)',
        title: 'Senior Graduation & Darse Nizami Sanad',
        teacher: 'Ustadha Salika Sumra Fatma',
        timing: 'Sat–Sun • 6:00 PM – 7:30 PM IST',
        fee: '₹500 / month',
        summary: 'Advanced Sihah Sittah Hadith readings, Tafseer synthesis, and completion toward the Aalimah Sanad.',
        href: '/courses/khamsa-alimah-year-4-sanad/'
      }
    };

    document.querySelectorAll('.mslb-kitab-shelf-wrap').forEach(function (wrap) {
      if (wrap.dataset.bound) return;
      wrap.dataset.bound = '1';
      var spines = wrap.querySelectorAll('.mslb-kitab-spine');
      var drawer = wrap.querySelector('.mslb-kitab-drawer');

      function selectBook(id) {
        var info = BOOKS[id] || BOOKS['1'];
        spines.forEach(function (sp) {
          var active = sp.getAttribute('data-level') === String(id);
          sp.classList.toggle('is-open', active);
          sp.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (drawer) {
          drawer.innerHTML =
            '<div style="flex:1;min-width:220px;">' +
              '<small style="color:#7A580A;font-weight:800;letter-spacing:0.04em;">' + escapeHtml(info.level) + '</small>' +
              '<h3 style="margin:4px 0 6px;font-size:1.05rem;">' + escapeHtml(info.title) + '</h3>' +
              '<p style="margin:0 0 6px;font-size:0.86rem;opacity:0.92;">' + escapeHtml(info.summary) + '</p>' +
              '<p style="margin:0;font-size:0.82rem;"><strong>Ustadha:</strong> ' + escapeHtml(info.teacher) + ' • <strong>Timing:</strong> ' + escapeHtml(info.timing) + ' • <strong>Fee:</strong> ' + escapeHtml(info.fee) + '</p>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a href="' + escapeHtml(info.href) + '" style="background:#0B3D2E;color:#FAF7F1;padding:8px 14px;border-radius:999px;text-decoration:none;font-size:0.82rem;font-weight:700;">View Full Syllabus →</a>' +
            '</div>';
        }
      }

      spines.forEach(function (sp) {
        sp.addEventListener('click', function () {
          selectBook(sp.getAttribute('data-level'));
          pulse(10);
        });
      });
      selectBook('1');
    });
  }

  /* ── 8. GOLDEN ASTROLABE / SUN-MOON TIMEZONE DIAL ───────────────────────── */
  function initAstrolabeDial() {
    var sel = document.getElementById('tzSelect');
    var card = document.querySelector('.mslb-astrolabe-card');
    if (!sel || !card || card.dataset.bound) return;
    card.dataset.bound = '1';

    var hand = card.querySelector('.mslb-astrolabe-hand');
    var label = card.querySelector('.mslb-astrolabe-text');

    var NOTES = {
      '0': { deg: 20, msg: 'India Standard Time (IST): Base live schedule active across all 12 courses.' },
      '-2.5': { deg: -38, msg: 'Makkah / Dubai (AST/GST): Evening 6:30 PM IST classes fall comfortably in late Afternoon (4:00 PM / 5:00 PM).' },
      '-5.5': { deg: -105, msg: 'United Kingdom (GMT): Afternoon & evening IST slots shift to Morning / Midday UK hours — ideal alongside school.' },
      '-10.5': { deg: -165, msg: 'US East Coast (EST): Evening 6:30 PM IST classes fall around 8:00 AM EST morning time.' }
    };

    function syncDial() {
      var val = String(sel.value || '0');
      var entry = NOTES[val] || { deg: Math.round(parseFloat(val || 0) * 15), msg: 'Regional offset applied to course timings below.' };
      if (hand) hand.style.transform = 'rotate(' + entry.deg + 'deg)';
      if (label) label.textContent = entry.msg;
    }

    sel.addEventListener('change', syncDial);
    syncDial();
  }

  /* ── 6. TAJWEED MAKHRAJ SOUND LAB (QIRAT COURSE PAGE) ───────────────────── */
  function initMakhrajLab() {
    var DATA = {
      qaf: { zone: 'mkZoneTongue', region: 'Deep Tongue (Aqsa al-Lisaan)', pair: 'ق vs ک', tip: 'Qaf (ق) originates from the deepest root of the tongue touching the soft palate, giving a full heavy resonance unlike lighter Kaf (ک).' },
      ha: { zone: 'mkZoneThroat', region: 'Middle Throat (Wasat al-Halq)', pair: 'ح vs ہ', tip: 'Haa (ح) flows smoothly from the middle throat without harsh friction, distinct from deep-chest Haa (ہ).' },
      ayn: { zone: 'mkZoneThroat', region: 'Middle Throat (Wasat al-Halq)', pair: 'ع vs أ', tip: 'Ayn (ع) articulates clearly from the middle throat with balanced resonance rather than a sudden glottal stop.' },
      sad: { zone: 'mkZoneTongue', region: 'Tongue Tip & Lower Plates (Isti‘laa)', pair: 'ص vs س', tip: 'Saad (ص) raises the back of the tongue (Tafkheem) for fullness while Seen (س) remains flat and light.' },
      dad: { zone: 'mkZoneTongue', region: 'Tongue Edge & Upper Molars (Haafat al-Lisaan)', pair: 'ض vs د', tip: 'Daad (ض) presses either or both sides of the tongue gently against the upper molars — practiced directly with Ustadha supervision.' },
      ba: { zone: 'mkZoneLips', region: 'Both Lips (Shafataan)', pair: 'ب / م / و / ف', tip: 'Labial letters articulate cleanly using controlled lip closure (ب, م), rounding (و), or upper teeth onto lower lip (ف).' }
    };

    document.querySelectorAll('.mslb-makhraj-lab').forEach(function (lab) {
      if (lab.dataset.bound) return;
      lab.dataset.bound = '1';
      var btns = lab.querySelectorAll('.mslb-makhraj-btn');
      var regionEl = lab.querySelector('.mslb-mk-region');
      var pairEl = lab.querySelector('.mslb-mk-pair');
      var tipEl = lab.querySelector('.mslb-mk-tip');

      function select(key) {
        var info = DATA[key] || DATA.qaf;
        btns.forEach(function (b) {
          var on = b.getAttribute('data-mk') === key;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        lab.querySelectorAll('.mslb-makhraj-zone').forEach(function (z) {
          z.classList.toggle('is-lit', z.id === info.zone);
        });
        if (regionEl) regionEl.textContent = info.region;
        if (pairEl) pairEl.textContent = info.pair;
        if (tipEl) tipEl.textContent = info.tip;
      }

      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          select(b.getAttribute('data-mk'));
          pulse(10);
        });
      });
      select('qaf');
    });
  }

  /* ── 3. BEAD-BY-BEAD SILK TASBEEH RING + #4 REHAL/BOOKMARK + #5 HIFZ PEEK ── */
  function initSpiritualCompanions() {
    var duaCards = document.querySelectorAll('.dua-card, .wazifa-item');
    if (!duaCards.length) return;

    var isTosha = !!document.querySelector('.wazifa-item');
    var pageKey = isTosha ? 'mslb_bookmark_tosha' : 'mslb_bookmark_duas';

    // Toolbar above first container
    var anchor = duaCards[0].parentElement;
    if (anchor && !document.getElementById('mslbStudyToolbar')) {
      var bar = document.createElement('div');
      bar.id = 'mslbStudyToolbar';
      bar.className = 'mslb-study-toolbar';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Kitaab Reading & Hifz Modes');
      bar.innerHTML =
        '<button type="button" class="mslb-tool-pill" id="mslbRehalToggle" aria-pressed="false">📖 Open Rehal Study Mode</button>' +
        '<button type="button" class="mslb-tool-pill" id="mslbHifzToggle" aria-pressed="false">👁 Hifz Memory Peek</button>' +
        '<button type="button" class="mslb-tool-pill" id="mslbJumpBookmark">🔖 Jump to Saved Ribbon</button>';
      anchor.insertBefore(bar, duaCards[0]);

      document.getElementById('mslbRehalToggle').addEventListener('click', function () {
        var on = document.body.classList.toggle('mslb-rehal-mode');
        this.classList.toggle('is-active', on);
        this.setAttribute('aria-pressed', on ? 'true' : 'false');
        pulse(10);
      });

      document.getElementById('mslbHifzToggle').addEventListener('click', function () {
        var on = document.body.classList.toggle('mslb-hifz-blur');
        this.classList.toggle('is-active', on);
        this.setAttribute('aria-pressed', on ? 'true' : 'false');
        this.textContent = on ? '👁 Hifz Blur Active (Tap Arabic to Peek)' : '👁 Hifz Memory Peek';
        pulse(10);
      });

      document.getElementById('mslbJumpBookmark').addEventListener('click', function () {
        var savedIdx = null;
        try { savedIdx = localStorage.getItem(pageKey); } catch (e) {}
        if (savedIdx !== null && duaCards[parseInt(savedIdx, 10)]) {
          duaCards[parseInt(savedIdx, 10)].scrollIntoView({ behavior: REDUCED_MOTION() ? 'auto' : 'smooth', block: 'center' });
        } else {
          duaCards[0].scrollIntoView({ behavior: REDUCED_MOTION() ? 'auto' : 'smooth', block: 'center' });
        }
      });
    }

    var savedBm = null;
    try { savedBm = localStorage.getItem(pageKey); } catch (e) {}

    duaCards.forEach(function (card, idx) {
      // Hifz tap peek on Arabic blocks
      card.querySelectorAll('.arabic-text, .wazifa-arabic').forEach(function (arEl) {
        if (!arEl.dataset.peekBound) {
          arEl.dataset.peekBound = '1';
          arEl.addEventListener('click', function () {
            if (document.body.classList.contains('mslb-hifz-blur')) {
              arEl.classList.toggle('is-peeked');
            }
          });
        }
      });

      // Ribbon Bookmark button
      var metaRow = card.querySelector('.dua-header, .wazifa-meta');
      if (metaRow && !card.querySelector('.mslb-ribbon-btn')) {
        var bmBtn = document.createElement('button');
        bmBtn.type = 'button';
        bmBtn.className = 'mslb-ribbon-btn' + (String(idx) === savedBm ? ' is-saved' : '');
        bmBtn.textContent = String(idx) === savedBm ? '🔖 Bookmarked Here' : '🔖 Ribbon Bookmark';
        bmBtn.addEventListener('click', function () {
          try { localStorage.setItem(pageKey, String(idx)); } catch (e) {}
          document.querySelectorAll('.mslb-ribbon-btn').forEach(function (b) {
            b.classList.remove('is-saved');
            b.textContent = '🔖 Ribbon Bookmark';
          });
          bmBtn.classList.add('is-saved');
          bmBtn.textContent = '🔖 Bookmarked Here';
          pulse(12);
        });
        metaRow.appendChild(bmBtn);
      }

      // Silk Tasbeeh Bead Ring synced with existing .tasbeeh-btn or .cnt-val counter
      var countSpan = card.querySelector('.tasbeeh-count, .cnt-val');
      var triggerBtn = card.querySelector('.tasbeeh-btn, button[onclick*="tapCount"]');
      if (countSpan && triggerBtn && !card.querySelector('.mslb-tasbeeh-ring')) {
        var beadCount = 7;
        var ring = document.createElement('div');
        ring.className = 'mslb-tasbeeh-ring';
        ring.setAttribute('aria-hidden', 'true');
        var beadsHtml = '';
        for (var i = 0; i < beadCount; i++) beadsHtml += '<span class="mslb-tasbeeh-bead"></span>';
        beadsHtml += '<span class="mslb-tasbeeh-imam" title="Milestone Imam Bead"></span>';
        ring.innerHTML = beadsHtml;
        triggerBtn.parentNode.appendChild(ring);

        function syncBeads() {
          var parts = countSpan.textContent.split('/');
          var cur = parseInt((parts[0] || '0').trim(), 10) || 0;
          var tot = parseInt((parts[1] || '1').trim(), 10) || 1;
          var lit = cur >= tot ? beadCount : Math.floor((cur / tot) * beadCount);
          if (cur > 0 && lit === 0) lit = 1;
          ring.querySelectorAll('.mslb-tasbeeh-bead').forEach(function (b, bIdx) {
            b.classList.toggle('is-passed', bIdx < lit);
          });
          ring.classList.toggle('is-complete', cur >= tot && cur > 0);
        }

        triggerBtn.addEventListener('click', function () {
          requestAnimationFrame(syncBeads);
          pulse(8);
        });
        syncBeads();
      }
    });
  }

  /* ── 9. GOLDEN TARAZU BALANCE SCALE (ZAKAT CALCULATOR) ──────────────────── */
  function initTarazuScale() {
    var netEl = document.getElementById('sumNetWealth');
    var statusEl = document.getElementById('nisabStatusText');
    var beam = document.getElementById('mslbTarazuBeam');
    var caption = document.getElementById('mslbTarazuCaption');
    if (!netEl || !statusEl || !beam) return;

    function updateScale() {
      var txt = statusEl.textContent || '';
      var dueEl = document.getElementById('zakatDueAmount');
      var dueText = dueEl ? dueEl.textContent : '';
      if (/FARD|واجب/i.test(txt)) {
        beam.style.transform = 'rotate(0deg)';
        if (caption) caption.textContent = 'Balanced at Nisab • Zakat Wajib (' + dueText + ')';
      } else if (/Below/i.test(txt)) {
        beam.style.transform = 'rotate(-10deg)';
        if (caption) caption.textContent = 'Below Nisab Threshold • No Zakat Due';
      } else {
        beam.style.transform = 'rotate(-14deg)';
        if (caption) caption.textContent = 'Enter gold, silver or cash to weigh against Nisab';
      }
    }

    var mo = new MutationObserver(updateScale);
    mo.observe(statusEl, { childList: true, characterData: true, subtree: true });
    mo.observe(netEl, { childList: true, characterData: true, subtree: true });
    updateScale();
  }

  /* ── 10. WUDU & GHUSL WATER-RIPPLE CHECKER (TAHARAH GUIDE) ─────────────── */
  function initTaharahRippleChecker() {
    var fardCards = document.querySelectorAll('.fard-card');
    if (!fardCards.length) return;

    var grid = document.querySelector('.fard-grid');
    if (grid && !document.getElementById('mslbTaharahBar')) {
      var bar = document.createElement('div');
      bar.id = 'mslbTaharahBar';
      bar.className = 'mslb-taharah-bar';
      bar.innerHTML =
        '<span><strong>Ghusl Faraidh Practice Check:</strong> Tap each compulsory act to verify understanding</span>' +
        '<span id="mslbTaharahCount" style="font-weight:800;color:#0B3D2E;">0 / ' + fardCards.length + ' Checked</span>';
      grid.parentNode.insertBefore(bar, grid);
    }

    function refreshCount() {
      var done = document.querySelectorAll('.fard-card.is-rippled').length;
      var cEl = document.getElementById('mslbTaharahCount');
      if (cEl) {
        cEl.textContent = done + ' / ' + fardCards.length + (done === fardCards.length ? ' All 3 Faraidh Verified ✓' : ' Checked');
      }
    }

    fardCards.forEach(function (card) {
      if (card.querySelector('.mslb-ripple-dot')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mslb-ripple-dot';
      btn.textContent = '💧 Mark Fard Understood';
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        var on = card.classList.toggle('is-rippled');
        btn.classList.toggle('is-checked', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? '✓ Verified Step' : '💧 Mark Fard Understood';
        refreshCount();
        pulse(12);
      });
      card.appendChild(btn);
    });
  }

  /* ── 12. MY STUDY POCKET (CLIP & EXPORT ACROSS GUIDES) ──────────────────── */
  function initStudyPocket() {
    var clipTargets = document.querySelectorAll('.dua-card, .wazifa-item, .fard-card, .guide-card');
    if (!clipTargets.length) return;

    var STORAGE_KEY = 'mslb_study_pocket_v1';
    function loadItems() {
      try {
        var parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) { return []; }
    }
    function saveItems(list) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
    }

    if (!document.getElementById('mslbPocketFab')) {
      var fab = document.createElement('button');
      fab.id = 'mslbPocketFab';
      fab.type = 'button';
      fab.className = 'mslb-pocket-fab';
      fab.setAttribute('aria-label', 'Open My Study Pocket saved notes');
      document.body.appendChild(fab);

      var drawer = document.createElement('div');
      drawer.id = 'mslbPocketDrawer';
      drawer.className = 'mslb-pocket-drawer';
      drawer.setAttribute('role', 'dialog');
      drawer.setAttribute('aria-modal', 'true');
      drawer.setAttribute('aria-label', 'My Study Pocket');
      drawer.innerHTML =
        '<div class="mslb-pocket-panel">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
            '<h3 style="margin:0;font-size:1.15rem;">📌 My Study Pocket</h3>' +
            '<button type="button" id="mslbPocketClose" style="border:none;background:#EAE6DF;color:#1C1C1C;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:700;">Close</button>' +
          '</div>' +
          '<p style="font-size:0.82rem;opacity:0.85;margin:0 0 12px;">Saved duas and masail on this device for quick revision before class.</p>' +
          '<div id="mslbPocketList"></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
            '<button type="button" id="mslbPocketPrint" style="background:#0B3D2E;color:#FAF7F1;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">🖨 Print Sheet</button>' +
            '<a id="mslbPocketWa" href="#" target="_blank" rel="noopener" style="background:#C9A24B;color:#082B20;padding:8px 14px;border-radius:8px;font-weight:700;text-decoration:none;">Share on WhatsApp</a>' +
            '<button type="button" id="mslbPocketClear" style="background:#EAE6DF;color:#1C1C1C;border:none;padding:8px 12px;border-radius:8px;font-weight:600;cursor:pointer;">Clear</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(drawer);

      function renderDrawer() {
        var items = loadItems();
        fab.textContent = '📌 Study Pocket (' + items.length + ')';
        var listEl = document.getElementById('mslbPocketList');
        var waEl = document.getElementById('mslbPocketWa');
        if (listEl) {
          listEl.innerHTML = items.length
            ? items.map(function (it, i) {
                return '<div class="mslb-pocket-item">' +
                  '<strong style="display:block;margin-bottom:4px;">' + escapeHtml(it.title) + '</strong>' +
                  '<small style="opacity:0.82;display:block;margin-bottom:6px;">' + escapeHtml(it.snippet) + '</small>' +
                  '<button type="button" data-rm="' + i + '" style="border:none;background:transparent;color:#7A580A;font-size:0.75rem;font-weight:700;cursor:pointer;padding:0;">Remove</button>' +
                '</div>';
              }).join('')
            : '<p style="font-size:0.86rem;opacity:0.75;">No saved items yet. Tap "📌 Clip" on any card to save it here.</p>';
          listEl.querySelectorAll('[data-rm]').forEach(function (b) {
            b.addEventListener('click', function () {
              var arr = loadItems();
              arr.splice(parseInt(b.getAttribute('data-rm'), 10), 1);
              saveItems(arr);
              renderDrawer();
              refreshClipButtons();
            });
          });
        }
        if (waEl) {
          var msg = 'My Madarsa Study Pocket Notes:\n' + items.map(function (it, idx) {
            return (idx + 1) + '. ' + it.title + ' — ' + it.snippet;
          }).join('\n');
          waEl.href = 'https://wa.me/?text=' + encodeURIComponent(msg);
        }
      }

      fab.addEventListener('click', function () {
        renderDrawer();
        drawer.classList.add('is-open');
      });
      document.getElementById('mslbPocketClose').addEventListener('click', function () {
        drawer.classList.remove('is-open');
      });
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer) drawer.classList.remove('is-open');
      });
      document.getElementById('mslbPocketPrint').addEventListener('click', function () {
        try { window.print(); } catch (e) {}
      });
      document.getElementById('mslbPocketClear').addEventListener('click', function () {
        saveItems([]);
        renderDrawer();
        refreshClipButtons();
      });

      renderDrawer();
    }

    function refreshClipButtons() {
      var items = loadItems();
      document.querySelectorAll('.mslb-clip-btn').forEach(function (btn) {
        var id = btn.getAttribute('data-clip-id');
        var saved = items.some(function (x) { return x.id === id; });
        btn.classList.toggle('is-clipped', saved);
        btn.textContent = saved ? '✓ In Study Pocket' : '📌 Clip to Pocket';
      });
      var fab = document.getElementById('mslbPocketFab');
      if (fab) fab.textContent = '📌 Study Pocket (' + items.length + ')';
    }

    clipTargets.forEach(function (card, idx) {
      if (card.classList.contains('guide-editorial') || card.querySelector('.mslb-clip-btn')) return;
      var heading = card.querySelector('h2, h3, h4, .dua-title, .wazifa-num');
      if (!heading) return;
      var title = heading.textContent.trim();
      var clipId = location.pathname + '#' + idx + ':' + title.slice(0, 28);
      var pText = (card.querySelector('p, .translation') || card).textContent.trim().replace(/\s+/g, ' ').slice(0, 140);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mslb-clip-btn';
      btn.setAttribute('data-clip-id', clipId);
      btn.style.marginTop = '8px';
      btn.addEventListener('click', function () {
        var items = loadItems();
        var exists = items.findIndex(function (x) { return x.id === clipId; });
        if (exists >= 0) items.splice(exists, 1);
        else items.push({ id: clipId, title: title, snippet: pText });
        saveItems(items);
        refreshClipButtons();
        pulse(10);
      });
      card.appendChild(btn);
    });

    refreshClipButtons();
  }

  function boot() {
    initPardaShield();
    initPerspectiveSwitch();
    initKitabShelf();
    initAstrolabeDial();
    initMakhrajLab();
    initTarazuScale();
    if ('requestIdleCallback' in window) {
      requestIdleCallback(function () {
        initSpiritualCompanions();
        initTaharahRippleChecker();
        initStudyPocket();
      }, { timeout: 900 });
    } else {
      setTimeout(function () {
        initSpiritualCompanions();
        initTaharahRippleChecker();
        initStudyPocket();
      }, 60);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
