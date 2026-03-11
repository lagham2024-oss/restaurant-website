// ============================================================
// I18N.JS  —  Internationalization module
// Supports: en, ar, fr, es, de
// ============================================================
window.i18n = {

  // ---- Load a language file and apply translations ----
  async load (lang) {
    try {
      const res = await fetch(`/lang/${lang}.json?v=${Date.now()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      window.AppState.translations = await res.json();
      window.AppState.currentLang  = lang;
      localStorage.setItem('bb_lang', lang);

      // Set document language and direction
      document.documentElement.lang = lang;
      document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr';
      document.body.classList.toggle('rtl', lang === 'ar');

      this.apply();

      // Sync the language switcher in the navbar (if present)
      const switcher = document.getElementById('lang-switcher');
      if (switcher) switcher.value = lang;

    } catch (e) {
      console.warn(`[i18n] Could not load language "${lang}":`, e.message);
    }
  },

  // ---- Translate a dot-notation key ----
  t (key) {
    const keys = key.split('.');
    let val = window.AppState.translations;
    for (const k of keys) {
      if (val == null) return key;
      val = val[k];
    }
    return (val != null && typeof val === 'string') ? val : key;
  },

  // ---- Apply translations to all [data-i18n] elements ----
  apply () {
    // Text content
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const translated = this.t(el.getAttribute('data-i18n'));
      if (translated) el.textContent = translated;
    });

    // Placeholder attributes
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const translated = this.t(el.getAttribute('data-i18n-ph'));
      if (translated) el.placeholder = translated;
    });

    // Aria-label attributes
    document.querySelectorAll('[data-i18n-label]').forEach((el) => {
      const translated = this.t(el.getAttribute('data-i18n-label'));
      if (translated) el.setAttribute('aria-label', translated);
    });

    // Title attributes
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const translated = this.t(el.getAttribute('data-i18n-title'));
      if (translated) el.title = translated;
    });
  },

  // ---- Bootstrap: load saved language and wire up switcher ----
  init () {
    const lang = window.AppState.currentLang || 'en';
    this.load(lang);

    // Listen for manual language changes via the <select>
    document.addEventListener('change', (e) => {
      if (e.target.id === 'lang-switcher') {
        this.load(e.target.value);
      }
    });
  },
};
