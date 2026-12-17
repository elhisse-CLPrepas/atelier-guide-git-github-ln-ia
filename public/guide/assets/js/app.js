(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const storage = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* mode privé */ }
    }
  };

  function toast(message) {
    const element = $("#toast");
    if (!element) return;
    element.textContent = message;
    element.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => element.classList.remove("show"), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text.trim());
      toast("Texte copié");
    } catch {
      toast("Copie indisponible : sélectionnez le texte");
    }
  }

  async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`${path} : HTTP ${response.status}`);
    return response.json();
  }

  function createCommandCard(item) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.search = `${item.commande} ${item.intention} ${item.preuve}`.toLocaleLowerCase("fr");
    const number = document.createElement("p");
    number.className = "card-number";
    number.textContent = `COMMANDE ${item.numero}`;
    const title = document.createElement("h3");
    title.textContent = item.commande;
    const intention = document.createElement("p");
    intention.textContent = item.intention;
    const pre = document.createElement("pre");
    const code = document.createElement("code");
    code.textContent = item.exemple;
    pre.append(code);
    const footer = document.createElement("div");
    footer.className = "card-footer";
    const proof = document.createElement("small");
    proof.textContent = `Preuve : ${item.preuve}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    button.textContent = "Copier";
    button.addEventListener("click", () => copyText(item.exemple));
    footer.append(proof, button);
    card.append(number, title, intention, pre, footer);
    return card;
  }

  async function renderCommands() {
    const list = $("#command-list");
    if (!list) return;
    const items = await loadJson("./data/commandes.json");
    items.forEach(item => list.append(createCommandCard(item)));
    const input = $("#command-search");
    const empty = $("#command-empty");
    input.addEventListener("input", () => {
      const query = input.value.trim().toLocaleLowerCase("fr");
      let visible = 0;
      list.querySelectorAll(".card").forEach(card => {
        const match = card.dataset.search.includes(query);
        card.hidden = !match;
        if (match) visible += 1;
      });
      empty.hidden = visible !== 0;
    });
  }

  async function renderSteps() {
    const list = $("#steps-list");
    if (!list) return;
    const steps = await loadJson("./data/etapes.json");
    const saved = storage.get("lnia-guide-git-steps-v1", {});
    steps.forEach(item => {
      const details = document.createElement("details");
      details.className = "step";
      const summary = document.createElement("summary");
      const number = document.createElement("span");
      number.className = "step-number";
      number.textContent = item.numero;
      const title = document.createElement("span");
      title.textContent = item.titre;
      const check = document.createElement("input");
      check.type = "checkbox";
      check.className = "step-check step-done";
      check.checked = Boolean(saved[item.numero]);
      check.setAttribute("aria-label", `Marquer l’étape ${item.numero} comme terminée`);
      check.addEventListener("click", event => event.stopPropagation());
      check.addEventListener("change", () => {
        saved[item.numero] = check.checked;
        storage.set("lnia-guide-git-steps-v1", saved);
        updateStepProgress();
      });
      summary.append(number, title, check);
      const content = document.createElement("div");
      content.className = "step-content";
      const action = document.createElement("p");
      action.textContent = item.action;
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = item.commandes;
      pre.append(code);
      const proof = document.createElement("p");
      proof.className = "step-proof";
      proof.textContent = `Preuve attendue : ${item.preuve}`;
      content.append(action, pre, proof);
      details.append(summary, content);
      list.append(details);
    });
    updateStepProgress();
    $("[data-reset-steps]").addEventListener("click", () => {
      if (!confirm("Réinitialiser uniquement la progression des quatorze étapes sur cet appareil ?")) return;
      storage.set("lnia-guide-git-steps-v1", {});
      list.querySelectorAll(".step-check").forEach(input => { input.checked = false; });
      updateStepProgress();
    });
  }

  function updateStepProgress() {
    const checks = [...document.querySelectorAll(".step-check")];
    const done = checks.filter(input => input.checked).length;
    const percent = checks.length ? Math.round(done / checks.length * 100) : 0;
    const label = $("[data-step-label]");
    const bar = $("[data-step-bar]");
    if (label) label.textContent = `${done} / ${checks.length}`;
    if (bar) bar.style.width = `${percent}%`;
    updateGlobalProgress();
  }

  async function renderPrompts() {
    const list = $("#prompt-list");
    if (!list) return;
    const prompts = await loadJson("./data/prompts.json");
    prompts.forEach(item => {
      const article = document.createElement("article");
      article.className = "prompt";
      const header = document.createElement("div");
      header.className = "prompt-header";
      const title = document.createElement("h3");
      title.textContent = `${item.numero}. ${item.titre}`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-button";
      button.textContent = "Copier le prompt";
      button.addEventListener("click", () => copyText(item.contenu));
      header.append(title, button);
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = item.contenu;
      pre.append(code);
      article.append(header, pre);
      list.append(article);
    });
  }

  async function renderErrors() {
    const list = $("#error-list");
    if (!list) return;
    const errors = await loadJson("./data/erreurs.json");
    errors.forEach(item => {
      const article = document.createElement("article");
      article.className = "diagnostic";
      article.dataset.search = `${item.symptome} ${item.cause} ${item.action}`.toLocaleLowerCase("fr");
      const title = document.createElement("h3");
      title.textContent = item.symptome;
      const cause = document.createElement("p");
      cause.innerHTML = "<strong>Cause probable :</strong> ";
      cause.append(document.createTextNode(item.cause));
      const action = document.createElement("p");
      action.innerHTML = "<strong>Action constructive :</strong> ";
      action.append(document.createTextNode(item.action));
      article.append(title, cause, action);
      list.append(article);
    });
    $("#error-search").addEventListener("input", event => {
      const query = event.target.value.trim().toLocaleLowerCase("fr");
      list.querySelectorAll(".diagnostic").forEach(item => { item.hidden = !item.dataset.search.includes(query); });
    });
  }

  function configurePathLab() {
    const button = $("#path-test");
    if (!button) return;
    button.addEventListener("click", () => {
      const path = $("#path-input").value.trim();
      const repo = $("#repo-input").value.trim() || "mini-site-v2";
      const result = $("#path-result");
      const absolute = path.startsWith("/");
      result.className = `result ${absolute ? "bad" : "good"}`;
      result.textContent = absolute
        ? `À corriger : ${path} vise la racine du domaine et peut ignorer /${repo}/. Essayez .${path}`
        : `Compatible : ${path} sera résolu depuis le sous-dossier /${repo}/. Vérifiez aussi la casse exacte.`;
    });
  }

  function updateGlobalProgress() {
    const preparation = [...document.querySelectorAll('[data-checklist="preparation"] input')];
    const steps = [...document.querySelectorAll(".step-check")];
    const all = [...preparation, ...steps];
    const done = all.filter(item => item.checked).length;
    const percent = all.length ? Math.round(done / all.length * 100) : 0;
    const label = $("[data-global-label]");
    const bar = $("[data-global-bar]");
    if (label) label.textContent = `${percent} %`;
    if (bar) bar.style.width = `${percent}%`;
  }

  function configureNavigation() {
    const button = $(".menu-button");
    const nav = $(".navigation");
    if (!button || !nav) return;
    button.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-copy-target]");
    if (!button) return;
    const target = document.getElementById(button.dataset.copyTarget);
    if (target) copyText(target.textContent);
  });

  window.addEventListener("lnia-progress-change", updateGlobalProgress);
  configureNavigation();
  configurePathLab();
  Promise.all([renderCommands(), renderSteps(), renderPrompts(), renderErrors()])
    .catch(error => {
      console.error(error);
      toast("Une ressource pédagogique n’a pas pu être chargée");
    });
})();
