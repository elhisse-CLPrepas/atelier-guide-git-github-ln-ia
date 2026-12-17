(() => {
  "use strict";
  const form = document.querySelector("#quiz-form");
  const result = document.querySelector("#quiz-result");
  if (!form || !result) return;
  let questions = [];

  async function init() {
    const response = await fetch("./data/quiz.json");
    if (!response.ok) throw new Error(`Quiz HTTP ${response.status}`);
    questions = await response.json();
    questions.forEach((item, index) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "question";
      fieldset.dataset.question = item.id;
      const legend = document.createElement("legend");
      legend.textContent = `${index + 1}. ${item.question}`;
      fieldset.append(legend);
      item.options.forEach((option, optionIndex) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q${item.id}`;
        input.value = optionIndex;
        label.append(input, document.createTextNode(option));
        fieldset.append(label);
      });
      const feedback = document.createElement("p");
      feedback.className = "feedback";
      feedback.setAttribute("aria-live", "polite");
      fieldset.append(feedback);
      form.append(fieldset);
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    questions.forEach(item => {
      const fieldset = form.querySelector(`[data-question="${item.id}"]`);
      const selected = form.querySelector(`input[name="q${item.id}"]:checked`);
      const correct = selected && Number(selected.value) === item.correct;
      fieldset.classList.toggle("correct", Boolean(correct));
      fieldset.classList.toggle("incorrect", !correct);
      fieldset.querySelector(".feedback").textContent = `${correct ? "Correct." : "À revoir."} ${item.explication}`;
      if (correct) score += 1;
    });
    const percent = Math.round(score / questions.length * 100);
    result.textContent = `Score : ${score} / ${questions.length} — ${percent} %. ${score === questions.length ? "Maîtrise théorique complète ; vérifiez maintenant les preuves pratiques." : "Relisez les corrections puis recommencez."}`;
    try { localStorage.setItem("lnia-guide-git-quiz-v1", JSON.stringify({ score, total: questions.length })); } catch { /* mode privé */ }
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelector("[data-reset-quiz]")?.addEventListener("click", () => {
    form.reset();
    form.querySelectorAll(".question").forEach(item => {
      item.classList.remove("correct", "incorrect");
      item.querySelector(".feedback").textContent = "";
    });
    result.textContent = "";
    localStorage.removeItem("lnia-guide-git-quiz-v1");
  });

  init().catch(error => {
    console.error(error);
    result.textContent = "Le quiz nécessite un serveur local pour charger ses données.";
  });
})();
