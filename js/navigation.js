export function initNavigation(showToast) {
  const taskbar = document.querySelector('#taskbar-open');
  const progressCount = document.querySelector('#explore-count');
  const progressFill = document.querySelector('#explore-fill');
  const storageKey = 'novita-museum-opened';
  let opened = [];
  try { opened = JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { opened = []; }
  const updateProgress = () => {
    if (progressCount) progressCount.textContent = `${opened.length} / 7 opened`;
    if (progressFill) progressFill.style.width = `${Math.min(100, opened.length / 7 * 100)}%`;
  };
  updateProgress();
  document.querySelectorAll('[data-window]').forEach(button => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.window);
      document.querySelectorAll('.app-window').forEach(win => win.classList.add('hidden'));
      target.classList.remove('hidden');
      if (!opened.includes(target.id)) {
        opened.push(target.id);
        try { localStorage.setItem(storageKey, JSON.stringify(opened)); } catch { /* storage may be unavailable */ }
        updateProgress();
      }
      taskbar.textContent = button.innerText.replace(/\s+/g, ' ').trim() + ' is open';
    });
  });
  document.querySelectorAll('.close-window').forEach(button => {
    button.addEventListener('click', () => {
      button.closest('.app-window').classList.add('hidden');
      taskbar.textContent = 'The museum is open ♡';
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.app-window').forEach(win => win.classList.add('hidden'));
      document.querySelector('#lightbox')?.classList.add('hidden');
    }
  });
}
