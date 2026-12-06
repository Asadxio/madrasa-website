/* ============================================================
   MADARSA TUS SALIKAT LIL BANAT — NATIVE ANIMATION HELPERS
   - Light Switch (Pull Cord + Accessible Switch)
   - Receipt Print (Real Admission Inquiry Slip)
   - Ticket Tear (Interactive Free Demo Class Pass)
   - Sticker Peel (Quiz & Tasbeeh Completion Reveal)
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_THEME = 'mslb_theme';
  var REDUCED_MOTION = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  function vibrate(pattern) {
    try {
      if (navigator && typeof navigator.vibrate === 'function' && !REDUCED_MOTION()) {
        navigator.vibrate(pattern);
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

  /* ── 1. LIGHT SWITCH (Pull Cord + Accessible Theme Toggle) ───────────────── */
  function applyTheme(theme, animate) {
    var dark = theme === 'dark';
    var root = document.documentElement;
    var currentlyDark = root.getAttribute('data-theme') === 'dark';
    if (animate && !REDUCED_MOTION()) {
      root.setAttribute('data-theme-transitioning', 'true');
      setTimeout(function () { root.removeAttribute('data-theme-transitioning'); }, 480);
    }
    if (dark !== currentlyDark) {
      if (dark) {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', dark ? '#082B20' : '#0B3D2E');
    }
    if (animate) {
      try { localStorage.setItem(STORAGE_THEME, dark ? 'dark' : 'light'); } catch (e) {}
    }

    var knob = document.getElementById('mslbCordKnob');
    var alt = document.getElementById('mslbThemeAltBtn');
    if (knob) {
      knob.setAttribute('aria-checked', dark ? 'true' : 'false');
      knob.textContent = dark ? '☀' : '☾';
      knob.title = dark ? 'Pull or click for Light Mode' : 'Pull or click for Night Reading Mode';
    }
    if (alt) {
      alt.setAttribute('aria-checked', dark ? 'true' : 'false');
      alt.textContent = dark ? '☀ Light' : '☾ Night';
    }
  }

  function initLightSwitch() {
    var saved = 'light';
    try { saved = localStorage.getItem(STORAGE_THEME) || 'light'; } catch (e) {}

    if (document.getElementById('mslbThemeDock')) return;
    var dock = document.createElement('div');
    dock.id = 'mslbThemeDock';
    dock.className = 'mslb-theme-dock';
    dock.setAttribute('aria-label', 'Reading theme controls');

    dock.innerHTML =
      '<div class="mslb-cord-wrap">' +
        '<div class="mslb-cord-line" id="mslbCordLine" aria-hidden="true"></div>' +
        '<button type="button" id="mslbCordKnob" class="mslb-cord-knob" role="switch" aria-checked="false" aria-label="Pull cord to toggle Night Reading Mode"></button>' +
      '</div>' +
      '<button type="button" id="mslbThemeAltBtn" class="mslb-theme-alt-btn" role="switch" aria-checked="false" aria-label="Toggle Light and Night theme"></button>';

    document.body.appendChild(dock);

    var cordLine = document.getElementById('mslbCordLine');
    var knob = document.getElementById('mslbCordKnob');
    var alt = document.getElementById('mslbThemeAltBtn');

    function toggleTheme() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      applyTheme(isDark ? 'light' : 'dark', true);
      vibrate(14);
    }

    applyTheme(saved, false);

    var startY = null;
    var dragged = false;
    var pulledFar = false;

    knob.addEventListener('pointerdown', function (e) {
      startY = e.clientY;
      dragged = false;
      pulledFar = false;
      try { knob.setPointerCapture(e.pointerId); } catch (err) {}
    });

    knob.addEventListener('pointermove', function (e) {
      if (startY === null || REDUCED_MOTION()) return;
      var dy = Math.max(0, Math.min(44, e.clientY - startY));
      if (dy > 5) dragged = true;
      if (cordLine) cordLine.style.height = (30 + dy) + 'px';
      knob.style.transform = 'translateY(' + Math.round(dy * 0.25) + 'px)';
      if (dy >= 26 && !pulledFar) {
        pulledFar = true;
        vibrate(10);
      }
    });

    function endPull() {
      if (startY === null) return;
      startY = null;
      if (cordLine) cordLine.style.height = '30px';
      knob.style.transform = '';
      if (pulledFar) {
        toggleTheme();
        dragged = true;
      }
    }

    knob.addEventListener('pointerup', endPull);
    knob.addEventListener('pointercancel', endPull);
    knob.addEventListener('click', function () {
      if (dragged) { dragged = false; return; }
      toggleTheme();
    });
    alt.addEventListener('click', toggleTheme);
  }

  /* ── 2. RECEIPT PRINT (Real Admission Inquiry Slip) ──────────────────────── */
  window.mslbShowInquiryReceipt = function (data) {
    if (!data || !data.student_name || !data.course) return;
    var existing = document.getElementById('mslbReceiptModal');
    if (existing) existing.remove();

    var submittedAt = new Date().toLocaleString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    var waMsg = encodeURIComponent(
      'Assalamu Alaikum, I just submitted my Admission Inquiry on the website:\n' +
      '• Student: ' + data.student_name + '\n' +
      '• Age: ' + (data.student_age || '') + '\n' +
      '• Course: ' + data.course + '\n' +
      '• Phone: ' + (data.whatsapp_number || '')
    );
    var waHref = 'https://wa.me/916366919122?text=' + waMsg;

    var wrap = document.createElement('div');
    wrap.id = 'mslbReceiptModal';
    wrap.className = 'mslb-receipt-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'mslbReceiptTitle');

    wrap.innerHTML =
      '<div class="mslb-receipt-slot">' +
        '<div class="mslb-printer-lip" aria-hidden="true"></div>' +
        '<div class="mslb-receipt-paper">' +
          '<div class="mslb-receipt-head">' +
            '<h3 id="mslbReceiptTitle">Admission Inquiry Slip</h3>' +
            '<small style="color:#4A4A45;">Madarsa Tus Salikat Lil Banat · Online</small><br>' +
            '<span class="mslb-receipt-badge">✓ Inquiry Submitted</span>' +
          '</div>' +
          '<ul class="mslb-receipt-rows">' +
            '<li><span>Student Name</span><span>' + escapeHtml(data.student_name) + '</span></li>' +
            '<li><span>Age</span><span>' + escapeHtml(data.student_age) + '</span></li>' +
            (data.parent_name ? '<li><span>Parent / Guardian</span><span>' + escapeHtml(data.parent_name) + '</span></li>' : '') +
            '<li><span>Course Selected</span><span>' + escapeHtml(data.course) + '</span></li>' +
            '<li><span>WhatsApp</span><span>' + escapeHtml(data.whatsapp_number) + '</span></li>' +
            '<li><span>Submitted On</span><span>' + escapeHtml(submittedAt) + '</span></li>' +
            '<li><span>Status</span><span>Awaiting Admin Call / WhatsApp</span></li>' +
          '</ul>' +
          '<p style="font-size:0.78rem;color:#4A4A45;line-height:1.5;margin-bottom:10px;">Our admissions team confirms exact batch timings and nominal fee/scholarship eligibility directly on WhatsApp.</p>' +
          '<div class="mslb-receipt-actions">' +
            '<a href="' + waHref + '" target="_blank" rel="noopener" style="background:#0B3D2E;color:#FFFFFF;">Continue on WhatsApp</a>' +
            '<button type="button" id="mslbReceiptPrintBtn" style="background:#C9A24B;color:#082B20;border:none;">Print / Save</button>' +
            '<button type="button" id="mslbReceiptCloseBtn" style="background:#EAE6DF;color:#1C1C1C;border:none;">Close</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    vibrate([14, 28, 16]);

    requestAnimationFrame(function () { wrap.classList.add('is-open'); });

    function closeSlip() {
      wrap.classList.remove('is-open');
      setTimeout(function () { if (wrap.parentNode) wrap.remove(); }, REDUCED_MOTION() ? 20 : 280);
      document.removeEventListener('keydown', onEsc);
    }
    function onEsc(e) { if (e.key === 'Escape') closeSlip(); }

    document.addEventListener('keydown', onEsc);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeSlip(); });
    document.getElementById('mslbReceiptCloseBtn').addEventListener('click', closeSlip);
    document.getElementById('mslbReceiptPrintBtn').addEventListener('click', function () {
      try { window.print(); } catch (e) {}
    });
  };

  /* ── 5. TICKET TEAR (Interactive Free Demo Class Pass) ────────────────────── */
  function initTicketTears() {
    document.querySelectorAll('.mslb-ticket-card').forEach(function (card) {
      if (card.dataset.tearBound) return;
      card.dataset.tearBound = '1';

      var perf = card.querySelector('.mslb-ticket-perforation');
      var bar = card.querySelector('.mslb-ticket-progress');
      var hint = card.querySelector('.mslb-ticket-hint');
      var btn = card.querySelector('.mslb-ticket-tear-btn');
      var statusEl = card.querySelector('.mslb-ticket-status');
      var waLink = card.querySelector('.mslb-ticket-wa');
      if (!perf) return;

      var startX = null;
      var startY = null;
      var tearing = false;
      var torn = false;

      function completeTear() {
        if (torn) return;
        torn = true;
        card.classList.add('is-torn');
        if (bar) bar.style.width = '100%';
        if (hint) hint.textContent = '✓ Demo Inquiry Pass Opened — Message WhatsApp Desk';
        if (btn) {
          btn.textContent = 'Pass Opened ✓';
          btn.disabled = true;
        }
        if (statusEl) statusEl.textContent = 'Ready: click WhatsApp below to schedule your free trial slot.';
        if (waLink) waLink.style.display = 'inline-flex';
        vibrate(18);
      }

      perf.addEventListener('pointerdown', function (e) {
        if (torn) return;
        startX = e.clientX;
        startY = e.clientY;
        tearing = false;
      });

      perf.addEventListener('pointermove', function (e) {
        if (startX === null || torn) return;
        var dx = Math.abs(e.clientX - startX);
        var dy = Math.abs(e.clientY - startY);
        if (!tearing) {
          if (dx > 14 && dx > dy * 1.4) tearing = true;
          else if (dy > 14) { startX = null; return; }
        }
        if (tearing) {
          var w = perf.clientWidth || 260;
          var pct = Math.min(100, Math.round((dx / (w * 0.55)) * 100));
          if (bar) bar.style.width = pct + '%';
          if (pct >= 100) {
            startX = null;
            completeTear();
          }
        }
      });

      function resetDrag() {
        startX = null;
        tearing = false;
        if (!torn && bar) bar.style.width = '0%';
      }

      perf.addEventListener('pointerup', resetDrag);
      perf.addEventListener('pointercancel', resetDrag);
      if (btn) btn.addEventListener('click', completeTear);
    });
  }

  /* ── 6. STICKER PEEL (Real Completion Reveal) ───────────────────────────── */
  window.mslbShowStickerPeel = function (container, opts) {
    if (!container) return;
    opts = opts || {};
    var existing = container.querySelector('.mslb-sticker-box');
    if (existing) existing.remove();

    var box = document.createElement('div');
    box.className = 'mslb-sticker-box';
    box.innerHTML =
      '<div class="mslb-sticker-reveal">' +
        '<h4>' + escapeHtml(opts.title || 'Milestone Completed') + '</h4>' +
        '<p style="margin:4px 0 8px;font-size:0.88rem;color:#FAF7F1;">' + escapeHtml(opts.subtitle || '') + '</p>' +
        '<span style="font-size:0.75rem;color:#E2C77F;font-weight:700;">' + escapeHtml(opts.footerNote || 'Verified on this device') + '</span>' +
      '</div>' +
      '<div class="mslb-sticker-foil" tabindex="0" role="button" aria-label="' + escapeHtml(opts.ariaLabel || 'Peel or click to reveal completion badge') + '">' +
        '<strong style="font-size:0.94rem;">' + escapeHtml(opts.coverTitle || '🎉 Completed!') + '</strong>' +
        '<span style="font-size:0.78rem;font-weight:600;">' + escapeHtml(opts.coverHint || 'Tap or peel corner to reveal badge') + '</span>' +
      '</div>';

    container.appendChild(box);
    var foil = box.querySelector('.mslb-sticker-foil');
    var peeled = false;

    function peelNow() {
      if (peeled) return;
      peeled = true;
      box.classList.add('is-peeled');
      vibrate(16);
      if (typeof opts.onPeel === 'function') opts.onPeel();
    }

    var sx = null;
    foil.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    foil.addEventListener('pointermove', function (e) {
      if (sx !== null && Math.abs(e.clientX - sx) > 22) {
        sx = null;
        peelNow();
      }
    });
    foil.addEventListener('pointerup', function () { sx = null; });
    foil.addEventListener('click', peelNow);
    foil.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        peelNow();
      }
    });
  };

  /* ── Boot on DOMContentLoaded ────────────────────────────────────────────── */
  function boot() {
    initLightSwitch();
    initTicketTears();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
