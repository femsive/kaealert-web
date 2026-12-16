(() => {
  const themeKey = 'kaealert.web.theme';
  const root = document.documentElement;
  const read = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const theme = value => value === 'light' || value === 'dark' ? value : 'system';
  function apply(value) {
    if (value === 'system') delete root.dataset.theme;
    else root.dataset.theme = value;
  }

  // This same-origin script runs in the head before the stylesheets.
  let selected = theme(read(themeKey));
  apply(selected);

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('#site-theme');
    if (!control) return;
    const label = document.querySelector('#site-theme-label');
    const strings = {
      ko: ['테마', '시스템 설정 따름', '라이트', '다크'],
      en: ['Theme', 'Follow system', 'Light', 'Dark'],
      ja: ['テーマ', 'システム設定に従う', 'ライト', 'ダーク'],
    };
    function localize() {
      const languages = document.querySelector('#site-language')
        ? [root.lang]
        : [read('kaealert.web.language'), ...(navigator.languages?.length ? navigator.languages : [navigator.language])];
      const language = languages.map(value => value?.split('-')[0]?.toLowerCase())
        .find(value => Object.hasOwn(strings, value));
      const [title, ...options] = strings[language ?? 'ko'];
      label.textContent = title;
      label.parentElement.lang = language ?? 'ko';
      for (const [index, option] of [...control.options].entries()) {
        option.textContent = options[index];
      }
    }
    control.value = selected;
    localize();
    label.parentElement.hidden = false;
    control.addEventListener('change', () => {
      selected = theme(control.value);
      apply(selected);
      try { localStorage.setItem(themeKey, selected); } catch { /* The current page still honors the selection. */ }
    });
    document.addEventListener('kaealert-language-change', localize);
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      try { selected = theme(localStorage.getItem(themeKey)); } catch { /* Preserve the in-page selection. */ }
      apply(selected);
      control.value = selected;
      localize();
    });
    window.addEventListener('storage', event => {
      if (event.key === themeKey || event.key === null) {
        selected = theme(read(themeKey));
        apply(selected);
        control.value = selected;
      }
      if (event.key === 'kaealert.web.language' || event.key === null) localize();
    });
  });
})();
