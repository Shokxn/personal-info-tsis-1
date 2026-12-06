/* app.js — language switching, persistence, mobile menu, smooth scroll,
   reveal-on-scroll and contact form validation. No dependencies. */

(function () {
  'use strict';

  var SUPPORTED_LANGS = ['en', 'ru', 'kk'];
  var STORAGE_KEY = 'portfolio-lang';
  var DEFAULT_LANG = 'en';

  /* ---------- Helpers ---------- */

  function getStoredLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.indexOf(stored) !== -1 ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage unavailable (private mode) — language just won't persist */
    }
  }

  function detectInitialLang() {
    var stored = getStoredLang();
    if (stored) return stored;
    var browser = (navigator.language || '').toLowerCase();
    if (browser.indexOf('ru') === 0) return 'ru';
    if (browser.indexOf('kk') === 0) return 'kk';
    return DEFAULT_LANG;
  }

  /* ---------- i18n ---------- */

  function applyTranslations(lang) {
    var dict = TRANSLATIONS[lang];
    if (!dict) return;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholders.length; j++) {
      var pkey = placeholders[j].getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, pkey)) {
        placeholders[j].setAttribute('placeholder', dict[pkey]);
      }
    }

    document.documentElement.setAttribute('lang', lang);
    document.title = lang === 'ru'
      ? 'Уалихан Шокан — студент компьютерных наук'
      : lang === 'kk'
        ? 'Уәлихан Шоқан — информатика студенті'
        : 'Ualikhan Shokan — Computer Science Student';
  }

  function updateLangButtons(lang) {
    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute('data-lang') === lang;
      buttons[i].classList.toggle('active', isActive);
      buttons[i].setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  function setLanguage(lang, persist) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = DEFAULT_LANG;
    applyTranslations(lang);
    updateLangButtons(lang);
    if (persist) storeLang(lang);
  }

  function initLanguageSwitcher() {
    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        setLanguage(lang, true);
        revalidateFormIfTouched();
      });
    }
    setLanguage(detectInitialLang(), false);
  }

  /* ---------- Mobile menu ---------- */

  function initMobileMenu() {
    var toggle = document.getElementById('menu-toggle');
    var menu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('icon-open');
    var iconClose = document.getElementById('icon-close');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }

    toggle.addEventListener('click', function () {
      setOpen(menu.classList.contains('hidden'));
    });

    var links = menu.querySelectorAll('.mobile-link');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () { setOpen(false); });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */

  function initRevealOnScroll() {
    var sections = document.querySelectorAll('main section');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < sections.length; i++) sections[i].classList.add('visible');
      return;
    }
    for (var j = 0; j < sections.length; j++) sections[j].classList.add('reveal');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    for (var k = 0; k < sections.length; k++) observer.observe(sections[k]);
  }

  /* ---------- Contact form validation (client-side only) ---------- */

  var fields = {
    name: { input: null, error: null },
    email: { input: null, error: null },
    message: { input: null, error: null }
  };
  var formStatus = null;
  var touched = false;

  function currentDict() {
    var lang = document.documentElement.getAttribute('lang') || DEFAULT_LANG;
    return TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
  }

  function setError(fieldName, message) {
    var f = fields[fieldName];
    if (!f || !f.input || !f.error) return;
    if (message) {
      f.error.textContent = message;
      f.error.classList.remove('hidden');
      f.input.classList.add('invalid');
      f.input.setAttribute('aria-invalid', 'true');
    } else {
      f.error.textContent = '';
      f.error.classList.add('hidden');
      f.input.classList.remove('invalid');
      f.input.removeAttribute('aria-invalid');
    }
  }

  function validateField(fieldName) {
    var dict = currentDict();
    var value = fields[fieldName].input.value.trim();

    if (fieldName === 'name') {
      setError('name', value.length < 2 ? dict.formErrName : null);
      return value.length >= 2;
    }
    if (fieldName === 'email') {
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      setError('email', valid ? null : dict.formErrEmail);
      return valid;
    }
    if (fieldName === 'message') {
      setError('message', value.length < 10 ? dict.formErrMessage : null);
      return value.length >= 10;
    }
    return true;
  }

  function revalidateFormIfTouched() {
    if (!touched) return;
    ['name', 'email', 'message'].forEach(function (field) {
      if (fields[field].input.value.trim() !== '') validateField(field);
    });
  }

  function showFormStatus(type, message) {
    if (!formStatus) return;
    formStatus.textContent = '';
    var p = document.createElement('p');
    p.className = type === 'success' ? 'form-success' : 'text-sm text-red-600';
    p.setAttribute('role', type === 'success' ? 'status' : 'alert');
    p.textContent = message;
    formStatus.appendChild(p);
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    fields.name.input = document.getElementById('cf-name');
    fields.name.error = document.getElementById('cf-name-error');
    fields.email.input = document.getElementById('cf-email');
    fields.email.error = document.getElementById('cf-email-error');
    fields.message.input = document.getElementById('cf-message');
    fields.message.error = document.getElementById('cf-message-error');
    formStatus = document.getElementById('form-status');

    ['name', 'email', 'message'].forEach(function (field) {
      fields[field].input.addEventListener('blur', function () {
        if (this.value.trim() !== '') {
          touched = true;
          validateField(field);
        }
      });
      fields[field].input.addEventListener('input', function () {
        if (fields[field].input.classList.contains('invalid')) validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      touched = true;
      var dict = currentDict();
      var ok = ['name', 'email', 'message'].map(validateField).every(Boolean);

      if (!ok) {
        showFormStatus('error', dict.formErrorGeneric);
        var firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      showFormStatus('success', dict.formSuccess);
      form.reset();
      ['name', 'email', 'message'].forEach(function (field) { setError(field, null); });
    });
  }

  /* ---------- Boot ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSwitcher();
    initMobileMenu();
    initRevealOnScroll();
    initContactForm();
  });
})();
