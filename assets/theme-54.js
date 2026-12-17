(() => {
  const root = document.documentElement;
  const key = 'kaealert.web.theme';
  const languageKey = 'kaealert.web.language';
  function read(name) {
    try { return localStorage.getItem(name); } catch { return null; }
  }
  function setTheme(value) {
    root.dataset.theme = value;
    try { localStorage.setItem(key, value); } catch { /* The page still works without storage. */ }
  }
  const valid = value => value === 'light' || value === 'dark';
  const saved = read(key);
  if (valid(saved)) root.dataset.theme = saved;
  else setTheme(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  // Inline vectors are local UI assets, including on pages with default-src 'none'.
  const svg = (body, box = '0 0 24 24') =>
    '<svg aria-hidden="true" focusable="false" viewBox="' + box + '">' + body + '</svg>';
  const line = body => svg('<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">' + body + '</g>');
  const icons = {
    light: line('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'),
    dark: line('<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>'),
    menu: line('<path d="M3 5h18M3 12h18M3 19h18"/>')
  };
  const flag = body => svg('<path fill="white" d="M0 0h36v24H0z"/>' + body, '0 0 36 24');
  const stars = Array.from({length:9}, (_, i) => Array.from({length:6-i%2}, (_, j) =>
    '<circle r=".48" cx="'+(1.2+j*2.4+i%2*1.2)+'" cy="'+(1.3+i*1.29)+'"/>').join('')).join('');
  const bars = (x, y, angle, pattern) => '<g stroke="#101018" stroke-width=".95" transform="translate('+x+' '+y+') rotate('+angle+')">'+
    pattern.split('').map((bit,i)=>'<path transform="translate(0 '+(i-1)*1.55+')" d="'+(bit==='1'?'M-3 0h2.6M.4 0H3':'M-3 0H3')+'"/>').join('')+'</g>';
  const flags = {
    ko: flag('<g transform="translate(18 12) rotate(33.7)"><circle r="6" fill="#cd2e3a"/><path fill="#0047a0" d="M-6 0a6 6 0 0 0 12 0a3 3 0 0 0-6 0a3 3 0 0 1-6 0"/></g>'+
      bars(7.8,5.2,-56.3,'000')+bars(28.2,18.8,-56.3,'111')+bars(28.2,5.2,56.3,'101')+bars(7.8,18.8,56.3,'010')),
    en: flag('<path stroke="#b22234" stroke-width="1.846" d="M0 .92H36M0 4.62H36M0 8.31H36M0 12H36M0 15.69H36M0 19.38H36M0 23.08H36"/><path fill="#3c3b6e" d="M0 0h14.4v12.93H0z"/><g fill="white">'+stars+'</g>'),
    ja: flag('<circle cx="18" cy="12" r="7.2" fill="#bc002d"/>')
  };
  const labels = {
    ko: ['라이트 테마 · 다크로 전환','다크 테마 · 라이트로 전환','언어 선택','주 메뉴'],
    en: ['Light theme · Switch to dark','Dark theme · Switch to light','Choose language','Main menu'],
    ja: ['ライトテーマ・ダークに切り替え','ダークテーマ・ライトに切り替え','言語を選択','メインメニュー']
  };
  document.addEventListener('DOMContentLoaded', () => {
    const selector = document.querySelector('#site-language');
    const bar = document.querySelector('.top, .privacy-theme');
    const tools = document.querySelector('.site-preferences, .privacy-theme');
    const nav = bar.querySelector('.site-nav');
    const button = (parent, id, content) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.id = id;
      el.innerHTML = content;
      parent.append(el);
      return el;
    };
    let language, panel, menu;
    const theme = button(tools, 'site-theme', '');
    const name = (el, text) => {
      el.setAttribute('aria-label', text);
      el.title = text;
    };
    function update() {
      const lang = selector ? selector.value : [read(languageKey), ...navigator.languages]
        .map(x => x?.split('-')[0]).find(x => Object.hasOwn(labels,x)) || 'ko';
      const strings = labels[lang];
      theme.lang = lang;
      name(theme, strings[root.dataset.theme === 'dark' ? 1 : 0]);
      theme.innerHTML = icons[root.dataset.theme];
      if (!selector) return;
      name(menu, strings[3]);
      name(language, strings[2] + ' · ' + selector.selectedOptions[0].text);
      language.innerHTML = flags[lang];
      for (const option of panel.children) option.setAttribute('aria-pressed', String(option.lang === lang));
    }
    theme.onclick = () => {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
      update();
    };
    if (selector) {
      language = button(tools, 'language-toggle', '');
      panel = document.createElement('div');
      panel.id = 'languages';
      panel.hidden = true;
      panel.setAttribute('role','group');
      panel.setAttribute('aria-labelledby',language.id);
      tools.append(panel);
      menu = button(tools, 'nav-toggle', icons.menu);
      nav.id = 'site-links';
      // The navigation follows its disclosure in keyboard order on small screens.
      const compact = matchMedia('(max-width: 62em)');
      function close() {
        panel.hidden = true;
        nav.classList.remove('expanded');
        for (const el of [language,menu]) el.setAttribute('aria-expanded','false');
      }
      function arrange() {
        close();
        if (compact.matches) tools.after(nav);
        else tools.before(nav);
      }
      compact.addEventListener('change',arrange);
      arrange();
      for (const [trigger, target] of [[language,panel],[menu,nav]]) {
        trigger.setAttribute('aria-controls',target.id);
        trigger.onclick = () => {
          const open = trigger.getAttribute('aria-expanded') !== 'true';
          close();
          if (!open) return;
          trigger.setAttribute('aria-expanded','true');
          if (target === panel) panel.hidden = false;
          else nav.classList.add('expanded');
        };
      }
      for (const option of selector.options) {
        const item = button(panel,'language-'+option.value,flags[option.value]);
        item.lang = option.value;
        item.append(option.text);
        item.onclick = () => {
          selector.value = option.value;
          selector.dispatchEvent(new Event('change'));
          close();
          language.focus({preventScroll:true});
        };
      }
      document.addEventListener('kaealert-language-change',update);
      document.addEventListener('keydown',event => {
        if (event.key !== 'Escape') return;
        const trigger = !panel.hidden ? language : nav.classList.contains('expanded') ? menu : null;
        if (trigger) { close(); trigger.focus({preventScroll:true}); }
      });
      const outside = ({target}) => {
        if (![panel,language,menu,nav].some(el=>el.contains(target))) close();
        if (nav.contains(target)) { panel.hidden=true; language.setAttribute('aria-expanded','false'); }
      };
      document.addEventListener('focusin',outside);
      document.addEventListener('pointerdown',outside);
      nav.addEventListener('click',close);
      window.addEventListener('pagehide',close);
    }
    function restore() {
      const value = read(key);
      if (valid(value)) root.dataset.theme = value;
      const lang = read(languageKey);
      if (selector && Object.hasOwn(labels,lang) && lang !== selector.value) {
        selector.value = lang;
        selector.dispatchEvent(new Event('change'));
      }
      update();
    }
    window.addEventListener('pageshow',e => { if (e.persisted) restore(); });
    window.addEventListener('storage',e => { if (e.key === key || e.key === languageKey) restore(); });
    update();
    const measure = () => root.style.setProperty('--bar-height', Math.ceil(bar.getBoundingClientRect().height)+'px');
    measure();
    new ResizeObserver(measure).observe(bar);
    window.addEventListener('pageshow', ({persisted}) => {
      if (persisted || !location.hash) return;
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); }
      catch { return; }
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        const top = target.getBoundingClientRect().top;
        const bottom = bar.getBoundingClientRect().bottom;
        if (top >= -bottom && top < bottom) target.scrollIntoView({block: 'start', behavior: 'instant'});
      });
    });
    document.addEventListener('focusin', ({target}) => {
      if (!bar.contains(target) && target.getBoundingClientRect().top < bar.offsetHeight)
        target.scrollIntoView({block:'start'});
    });
  });
})();
