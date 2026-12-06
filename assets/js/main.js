(() => {
  const mainNav = document.querySelector(".main-nav");
  const mobileNav = document.getElementById("mobileMenu");
  if (mainNav) {
    mainNav.innerHTML = '<a href="/">Home</a><a href="/study">Study in Germany</a><a href="/ausbildung">Ausbildung</a><a href="/work">Work in Germany</a><a href="/tools/chancenkarte/">Chancenkarte</a><a href="/profile/">About us</a><a class="nav-signup" href="https://app.nachgermany.com">Start your Germany journey →</a>';
  }
  if (mobileNav) {
    mobileNav.innerHTML = '<a href="/">Home</a><a href="/study">Study in Germany</a><a href="/ausbildung">Ausbildung</a><a href="/work">Work in Germany</a><a href="/tools/chancenkarte/">Chancenkarte</a><a href="/profile/">About us</a><a class="mobile-signup" href="https://app.nachgermany.com">Start your Germany journey →</a>';
  }

  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mobileMenu.setAttribute("aria-hidden", "true");
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const active = mobileMenu.classList.toggle("open");
      document.body.classList.toggle("menu-open", active);
      menuToggle.setAttribute("aria-expanded", active ? "true" : "false");
      menuToggle.setAttribute("aria-label", active ? "Close menu" : "Open menu");
      mobileMenu.setAttribute("aria-hidden", active ? "false" : "true");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  const finder = document.querySelector("[data-pathway-finder]");
  if (finder) {
    const questions = [
      ["What is your highest educational qualification?", ["Secondary School Certificate", "Vocational Qualification", "Bachelor's Degree", "Master's Degree", "PhD", "Other"]],
      ["Which statement best describes your current situation?", ["I am currently studying.", "I have completed my education.", "I have professional work experience.", "I am looking for vocational training.", "I am looking for opportunities to continue my education."]],
      ["What would you like to achieve in Germany?", ["Study at a German university.", "Start vocational training (Ausbildung).", "Find qualified employment.", "Explore the Chancenkarte.", "I am not sure yet. Help me find the right pathway."]]
    ];
    const answers = [];
    const recommend = () => {
      const goal = answers[2] || "";
      if (goal.includes("university")) return ["Study in Germany", "A university pathway may be worth exploring. Check programme requirements, language evidence and how your qualification is assessed.", "/study"];
      if (goal.includes("vocational")) return ["Ausbildung in Germany", "Vocational training may be a useful route to explore. Focus on German language preparation, occupations and training applications.", "/ausbildung"];
      if (goal.includes("employment")) return ["Work in Germany", "A qualified-employment route may be relevant. Review recognition, experience and the requirements for your target profession.", "/work"];
      if (goal.includes("Chancenkarte")) return ["Chancenkarte", "The opportunity-card route may be worth investigating. Review the current points and evidence requirements before you act.", "/tools/chancenkarte/"];
      return ["More than one pathway may fit", "Your answers do not point to one clear route yet. Continue to the portal to organise your profile and explore the options in more detail.", "/tools/"];
    };
    const portalUrl = () => {
      const [pathway] = recommend();
      const params = new URLSearchParams({ education: answers[0] || "", situation: answers[1] || "", goal: answers[2] || "", pathway });
      return `https://app.nachgermany.com/?${params.toString()}`;
    };
    const render = step => {
      if (step === 3) {
        const [pathway, explanation, link] = recommend();
        finder.innerHTML = `<div class="finder-result"><span class="result-tag">Your suggested direction</span><h3>${pathway}</h3><p>${explanation}</p><a class="button button-red" href="${portalUrl()}">Continue to your application →</a><a class="text-link" href="${link}">Explore this pathway first →</a><p class="finder-disclaimer">This is an initial orientation only. It is not a formal eligibility, admission, employment or visa decision.</p></div>`;
        return;
      }
      const [question, options] = questions[step];
      finder.innerHTML = `<div class="finder-progress"><span>Step ${step + 1} of 3</span><i><b style="width:${((step + 1) / 3) * 100}%"></b></i></div><h3>${question}</h3><div class="answer-grid">${options.map(option => `<button type="button" data-answer="${option}">${option}</button>`).join("")}</div>${step ? '<div class="finder-controls"><button type="button" class="button button-secondary" data-back>Back</button><a href="https://app.nachgermany.com" class="text-link">Skip assessment →</a></div>' : '<div class="finder-controls"><span></span><a href="https://app.nachgermany.com" class="text-link">Skip assessment →</a></div>'}`;
      finder.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => { answers[step] = button.dataset.answer; render(step + 1); }));
      finder.querySelector("[data-back]")?.addEventListener("click", () => render(step - 1));
    };
    render(0);
  }

  document.querySelectorAll("[data-carousel]").forEach(carousel => {
    const track = carousel.querySelector(".carousel-track");
    const slides = track ? Array.from(track.children) : [];
    const previous = carousel.querySelector("[data-carousel-prev]");
    const next = carousel.querySelector("[data-carousel-next]");
    const dots = carousel.querySelector("[data-carousel-dots]");

    if (!track || !slides.length || !previous || !next || !dots) return;

    let current = 0;
    let startX = 0;

    slides.forEach((slide, index) => {
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", `${index + 1} of ${slides.length}`);
      slide.setAttribute("aria-hidden", index === 0 ? "false" : "true");
      slide.inert = index !== 0;

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Show slide ${index + 1}`);
      dot.addEventListener("click", () => showSlide(index));
      dots.appendChild(dot);
    });

    function showSlide(index) {
      current = Math.max(0, Math.min(index, slides.length - 1));
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === current;
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        slide.inert = !active;
      });
      Array.from(dots.children).forEach((dot, dotIndex) => {
        const active = dotIndex === current;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
      previous.disabled = current === 0;
      next.disabled = current === slides.length - 1;
    }

    previous.addEventListener("click", () => showSlide(current - 1));
    next.addEventListener("click", () => showSlide(current + 1));
    carousel.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(current - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(current + 1);
      }
    });
    carousel.addEventListener("touchstart", event => {
      startX = event.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", event => {
      const distance = event.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 45) showSlide(current + (distance < 0 ? 1 : -1));
    }, { passive: true });

    carousel.tabIndex = 0;
    showSlide(0);
  });

  const evaluationForm = document.getElementById("evaluationForm");
  const evaluationSuccess = document.getElementById("evaluationSuccess");

  if (evaluationForm && evaluationSuccess) {
    const submitButton = evaluationForm.querySelector(".form-submit");
    const status = document.getElementById("formStatus");
    const fields = {
      firstName: {
        input: document.getElementById("firstName"),
        error: document.getElementById("firstNameError"),
        message: "Please enter your first name."
      },
      email: {
        input: document.getElementById("email"),
        error: document.getElementById("emailError"),
        message: "Please enter a valid email address."
      },
      phone: {
        input: document.getElementById("phone"),
        error: document.getElementById("phoneError"),
        message: "Please enter a valid international phone number."
      }
    };
    const typeGroup = evaluationForm.querySelector("fieldset");
    const typeError = document.getElementById("applicationTypeError");

    const setError = (field, message) => {
      field.error.textContent = message;
      field.error.hidden = false;
      field.input.closest(".form-field").classList.add("has-error");
    };

    const clearError = field => {
      field.error.textContent = "";
      field.error.hidden = true;
      field.input.closest(".form-field").classList.remove("has-error");
    };

    const clearTypeError = () => {
      typeError.textContent = "";
      typeError.hidden = true;
      typeGroup.classList.remove("has-error");
    };

    const validate = () => {
      let firstInvalid = null;
      Object.values(fields).forEach(clearError);
      clearTypeError();
      status.textContent = "";

      const firstName = fields.firstName.input.value.trim();
      const email = fields.email.input.value.trim();
      const phone = fields.phone.input.value.trim();
      const phoneDigits = phone.replace(/\D/g, "");
      const selectedType = evaluationForm.querySelector("input[name='applicationType']:checked");

      if (!firstName) {
        setError(fields.firstName, fields.firstName.message);
        firstInvalid = firstInvalid || fields.firstName.input;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError(fields.email, fields.email.message);
        firstInvalid = firstInvalid || fields.email.input;
      }
      if (!/^[+()\d][\d\s().-]{6,}$/.test(phone) || phoneDigits.length < 7) {
        setError(fields.phone, fields.phone.message);
        firstInvalid = firstInvalid || fields.phone.input;
      }
      if (!selectedType) {
        typeError.textContent = "Please choose an application type.";
        typeError.hidden = false;
        typeGroup.classList.add("has-error");
        firstInvalid = firstInvalid || typeGroup.querySelector("input");
      }

      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    evaluationForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (!validate()) return;

      submitButton.disabled = true;
      submitButton.textContent = "Preparing your evaluation…";
      evaluationForm.setAttribute("aria-busy", "true");

      try {
        /*
         * No public endpoint exists in this repository. A future endpoint can
         * be connected with data-endpoint without exposing credentials here.
         */
        const endpoint = evaluationForm.dataset.endpoint;
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(evaluationForm)))
          });
          if (!response.ok) throw new Error("Submission failed");
        } else {
          await new Promise(resolve => window.setTimeout(resolve, 350));
        }
        evaluationForm.hidden = true;
        evaluationSuccess.hidden = false;
      } catch (error) {
        submitButton.disabled = false;
        submitButton.textContent = "Get my free evaluation";
        evaluationForm.removeAttribute("aria-busy");
        status.textContent = "We could not prepare the confirmation. Please try again.";
      }
    });
  }

  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const expanded = question.getAttribute("aria-expanded") === "true";
      faqQuestions.forEach(otherQuestion => {
        const answer = document.getElementById(otherQuestion.getAttribute("aria-controls"));
        const isCurrent = otherQuestion === question;
        otherQuestion.setAttribute("aria-expanded", isCurrent && !expanded ? "true" : "false");
        if (answer) answer.hidden = !(isCurrent && !expanded);
      });
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .12 });
    revealItems.forEach(item => {
      item.classList.add("reveal-hidden");
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add("reveal-visible"));
  }
})();
