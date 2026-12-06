(() => {
  const card = document.getElementById("route-finder");
  if (!card) return;

  const routeOptions = [
    { value: "study", label: "Study at a university", icon: "01" },
    { value: "ausbildung", label: "Start an Ausbildung", icon: "02" },
    { value: "work", label: "Work in Germany", icon: "03" }
  ];

  const questions = {
    study: [
      { title: "What best describes your education?", help: "This helps us point you towards the right study information.", options: ["I already have a Bachelor's degree", "I am finishing my Bachelor's degree", "I have a school-leaving qualification", "I am still exploring my options"] },
      { title: "Which teaching language are you considering?", help: "You can refine this later when you compare specific programmes.", options: ["English-taught programmes", "German-taught programmes", "I am open to both", "I have not decided yet"] }
    ],
    ausbildung: [
      { title: "What is your current education or experience?", help: "Ausbildung requirements depend on the occupation and training provider.", options: ["I have a school-leaving qualification", "I have vocational training", "I have relevant work experience", "I am currently studying"] },
      { title: "How would you describe your German?", help: "German is important for many vocational training routes; exact requirements vary.", options: ["A1–A2 / beginner", "B1 / intermediate", "B2 or higher", "I am still learning"] }
    ],
    work: [
      { title: "What qualification or experience do you have?", help: "Different work routes can apply depending on your qualification and occupation.", options: ["A university degree", "A vocational qualification", "Relevant professional experience", "I am still building my profile"] },
      { title: "How would you describe your German?", help: "Language expectations vary by profession, employer and residence route.", options: ["A1–A2 / beginner", "B1–B2 / intermediate", "C1 or higher", "I mainly work in English"] }
    ]
  };

  const routeMeta = {
    study: { title: "Your starting point: Study in Germany", copy: "Start by checking programme requirements, subject fit, grades, credits and language evidence. Then build a shortlist that matches your academic background.", href: "/study", label: "Study in Germany" },
    ausbildung: { title: "Your starting point: Ausbildung", copy: "Start by exploring occupations, German-language expectations and training providers. Your next step is to compare roles and prepare a realistic application plan.", href: "/ausbildung", label: "Ausbildung" },
    work: { title: "Your starting point: Work in Germany", copy: "Start by mapping your qualification to the roles you want, then check recognition, job requirements and which residence route may apply.", href: "/work", label: "Work in Germany" }
  };

  const els = {
    stepLabel: document.getElementById("routeFinderStepLabel"),
    progressText: document.getElementById("routeFinderProgressText"),
    progressBar: document.getElementById("routeFinderProgressBar"),
    question: document.getElementById("routeFinderQuestion"),
    count: card.querySelector(".route-finder-question-count"),
    title: document.getElementById("routeFinderQuestionTitle"),
    help: document.getElementById("routeFinderQuestionHelp"),
    options: document.getElementById("routeFinderOptions"),
    controls: document.getElementById("routeFinderControls"),
    back: document.getElementById("routeFinderBack"),
    next: document.getElementById("routeFinderNext"),
    result: document.getElementById("routeFinderResult"),
    resultTitle: document.getElementById("routeFinderResultTitle"),
    resultCopy: document.getElementById("routeFinderResultCopy"),
    summary: document.getElementById("routeFinderSummary"),
    guide: document.getElementById("routeFinderGuideLink"),
    restart: document.getElementById("routeFinderRestart")
  };

  const state = { step: 0, answers: [null, null, null] };
  const totalSteps = 3;

  const getOptions = () => state.step === 0
    ? routeOptions
    : questions[state.answers[0].value][state.step - 1].options.map((label, index) => ({ value: label, label, icon: String(index + 1).padStart(2, "0") }));

  const getQuestion = () => {
    if (state.step === 0) return {
      title: "What would you like to do in Germany?",
      help: "Choose the route you want to explore first. You can review other routes later."
    };
    return questions[state.answers[0].value][state.step - 1];
  };

  const render = () => {
    const stepNumber = state.step + 1;
    const question = getQuestion();
    const options = getOptions();
    const selected = state.answers[state.step]?.value;
    els.stepLabel.textContent = `STEP ${stepNumber} OF ${totalSteps}`;
    els.progressText.textContent = `${Math.round((state.step / totalSteps) * 100)}% complete`;
    els.progressBar.style.width = `${(state.step / totalSteps) * 100}%`;
    els.count.textContent = `QUESTION ${String(stepNumber).padStart(2, "0")}`;
    els.title.textContent = question.title;
    els.help.textContent = question.help;
    els.options.replaceChildren();

    options.forEach(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "route-finder-option";
      button.setAttribute("aria-pressed", String(selected === option.value));
      button.innerHTML = `<span class="route-finder-option-mark" aria-hidden="true">${option.icon}</span><span>${option.label}</span>`;
      button.addEventListener("click", () => {
        state.answers[state.step] = option;
        if (state.step === 0) state.answers[1] = state.answers[2] = null;
        render();
        els.next.focus();
      });
      els.options.append(button);
    });

    els.back.disabled = state.step === 0;
    els.next.disabled = !state.answers[state.step];
    els.next.innerHTML = state.step === totalSteps - 1 ? 'See my route <span aria-hidden="true">→</span>' : 'Continue <span aria-hidden="true">→</span>';
    els.progressBar.style.width = `${((state.step + 1) / totalSteps) * 100}%`;
    els.progressText.textContent = `${Math.round(((state.step + 1) / totalSteps) * 100)}% of questions`;
  };

  const showResult = () => {
    const route = routeMeta[state.answers[0].value];
    const background = state.answers[1].label;
    const language = state.answers[2].label;
    els.question.hidden = true;
    els.controls.hidden = true;
    els.result.hidden = false;
    els.stepLabel.textContent = "ROUTE COMPLETE";
    els.progressText.textContent = "3 of 3 answered";
    els.progressBar.style.width = "100%";
    els.resultTitle.textContent = route.title;
    els.resultCopy.textContent = route.copy;
    els.summary.innerHTML = "";
    [["Your route", route.label], ["Your background", background], ["Language", language]].forEach(([term, value]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = term;
      dd.textContent = value;
      row.append(dt, dd);
      els.summary.append(row);
    });
    els.guide.href = route.href;
    els.guide.textContent = `Explore the ${route.label} guide`;
    els.resultTitle.focus?.();
  };

  els.next.addEventListener("click", () => {
    if (!state.answers[state.step]) return;
    if (state.step === totalSteps - 1) showResult();
    else {
      state.step += 1;
      render();
      els.title.focus?.();
    }
  });

  els.back.addEventListener("click", () => {
    if (state.step === 0) return;
    state.step -= 1;
    render();
  });

  els.restart.addEventListener("click", () => {
    state.step = 0;
    state.answers = [null, null, null];
    els.result.hidden = true;
    els.question.hidden = false;
    els.controls.hidden = false;
    render();
    els.options.querySelector("button")?.focus();
  });

  render();
})();