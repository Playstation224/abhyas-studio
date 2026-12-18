
(() => {
  "use strict";

  const STORE = "abhyasStudio.v2";

  const SUBJECTS = [
    { id: "math", name: "Mathematics", icon: "📐" },
    { id: "english", name: "English", icon: "📖" },
    { id: "science", name: "Science", icon: "🔬" },
    { id: "social", name: "Social Science", icon: "🌍" }
  ];

  const BOARDS = {
    CBSE: "NCERT / CBSE",
    ICSE: "ICSE",
    MAHARASHTRA: "Maharashtra SSC"
  };

  // Initial illustrative syllabus records.
  // Expand and verify against official board documents before launch.
  const SYLLABUS = [
    {
      id: "fractions",
      board: "CBSE",
      grade: 6,
      subject: "math",
      chapter: "Fractions",
      topic: "Understanding fractions",
      objective: "Identify and compare fractions.",
      difficulty: "Beginner",
      duration: 10,
      question: "Which fraction is equivalent to 1/2?",
      options: ["2/4", "1/3", "3/5", "2/3"],
      answer: 0,
      explanation: "2/4 simplifies to 1/2."
    },
    {
      id: "integers",
      board: "CBSE",
      grade: 6,
      subject: "math",
      chapter: "Integers",
      topic: "Positive and negative numbers",
      objective: "Understand integers on a number line.",
      difficulty: "Beginner",
      duration: 12,
      question: "What is -3 + 7?",
      options: ["-10", "4", "-4", "10"],
      answer: 1,
      explanation: "Starting at -3 and moving 7 places right gives 4."
    },
    {
      id: "algebra",
      board: "CBSE",
      grade: 7,
      subject: "math",
      chapter: "Algebra",
      topic: "Simple expressions",
      objective: "Recognise variables and expressions.",
      difficulty: "Intermediate",
      duration: 12,
      question: "If x = 4, what is 2x + 3?",
      options: ["8", "10", "11", "14"],
      answer: 2,
      explanation: "2 × 4 + 3 = 11."
    },
    {
      id: "ratio",
      board: "ICSE",
      grade: 7,
      subject: "math",
      chapter: "Ratio and Proportion",
      topic: "Equivalent ratios",
      objective: "Compare quantities using ratios.",
      difficulty: "Intermediate",
      duration: 12,
      question: "What is the simplest form of 8:12?",
      options: ["2:3", "3:2", "4:5", "1:3"],
      answer: 0,
      explanation: "Divide both terms by 4 to get 2:3."
    },
    {
      id: "matter",
      board: "CBSE",
      grade: 6,
      subject: "science",
      chapter: "Materials Around Us",
      topic: "Properties of materials",
      objective: "Classify materials by observable properties.",
      difficulty: "Beginner",
      duration: 10,
      question: "Which material is transparent?",
      options: ["Clear glass", "Wood", "Cardboard", "Stone"],
      answer: 0,
      explanation: "Clear glass allows light to pass through."
    },
    {
      id: "photosynthesis",
      board: "CBSE",
      grade: 7,
      subject: "science",
      chapter: "Nutrition in Plants",
      topic: "Photosynthesis",
      objective: "Explain how plants prepare food.",
      difficulty: "Intermediate",
      duration: 15,
      question: "Which gas do plants absorb during photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
      answer: 2,
      explanation: "Plants use carbon dioxide, water and light energy to make food."
    },
    {
      id: "cells",
      board: "ICSE",
      grade: 8,
      subject: "science",
      chapter: "Cell Biology",
      topic: "Cell structure",
      objective: "Identify major cell structures.",
      difficulty: "Intermediate",
      duration: 15,
      question: "Which structure controls many cell activities?",
      options: ["Nucleus", "Cell wall", "Vacuole", "Cytoplasm"],
      answer: 0,
      explanation: "The nucleus contains genetic material and helps regulate cell activities."
    },
    {
      id: "grammar",
      board: "CBSE",
      grade: 6,
      subject: "english",
      chapter: "Grammar",
      topic: "Parts of speech",
      objective: "Identify nouns, verbs and adjectives.",
      difficulty: "Beginner",
      duration: 10,
      question: "Which word is an adjective?",
      options: ["Quickly", "Beautiful", "Run", "Teacher"],
      answer: 1,
      explanation: "Beautiful describes a noun, so it is an adjective."
    },
    {
      id: "comprehension",
      board: "ICSE",
      grade: 8,
      subject: "english",
      chapter: "Reading Skills",
      topic: "Reading comprehension",
      objective: "Identify the main idea of a passage.",
      difficulty: "Intermediate",
      duration: 15,
      question: "What is the main idea of a passage?",
      options: [
        "Its central message",
        "Its longest word",
        "Its final punctuation",
        "Its page number"
      ],
      answer: 0,
      explanation: "The main idea is what the passage is mostly about."
    },
    {
      id: "history",
      board: "MAHARASHTRA",
      grade: 7,
      subject: "social",
      chapter: "History",
      topic: "Sources of history",
      objective: "Recognise different historical sources.",
      difficulty: "Beginner",
      duration: 12,
      question: "Which is an archaeological source?",
      options: ["An ancient coin", "A modern advert", "A weather forecast", "A video game"],
      answer: 0,
      explanation: "Ancient coins are material evidence used to study the past."
    },
    {
      id: "maps",
      board: "MAHARASHTRA",
      grade: 8,
      subject: "social",
      chapter: "Geography",
      topic: "Maps and directions",
      objective: "Interpret basic map symbols and directions.",
      difficulty: "Beginner",
      duration: 12,
      question: "Which direction is opposite to north?",
      options: ["East", "West", "South", "North-east"],
      answer: 2,
      explanation: "South is opposite to north."
    }
  ];

  const defaults = {
    name: "",
    grade: "6",
    board: "CBSE",
    language: "en",
    theme: "dark",
    dailyGoal: 3,
    completed: [],
    mistakes: [],
    revision: [],
    answers: {},
    notes: [],
    flashcards: [],
    studyDates: [],
    activity: [],
    quizCount: 0
  };

  function load() {
    try {
      return {
        ...defaults,
        ...JSON.parse(localStorage.getItem(STORE) || "{}")
      };
    } catch {
      return { ...defaults };
    }
  }

  let state = load();
  let currentQuestion = null;

  function save() {
    localStorage.setItem(STORE, JSON.stringify(state));
  }

  const $ = selector => document.querySelector(selector);

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function toast(message) {
    const element = $("#toast");
    if (!element) return;

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      element.classList.remove("show");
    }, 2500);
  }

  function recordActivity(message) {
    state.activity.unshift({
      message,
      date: new Date().toLocaleDateString()
    });

    state.activity = state.activity.slice(0, 30);
    save();
  }

  function recordStudyDay() {
    const today = new Date().toISOString().slice(0, 10);

    if (!state.studyDates.includes(today)) {
      state.studyDates.push(today);
      save();
    }
  }

  function getStreak() {
    const dates = new Set(state.studyDates);
    let streak = 0;
    const date = new Date();

    if (!dates.has(date.toISOString().slice(0, 10))) {
      date.setDate(date.getDate() - 1);
    }

    while (dates.has(date.toISOString().slice(0, 10))) {
      streak++;
      date.setDate(date.getDate() - 1);
    }

    return streak;
  }

  function getSyllabus() {
    return SYLLABUS.filter(item =>
      item.board === state.board &&
      item.grade === Number(state.grade)
    );
  }

  function getSubjectName(id) {
    return SUBJECTS.find(subject => subject.id === id)?.name || id;
  }

  function getCompletedCount() {
    return state.completed.length;
  }

  function getDailyCompleted() {
    const today = new Date().toISOString().slice(0, 10);

    return state.completed.filter(id => {
      const item = state.answers[id];
      return item && item.date === today;
    }).length;
  }

  function renderProfile() {
    const name = $("#studentName");
    const grade = $("#studentGrade");
    const board = $("#studentBoard");
    const language = $("#studentLanguage");

    if (name) name.value = state.name;
    if (grade) grade.value = state.grade;
    if (board) board.value = state.board;
    if (language) language.value = state.language;
  }

  function renderDashboard() {
    const total = state.dailyGoal;
    const completed = Math.min(getDailyCompleted(), total);
    const percentage = Math.round(completed / total * 100);

    const daily = $("#dailyPlanSummary");
    if (daily) {
      daily.innerHTML = `
        <strong>${completed} / ${total}</strong>
        <span>daily activities completed</span>
        <div class="progress-track">
          <div class="progress-fill" style="width:${percentage}%"></div>
        </div>
      `;
    }

    const streak = $("#studyStreak");
    if (streak) streak.textContent = getStreak();

    const lessons = $("#lessonsCompleted");
    if (lessons) lessons.textContent = getCompletedCount();

    const questions = $("#questionsAnswered");
    if (questions) questions.textContent = state.quizCount;

    const subjects = $("#subjectGrid");
    if (subjects) {
      subjects.innerHTML = SUBJECTS.map(subject => `
        <button class="subject-card" data-subject="${subject.id}">
          <span class="subject-emoji">${subject.icon}</span>
          <strong>${subject.name}</strong>
          <small>Explore your lessons</small>
        </button>
      `).join("");
    }

    renderDailyPlan();
    renderMastery();
  }

  function renderDailyPlan() {
    const container = $("#dailyPlan");
    if (!container) return;

    const lessons = getSyllabus();
    const remaining = lessons.filter(item =>
      !state.completed.includes(item.id)
    );

    const suggestions = remaining.slice(0, 3);

    container.innerHTML = suggestions.length
      ? suggestions.map(item => `
          <div class="activity-row">
            <span>${escapeHTML(item.chapter)} — ${escapeHTML(item.topic)}</span>
            <button class="button button-small"
              data-open-lesson="${item.id}">Start</button>
          </div>
        `).join("")
      : `<p>You've completed all the available sample lessons for this selection. Excellent work!</p>`;
  }

  function renderMastery() {
    const container = $("#masteryMap");
    if (!container) return;

    const lessons = getSyllabus();

    if (!lessons.length) {
      container.innerHTML = "<p>No sample lessons are currently available for this selection.</p>";
      return;
    }

    container.innerHTML = lessons.map(item => {
      const done = state.completed.includes(item.id);
      const attempts = state.answers[item.id]?.attempts || 0;

      return `
        <div class="activity-row">
          <span>
            <strong>${escapeHTML(item.chapter)}</strong>
            <small>${escapeHTML(item.topic)}</small>
          </span>
          <span>${done ? "✓ Completed" : attempts ? "Practised" : "Not started"}</span>
        </div>
      `;
    }).join("");
  }

  function renderSyllabus() {
    const container = $("#syllabusList");
    if (!container) return;

    const lessons = getSyllabus();

    container.innerHTML = lessons.length
      ? lessons.map(item => `
          <article class="lesson-card">
            <span class="pill">${escapeHTML(item.difficulty)}</span>
            <h3>${escapeHTML(item.chapter)}</h3>
            <p>${escapeHTML(item.topic)}</p>
            <p>${escapeHTML(item.objective)}</p>
            <small>${item.duration} minutes</small>
            <button class="button button-small"
              data-open-lesson="${item.id}">Study topic</button>
          </article>
        `).join("")
      : `<p>No sample topics available yet for this board and grade. More verified content is being prepared.</p>`;
  }

  function renderRevision() {
    const container = $("#revisionList");
    if (!container) return;

    const due = state.revision.filter(item =>
      item.due <= Date.now()
    );

    container.innerHTML = due.length
      ? due.map(item => {
          const lesson = SYLLABUS.find(entry => entry.id === item.id);
          if (!lesson) return "";

          return `
            <div class="activity-row">
              <span>${escapeHTML(lesson.chapter)}</span>
              <button class="button button-small"
                data-open-lesson="${lesson.id}">Revise</button>
            </div>
          `;
        }).join("")
      : "<p>Nothing is due for revision right now. Keep learning!</p>";
  }

  function scheduleRevision(id) {
    const existing = state.revision.find(item => item.id === id);

    if (existing) {
      existing.due = Date.now() + 24 * 60 * 60 * 1000;
    } else {
      state.revision.push({
        id,
        due: Date.now() + 24 * 60 * 60 * 1000
      });
    }

    save();
  }

  function openLesson(id) {
    const lesson = SYLLABUS.find(item => item.id === id);
    if (!lesson) return;

    currentQuestion = lesson;

    const title = $("#lessonTitle");
    const intro = $("#lessonIntro");
    const body = $("#lessonBody");

    if (title) title.textContent = lesson.chapter;
    if (intro) intro.textContent = lesson.objective;

    if (body) {
      body.innerHTML = `
        <h2>${escapeHTML(lesson.topic)}</h2>
        <p>${escapeHTML(lesson.explanation || lesson.objective)}</p>
        <div class="concept-box">
          <strong>Learning objective</strong>
          <p>${escapeHTML(lesson.objective)}</p>
        </div>
        <h2>Knowledge check</h2>
        <p>${escapeHTML(lesson.question)}</p>
        <div id="lessonQuestionOptions" class="answer-options">
          ${lesson.options.map((option, index) => `
            <button class="answer-option" data-answer="${index}">
              ${escapeHTML(option)}
            </button>
          `).join("")}
        </div>
        <p id="lessonFeedback" class="feedback" aria-live="polite"></p>
      `;
    }

    showPage("lessonPage");
  }

  function answerQuestion(index) {
    if (!currentQuestion) return;

    const correct = index === currentQuestion.answer;
    const feedback = $("#lessonFeedback");

    state.quizCount++;

    const previous = state.answers[currentQuestion.id] || {
      attempts: 0,
      correct: 0
    };

    previous.attempts++;
    if (correct) previous.correct++;
    previous.date = new Date().toISOString().slice(0, 10);

    state.answers[currentQuestion.id] = previous;

    if (correct) {
      if (!state.completed.includes(currentQuestion.id)) {
        state.completed.push(currentQuestion.id);
      }

      state.mistakes = state.mistakes.filter(id =>
        id !== currentQuestion.id
      );

      scheduleRevision(currentQuestion.id);
      recordStudyDay();
      recordActivity(`Completed ${currentQuestion.chapter}`);
    } else if (!state.mistakes.includes(currentQuestion.id)) {
      state.mistakes.push(currentQuestion.id);
      recordActivity(`Needs more practice: ${currentQuestion.chapter}`);
    }

    save();

    if (feedback) {
      feedback.textContent = correct
        ? `Correct! ${currentQuestion.explanation}`
        : `Not quite. ${currentQuestion.explanation}`;
    }

    document.querySelectorAll("[data-answer]").forEach(button => {
      const choice = Number(button.dataset.answer);

      button.disabled = true;

      if (choice === currentQuestion.answer) {
        button.classList.add("correct");
      } else if (choice === index) {
        button.classList.add("incorrect");
      }
    });

    renderDashboard();
    renderRevision();
  }

  function renderMistakes() {
    const container = $("#mistakeList");
    if (!container) return;

    const lessons = state.mistakes
      .map(id => SYLLABUS.find(item => item.id === id))
      .filter(Boolean);

    container.innerHTML = lessons.length
      ? lessons.map(item => `
          <div class="saved-item">
            <strong>${escapeHTML(item.chapter)}</strong>
            <p>${escapeHTML(item.topic)}</p>
            <button class="button button-small"
              data-open-lesson="${item.id}">Try again</button>
          </div>
        `).join("")
      : "<p>No saved mistakes yet. Keep practising!</p>";
  }

  function renderProgress() {
    const container = $("#progressSummary");
    if (!container) return;

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <span>📚</span>
          <strong>${getCompletedCount()}</strong>
          <small>Lessons completed</small>
        </div>
        <div class="stat-card">
          <span>🔥</span>
          <strong>${getStreak()}</strong>
          <small>Study-day streak</small>
        </div>
        <div class="stat-card">
          <span>✍️</span>
          <strong>${state.quizCount}</strong>
          <small>Questions attempted</small>
        </div>
      </div>
    `;
  }

  function renderActivity() {
    const container = $("#activityList");
    if (!container) return;

    container.innerHTML = state.activity.length
      ? state.activity.map(item => `
          <div class="activity-row">
            <span>${escapeHTML(item.message)}</span>
            <small>${escapeHTML(item.date)}</small>
          </div>
        `).join("")
      : "<p>Your learning activity will appear here.</p>";
  }

  function showPage(id) {
    document.querySelectorAll(".page").forEach(page => {
      page.classList.toggle("active", page.id === id);
    });

    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === id
      );
    });

    if (id === "syllabusPage") renderSyllabus();
    if (id === "revisionPage") renderRevision();
    if (id === "progressPage") renderProgress();
    if (id === "mistakesPage") renderMistakes();
  }

  function applyTheme() {
    document.body.classList.toggle("dark", state.theme === "dark");

    const button = $("#themeToggle");
    if (button) {
      button.textContent = state.theme === "dark" ? "☀️" : "🌙";
      button.setAttribute(
        "aria-label",
        state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function applyLanguage() {
    const translations = window.ABHAYAS_TRANSLATIONS || {};
    const dictionary = translations[state.language] || translations.en || {};

    document.documentElement.lang = state.language;
    document.documentElement.dir =
      ["ar", "ur"].includes(state.language) ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      if (dictionary[key]) element.placeholder = dictionary[key];
    });
  }

  function setupFilters() {
    const grade = $("#studentGrade");
    const board = $("#studentBoard");

    if (grade) {
      grade.addEventListener("change", () => {
        state.grade = grade.value;
        save();
        refresh();
      });
    }

    if (board) {
      board.addEventListener("change", () => {
        state.board = board.value;
        save();
        refresh();
      });
    }

    const language = $("#studentLanguage");
    if (language) {
      language.addEventListener("change", () => {
        state.language = language.value;
        save();
        applyLanguage();
      });
    }

    const name = $("#studentName");
    if (name) {
      name.addEventListener("change", () => {
        state.name = name.value.trim().slice(0, 50);
        save();
      });
    }
  }

  function refresh() {
    renderDashboard();
    renderSyllabus();
    renderRevision();
    renderMistakes();
    renderProgress();
    renderActivity();
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const nav = event.target.closest("[data-page]");
      if (nav) {
        showPage(nav.dataset.page);
        return;
      }

      const subject = event.target.closest("[data-subject]");
      if (subject) {
        const filter = $("#subjectFilter");
        if (filter) {
          filter.value = subject.dataset.subject;
          filter.dispatchEvent(new Event("change"));
        }
        showPage("learnPage");
        return;
      }

      const open = event.target.closest("[data-open-lesson]");
      if (open) {
        openLesson(open.dataset.openLesson);
        return;
      }

      const answer = event.target.closest("[data-answer]");
      if (answer) {
        answerQuestion(Number(answer.dataset.answer));
      }
    });

    const theme = $("#themeToggle");
    if (theme) {
      theme.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        save();
        applyTheme();
      });
    }

    const search = $("#syllabusSearch");
    if (search) {
      search.addEventListener("input", () => {
        const query = search.value.toLowerCase();

        document.querySelectorAll("#syllabusList .lesson-card").forEach(card => {
          card.hidden = !card.textContent.toLowerCase().includes(query);
        });
      });
    }

    const subjectFilter = $("#subjectFilter");
    if (subjectFilter) {
      subjectFilter.addEventListener("change", () => {
        const selected = subjectFilter.value;

        document.querySelectorAll("#syllabusList .lesson-card").forEach(card => {
          card.hidden = selected !== "all" &&
            !card.textContent.toLowerCase().includes(
              getSubjectName(selected).toLowerCase()
            );
        });
      });
    }

    const dailyGoal = $("#dailyGoalSelect");
    if (dailyGoal) {
      dailyGoal.addEventListener("change", () => {
        state.dailyGoal = Math.max(1, Math.min(10, Number(dailyGoal.value) || 3));
        save();
        renderDashboard();
      });
    }
  }

  function init() {
    renderProfile();
    applyTheme();
    applyLanguage();
    setupFilters();
    bindEvents();
    refresh();
  }

  init();

  // Optional public methods for future modules.
  window.ABHYAS = {
    showPage,
    refresh,
    openLesson,
    getSyllabus,
    getState: () => ({ ...state }),
    recordActivity
  };
})();
