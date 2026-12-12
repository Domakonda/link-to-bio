// Reusable quiz component.
//
// Markup: <div class="quiz" data-layout="list|inline"><script type="application/json">[...]</script></div>
// Each question: { "q": "prompt", "options": ["a", "b"], "answer": 0, "why": "explanation" }
// Feedback is immediate. All text is inserted with textContent.
//
// Recall boxes: <div class="recall"><textarea></textarea><button>Reveal</button><div hidden>answer</div></div>

function renderQuiz(root) {
  const data = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const inline = root.dataset.layout === "inline";
  const score = document.createElement("p");
  score.className = "quiz-score";
  score.setAttribute("aria-live", "polite");
  let answered = 0;
  let right = 0;

  data.forEach((item, index) => {
    const box = document.createElement("div");
    box.className = "quiz-q";
    const prompt = document.createElement("p");
    prompt.className = "prompt";
    prompt.textContent = `${index + 1}. ${item.q}`;
    const options = document.createElement("div");
    options.className = inline ? "quiz-options inline" : "quiz-options";
    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    feedback.setAttribute("aria-live", "polite");

    item.options.forEach((text, choice) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.addEventListener("click", () => {
        const correct = choice === item.answer;
        button.dataset.result = correct ? "right" : "wrong";
        if (!correct) {
          feedback.textContent = "Not quite. Think again, then try another answer.";
          button.disabled = true;
          return;
        }
        options.querySelectorAll("button").forEach((b) => (b.disabled = true));
        feedback.textContent = `Right. ${item.why}`;
        if (!box.dataset.done) {
          box.dataset.done = "1";
          answered += 1;
          if (!options.querySelector('[data-result="wrong"]')) right += 1;
          if (answered === data.length) {
            score.textContent = `First-try score: ${right} of ${data.length}.`;
          }
        }
      });
      options.append(button);
    });

    box.append(prompt, options, feedback);
    root.append(box);
  });
  root.append(score);
}

function renderRecall(root) {
  const button = root.querySelector("button");
  const answer = root.querySelector("[hidden]");
  button.addEventListener("click", () => {
    answer.hidden = false;
    button.disabled = true;
    button.textContent = "Compare your answer";
  });
}

document.querySelectorAll(".quiz").forEach(renderQuiz);
document.querySelectorAll(".recall").forEach(renderRecall);
