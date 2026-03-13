const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.form-panel');

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    const target = tab.dataset.target;

    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });

    panels.forEach((panel) => {
      const active = panel.id === target;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  });
}

const formSuccess = document.getElementById('formSuccess');
const forms = document.querySelectorAll('form');

for (const form of forms) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();

    if (formSuccess) {
      formSuccess.hidden = false;
    }
  });
}
