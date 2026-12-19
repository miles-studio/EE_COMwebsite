/* Progressive enhancement: navigation and article content work without JavaScript. */
(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('[data-theme-toggle]');
  const syncThemeLabel = () => {
    const dark = root.dataset.theme === 'dark';
    themeButton?.setAttribute('aria-pressed', String(dark));
    themeButton?.setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
  };
  syncThemeLabel();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('ee-theme', root.dataset.theme); } catch { /* Private browser mode. */ }
    syncThemeLabel();
  });

  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => {
    nav?.setAttribute('data-open', 'false');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', '打开导航菜单');
  };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    nav?.setAttribute('data-open', String(open));
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  });
  document.addEventListener('click', e => {
    if (!nav?.contains(e.target) && !menuButton?.contains(e.target)) closeMenu();
  });

  document.querySelectorAll('[data-filter-root]').forEach(section => {
    const input = section.querySelector('[data-filter-search]');
    const buttons = [...section.querySelectorAll('[data-category-button]')];
    const cards = [...section.querySelectorAll('[data-filter-item]')];
    const count = section.querySelector('[data-filter-count]');
    const empty = section.querySelector('[data-filter-empty]');
    let category = '全部';
    const render = () => {
      const query = (input?.value || '').trim().toLocaleLowerCase();
      let matched = 0;
      for (const card of cards) {
        const visible = (category === '全部' || card.dataset.category === category)
          && (card.dataset.search || '').toLocaleLowerCase().includes(query);
        card.hidden = !visible;
        if (visible) matched++;
      }
      if (count) count.textContent = `${matched} 项内容${query ? ' · 搜索结果' : ''}`;
      if (empty) empty.hidden = matched !== 0;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.categoryButton === category)));
    };
    buttons.forEach(button => button.addEventListener('click', () => { category = button.dataset.categoryButton; render(); }));
    input?.addEventListener('input', render);
    section.querySelector('[data-filter-reset]')?.addEventListener('click', () => {
      category = '全部'; if (input) input.value = ''; render(); input?.focus();
    });
    render();
  });

  const dialog = document.querySelector('#search-dialog');
  const searchInput = document.querySelector('#global-search');
  const results = document.querySelector('#search-results');
  let entries = [];
  try { entries = JSON.parse(document.querySelector('#search-data')?.textContent || '[]'); } catch { /* Fail safely. */ }
  const renderSearch = () => {
    if (!results) return;
    const q = (searchInput?.value || '').trim().toLocaleLowerCase();
    const matches = entries.filter(x => `${x.title} ${x.summary} ${x.category} ${x.keywords}`.toLocaleLowerCase().includes(q)).slice(0, 15);
    results.replaceChildren();
    if (!matches.length) {
      const message = document.createElement('p'); message.className = 'search-empty';
      message.textContent = '没有找到相关内容，试试“电路”“仿真”或“申请”。'; results.append(message);
    }
    for (const entry of matches) {
      if (!/^[a-z0-9-]+\.html$/.test(entry.href) && !/^https:\/\/github\.com\/xiaoyzhong\/(?:csu-electrical-engineering|csu-power-electronic-class-design|Relay-Protection-Course-Design-at-Central-South-University)(?:\/|$)/.test(entry.href)) continue;
      const a = document.createElement('a'); a.className = 'search-result'; a.href = entry.href; if (entry.href.startsWith('https://')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      const title = document.createElement('strong'); title.textContent = entry.title;
      const category = document.createElement('span'); category.textContent = entry.category;
      const description = document.createElement('p'); description.textContent = entry.summary;
      a.append(title, category, description); results.append(a);
    }
  };
  let opener = null;
  const openSearch = () => {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    closeMenu(); opener = document.activeElement; searchInput.value = ''; renderSearch();
    if (!dialog.open) dialog.showModal(); searchInput.focus();
  };
  document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', openSearch));
  document.querySelector('[data-close-search]')?.addEventListener('click', () => dialog?.close());
  searchInput?.addEventListener('input', renderSearch);
  dialog?.addEventListener('click', e => { if(e.target === dialog) {const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();} });
  dialog?.addEventListener('close', () => { if (opener instanceof HTMLElement) opener.focus(); });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeMenu(); if (dialog?.open) dialog.close(); }
    if (e.key === 'ArrowDown' && document.activeElement === searchInput) {e.preventDefault();results?.querySelector('a')?.focus();}
  });
})();
