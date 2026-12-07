(() => {
  const mode = localStorage.getItem('themeSwitchHelper_mode');
  if (!(mode === 'light' || mode === 'dark')) {
    return;
  }

  const html = document.documentElement;
  html.classList.add(mode);
  html.style.setProperty('color-scheme', mode);
})();
