try { document.documentElement.dataset.theme = localStorage.getItem('ee-theme') === 'dark' ? 'dark' : 'light'; } catch { document.documentElement.dataset.theme = 'light'; }
