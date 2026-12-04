/* Inclusive AI Pathway: display settings (text size, high contrast, dyslexia-friendly spacing).
   Vanilla JavaScript, no dependencies. Preferences are kept only in this browser. */
(function () {
  'use strict';

  var KEY = 'iap-prefs';
  var MIN = 0.9;
  var MAX = 1.6;
  var STEP = 0.1;
  var root = document.documentElement;
  var isVi = (root.getAttribute('lang') || '').toLowerCase().indexOf('vi') === 0;

  var T = isVi ? {
    size: 'Cỡ chữ',
    reset: 'Đã đặt lại cài đặt hiển thị',
    contrast: 'Tương phản cao',
    dyslexia: 'Khoảng cách chữ dễ đọc',
    on: 'bật',
    off: 'tắt'
  } : {
    size: 'Text size',
    reset: 'Display settings reset',
    contrast: 'High contrast',
    dyslexia: 'Dyslexia-friendly spacing',
    on: 'on',
    off: 'off'
  };

  function clampScale(value) {
    var n = Math.round(Number(value) * 10) / 10;
    if (!isFinite(n)) {
      return 1;
    }
    return Math.min(MAX, Math.max(MIN, n));
  }

  function load() {
    var prefs = { scale: 1, contrast: false, dyslexia: false };
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        prefs.scale = clampScale(saved.scale || 1);
        prefs.contrast = saved.contrast === true;
        prefs.dyslexia = saved.dyslexia === true;
      }
    } catch (e) {
      /* Storage blocked or unavailable: use the defaults. */
    }
    return prefs;
  }

  var prefs = load();

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (e) {
      /* Storage blocked or full: settings still apply for this visit. */
    }
  }

  function apply() {
    root.style.setProperty('--scale', String(prefs.scale));
    root.classList.toggle('high-contrast', prefs.contrast);
    root.classList.toggle('dyslexia', prefs.dyslexia);
  }

  function percent() {
    return Math.round(prefs.scale * 100) + '%';
  }

  function init() {
    var tools = document.querySelector('.a11y-tools');
    if (!tools) {
      return;
    }

    var live = document.createElement('div');
    live.className = 'visually-hidden';
    live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);

    function say(message) {
      live.textContent = '';
      window.setTimeout(function () {
        live.textContent = message;
      }, 50);
    }

    function sync() {
      var contrastButton = tools.querySelector('[data-action="contrast"]');
      var dyslexiaButton = tools.querySelector('[data-action="dyslexia"]');
      if (contrastButton) {
        contrastButton.setAttribute('aria-pressed', prefs.contrast ? 'true' : 'false');
      }
      if (dyslexiaButton) {
        dyslexiaButton.setAttribute('aria-pressed', prefs.dyslexia ? 'true' : 'false');
      }
    }

    tools.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('button[data-action]') : null;
      if (!button) {
        return;
      }
      var message = '';
      switch (button.getAttribute('data-action')) {
        case 'smaller':
          prefs.scale = clampScale(prefs.scale - STEP);
          message = T.size + ' ' + percent();
          break;
        case 'larger':
          prefs.scale = clampScale(prefs.scale + STEP);
          message = T.size + ' ' + percent();
          break;
        case 'reset':
          prefs = { scale: 1, contrast: false, dyslexia: false };
          message = T.reset;
          break;
        case 'contrast':
          prefs.contrast = !prefs.contrast;
          message = T.contrast + ' ' + (prefs.contrast ? T.on : T.off);
          break;
        case 'dyslexia':
          prefs.dyslexia = !prefs.dyslexia;
          message = T.dyslexia + ' ' + (prefs.dyslexia ? T.on : T.off);
          break;
        default:
          return;
      }
      apply();
      save();
      sync();
      say(message);
    });

    var wrap = document.querySelector('.display-settings');
    var toggle = document.querySelector('.display-toggle');
    var panel = document.getElementById('display-panel');
    if (wrap && toggle && panel) {
      var setOpen = function (open) {
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      toggle.addEventListener('click', function () {
        setOpen(panel.hidden);
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !panel.hidden) {
          setOpen(false);
          toggle.focus();
        }
      });
      document.addEventListener('click', function (event) {
        if (!panel.hidden && !wrap.contains(event.target)) {
          setOpen(false);
        }
      });
      setOpen(false);
      wrap.hidden = false;
    }

    tools.hidden = false;
    sync();
  }

  apply();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
