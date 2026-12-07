/*global dotclear */
'use strict';

dotclear.ready(() => {
  const localStorageName = 'themeSwitchHelper_mode';
  const validModes = new Set(['auto', 'light', 'dark']);

  const switcher = document.getElementById('themeSwitchHelper');
  const buttons = {
    auto: document.getElementById('autoSwitch'),
    light: document.getElementById('lightSwitch'),
    dark: document.getElementById('darkSwitch'),
  };

  const applyHtmlScheme = (mode) => {
    const html = document.documentElement;
    if (mode === 'auto') {
      html.style.setProperty('color-scheme', 'light dark');
      html.classList.remove('light', 'dark');
      return;
    }

    html.style.setProperty('color-scheme', mode);
    html.classList.toggle('light', mode === 'light');
    html.classList.toggle('dark', mode === 'dark');
  };

  const updateButtonsState = (selectedMode) => {
    if (!switcher) {
      return;
    }

    for (const [mode, btn] of Object.entries(buttons)) {
      btn?.classList.toggle('active', mode === selectedMode);
    }
  };

  const switchMode = (mode, save = true) => {
    const setmode = validModes.has(mode) ? mode : 'auto';
    applyHtmlScheme(setmode);

    if (save) {
      if (setmode === 'auto') {
        localStorage.removeItem(localStorageName);
      } else {
        localStorage.setItem(localStorageName, setmode);
      }

      updateButtonsState(setmode);
    }
  };

  // Restaurer le choix enregistré
  const savedMode = localStorage.getItem(localStorageName);
  switchMode(savedMode ?? 'auto', true);

  // Écouteurs des boutons si le widget est présent
  if (switcher) {
    buttons.auto?.addEventListener('click', (event) => {
      event.preventDefault();
      switchMode('auto', true);
    });
    buttons.light?.addEventListener('click', (event) => {
      event.preventDefault();
      switchMode('light', true);
    });
    buttons.dark?.addEventListener('click', (event) => {
      event.preventDefault();
      switchMode('dark', true);
    });
  }

  // Suivre les changements système uniquement quand aucun mode n'est forcé
  const handleSystemChange = () => {
    if (!localStorage.getItem(localStorageName)) {
      applyHtmlScheme('auto');
      updateButtonsState('auto');
    }
  };

  globalThis?.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', handleSystemChange);
  globalThis?.matchMedia('(prefers-color-scheme: light)').addEventListener('change', handleSystemChange);
});
