(() => {
  "use strict";
  const key = "lnia-guide-git-preparation-v1";
  const container = document.querySelector('[data-checklist="preparation"]');
  if (!container) return;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch { localStorage.removeItem(key); }
  const inputs = [...container.querySelectorAll('input[type="checkbox"]')];
  const status = document.querySelector('[data-checklist-status="preparation"]');
  const render = () => {
    const done = inputs.filter(input => input.checked).length;
    if (status) status.textContent = `${done} préparation${done > 1 ? "s" : ""} confirmée${done > 1 ? "s" : ""} sur ${inputs.length}.`;
    try { localStorage.setItem(key, JSON.stringify(Object.fromEntries(inputs.map(input => [input.value, input.checked])))); } catch { /* mode privé */ }
    window.dispatchEvent(new CustomEvent("lnia-progress-change"));
  };
  inputs.forEach(input => {
    input.checked = Boolean(saved[input.value]);
    input.addEventListener("change", render);
  });
  render();
})();
