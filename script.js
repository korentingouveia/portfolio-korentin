const tabButtons = [...document.querySelectorAll('[data-tab]')];
const panels = [...document.querySelectorAll('.panel')];

function selectTab(id) {
  panels.forEach((panel) => {
    const active = panel.id === id;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
  document.querySelectorAll('[role="tab"]').forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.tab === id)));
  history.replaceState(null, '', `#${id}`);
}

tabButtons.forEach((button) => button.addEventListener('click', () => selectTab(button.dataset.tab)));
const initial = location.hash.slice(1);
if (panels.some((panel) => panel.id === initial)) selectTab(initial);
