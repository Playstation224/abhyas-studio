
(() => {
  "use strict";

  const STORE = "abhyasStudio.v2";

  const SUBJECTS = [
    { id: "math", name: "Mathematics", icon: "📐" },
    { id: "english", name: "English", icon: "📖" },
    { id: "science", name: "Science", icon: "🔬" },
    { id: "social", name: "Social Science", icon: "🌍" }
  ];

  // Sample lessons. Expand and verify against current official syllabi.
  const LESSONS = [
    {
      id: "fractions", board: "CBSE", grade: 6, subject: "math",
      chapter: "Fractions", topic: "Understanding fractions",
      difficulty: "Beginner", duration: 10,
      objective: "Understand fractions as parts of a whole.",
      explanation: [
        "A fraction represents a part of a whole. It has a numerator on top and a denominator below.",
        "The numerator tells us how many parts we have. The denominator tells us how many equal parts make the whole.",
        "For example, 3/4 means three parts out of four equal parts."
      ],
      example: "Imagine a pizza divided into 4 equal slices. If you eat 1 slice, you have eaten 1/4 of the pizza.",
      activity: "A chocolate bar has 8 equal pieces. You eat 3. What fraction remains?",
      question: "Which fraction is equivalent to 1/2?",
      options: ["2/4", "1/3", "3/5", "2/3"],
      answer: 0,
      explanationAnswer: "2/4 simplifies to 1/2 because both numerator and denominator can be divided by 2.",
      keywords: "numerator denominator equivalent fraction half quarter"
    },
    {
      id: "integers", board: "CBSE", grade: 6, subject: "math",
      chapter: "Integers", topic: "Positive and negative numbers",
      difficulty: "Beginner", duration: 12,
      objective: "Understand integers using a number line.",
      explanation: [
        "Integers include positive numbers, negative numbers and zero.",
        "Positive numbers are greater than zero. Negative numbers are less than zero.",
        "On a number line, numbers increase as you move to the right and decrease as you move to the left."
      ],
      example: "The temperature is -3°C. It rises by 7 degrees. The new temperature is -3 + 7 = 4°C.",
      activity: "A lift starts at floor 2 and goes down 5 floors. Which floor does it reach?",
      question: "What is -3 + 7?",
      options: ["-10", "4", "-4", "10"],
      answer: 1,
      explanationAnswer: "Starting at -3 and moving 7 places right gives 4.",
      keywords: "negative positive number line addition subtraction"
    },
    {
      id: "algebra", board: "CBSE", grade: 7, subject: "math",
      chapter: "Algebra", topic: "Simple expressions",
      difficulty: "Intermediate", duration: 12,
      objective: "Recognise variables and algebraic expressions.",
      explanation: [
        "Algebra uses letters to represent unknown or changing numbers.",
        "A letter such as x is called a variable.",
        "An expression combines numbers, variables and mathematical operations."
      ],
      example: "If x = 4, then 2x + 3 = 2 × 4 + 3 = 11.",
      activity: "If y = 5, calculate 3y + 2.",
      question: "If x = 4, what is 2x + 3?",
      options: ["8", "10", "11", "14"],
      answer: 2,
      explanationAnswer: "Substitute 4 for x: 2 × 4 + 3 = 11.",
      keywords: "variable expression equation algebra substitution"
    },
    {
      id: "ratio", board: "ICSE", grade: 7, subject: "math",
      chapter: "Ratio and Proportion", topic: "Equivalent ratios",
      difficulty: "Intermediate", duration: 12,
      objective: "Compare quantities using ratios.",
      explanation: [
        "A ratio compares two quantities.",
        "Ratios can be simplified by dividing both terms by the same non-zero number.",
        "Equivalent ratios represent the same comparison."
      ],
      example: "The ratio 8:12 can be simplified by dividing both numbers by 4. The result is 2:3.",
      activity: "Simplify the ratio 10:15.",
      question: "What is the simplest form of 8:12?",
      options: ["2:3", "3:2", "4:5", "1:3"],
      answer: 0,
      explanationAnswer: "Divide both terms by 4 to get 2:3.",
      keywords: "ratio proportion equivalent simplify comparison"
    },
    {
      id: "matter", board: "CBSE", grade: 6, subject: "science",
      chapter: "Materials Around Us", topic: "Properties of materials",
      difficulty: "Beginner", duration: 10,
      objective: "Classify materials by their observable properties.",
      explanation: [
        "Materials have different properties. Some are hard, soft, rough, smooth, flexible or rigid.",
        "Materials can also be classified by whether they allow light to pass through.",
        "Transparent materials allow light through clearly. Translucent materials allow some light through. Opaque materials block light."
      ],
      example: "Clear glass is transparent. Frosted glass is translucent. Wood is opaque.",
      activity: "Find one transparent, one translucent and one opaque object around you.",
      question: "Which material is transparent?",
      options: ["Clear glass", "Wood", "Cardboard", "Stone"],
      answer: 0,
      explanationAnswer: "Clear glass allows light to pass through so objects can be seen clearly.",
      keywords: "materials transparent translucent opaque properties"
    },
    {
      id: "photosynthesis", board: "CBSE", grade: 7, subject: "science",
      chapter: "Nutrition in Plants", topic: "Photosynthesis",
      difficulty: "Intermediate", duration: 15,
      objective: "Explain how green plants prepare food.",
      explanation: [
        "Green plants make their own food through a process called photosynthesis.",
        "They use sunlight, water and carbon dioxide to produce glucose. Chlorophyll helps capture light energy.",
        "Oxygen is released during this process."
      ],
      example: "A plant in sunlight uses water absorbed by its roots and carbon dioxide from the air to make food in its leaves.",
      activity: "Explain why a plant needs sunlight to make food.",
      question: "Which gas do plants absorb during photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
      answer: 2,
      explanationAnswer: "Plants use carbon dioxide, water and light energy to make food.",
      keywords: "plants chlorophyll sunlight glucose carbon dioxide oxygen"
    },
    {
      id: "cells", board: "ICSE", grade: 8, subject: "science",
      chapter: "Cell Biology", topic: "Cell structure",
      difficulty: "Intermediate", duration: 15,
      objective: "Identify important cell structures.",
      explanation: [
        "The cell is the basic structural and functional unit of living organisms.",
        "The cell membrane controls what enters and leaves the cell.",
        "The cytoplasm contains many cell structures. The nucleus contains genetic material and helps regulate cell activities."
      ],
      example: "Plant cells usually have a cell wall and chloroplasts, while animal cells do not have these structures.",
      activity: "Make a labelled drawing of a simple plant cell.",
      question: "Which structure controls many cell activities?",
      options: ["Nucleus", "Cell wall", "Vacuole", "Cytoplasm"],
      answer: 0,
      explanationAnswer: "The nucleus contains genetic material and helps regulate cell activities.",
      keywords: "cell nucleus membrane cytoplasm plant animal biology"
    },
    {
      id: "grammar", board: "CBSE", grade: 6, subject: "english",
      chapter: "Grammar", topic: "Parts of speech",
      difficulty: "Beginner", duration: 10,
      objective: "Identify nouns, verbs and adjectives.",
      explanation: [
        "Words perform different jobs in sentences. These categories are called parts of speech.",
        "A noun names a person, place, animal or thing.",
        "A verb expresses an action or state. An adjective describes a noun."
      ],
      example: "In 'The clever student reads', student is a noun, clever is an adjective and reads is a verb.",
      activity: "Identify the noun, verb and adjective in: 'The small bird sings.'",
      question: "Which word is an adjective?",
      options: ["Quickly", "Beautiful", "Run", "Teacher"],
      answer: 1,
      explanationAnswer: "Beautiful describes a noun, so it is an adjective.",
      keywords: "noun verb adjective adverb grammar parts of speech"
    },
    {
      id: "comprehension", board: "ICSE", grade: 8, subject: "english",
      chapter: "Reading Skills", topic: "Reading comprehension",
      difficulty: "Intermediate", duration: 15,
      objective: "Identify the main idea of a passage.",
      explanation: [
        "Reading comprehension means understanding and interpreting a written passage.",
        "The main idea is the central message or most important point.",
        "Supporting details provide examples, evidence and explanations for the main idea."
      ],
      example: "If a passage explains how trees help the environment, its main idea may be the importance of trees.",
      activity: "Read a short paragraph and write its main idea in one sentence.",
      question: "What is the main idea of a passage?",
      options: [
        "Its central message",
        "Its longest word",
        "Its final punctuation",
        "Its page number"
      ],
      answer: 0,
      explanationAnswer: "The main idea is what the passage is mostly about.",
      keywords: "reading comprehension passage main idea inference"
    },
    {
      id: "history", board: "MAHARASHTRA", grade: 7, subject: "social",
      chapter: "History", topic: "Sources of history",
      difficulty: "Beginner", duration: 12,
      objective: "Recognise different historical sources.",
      explanation: [
        "Historians study evidence to understand the past.",
        "Archaeological sources include objects such as coins, tools, buildings and pottery.",
        "Written sources include letters, records, manuscripts and inscriptions."
      ],
      example: "An ancient coin may provide clues about trade, rulers and the economy of a historical period.",
      activity: "Think of one object in a museum that could help historians understand the past.",
      question: "Which is an archaeological source?",
      options: ["An ancient coin", "A modern advert", "A weather forecast", "A video game"],
      answer: 0,
      explanationAnswer: "Ancient coins are material evidence used to study the past.",
      keywords: "history archaeology sources coins inscriptions manuscripts"
    },
    {
      id: "maps", board: "MAHARASHTRA", grade: 8, subject: "social",
      chapter: "Geography", topic: "Maps and directions",
      difficulty: "Beginner", duration: 12,
      objective: "Interpret basic map symbols and directions.",
      explanation: [
        "A map is a representation of an area viewed from above.",
        "A compass rose shows directions such as north, south, east and west.",
        "A map key explains the symbols used on a map."
      ],
      example: "If a map shows a school symbol, the map key helps you identify what that symbol represents.",
      activity: "Draw a simple map of your classroom and create a key for three symbols.",
      question: "Which direction is opposite to north?",
      options: ["East", "West", "South", "North-east"],
      answer: 2,
      explanationAnswer: "South is opposite to north.",
      keywords: "maps geography compass directions symbols map key"
    }
  ];

  const DEFAULTS = {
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

  const $ = selector => document.querySelector(selector);

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
      return {
        ...DEFAULTS,
        ...saved,
        completed: Array.isArray(saved.completed) ? saved.completed : [],
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : [],
        revision: Array.isArray(saved.revision) ? saved.revision : [],
        notes: Array.isArray(saved.notes) ? saved.notes : [],
        flashcards: Array.isArray(saved.flashcards) ? saved.flashcards : [],
        studyDates: Array.isArray(saved.studyDates) ? saved.studyDates : [],
        activity: Array.isArray(saved.activity) ? saved.activity : [],
        answers: saved.answers && typeof saved.answers === "object" ? saved.answers : {}
      };
    } catch {
      return { ...DEFAULTS };
    }
  }

  let state = loadState();
  let currentQuestion = null;

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch {
      toast("Unable to save. Your browser storage may be full.");
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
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
    toast.timer = setTimeout(() => element.classList.remove("show"), 2500);
  }

  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function boardCode(value) {
    if (String(value).toLowerCase().includes("maharashtra")) return "MAHARASHTRA";
    return String(value).toUpperCase().includes("ICSE") ? "ICSE" : "CBSE";
  }

  function getSelectedBoard() {
    return boardCode(state.board);
  }

  function getSubjectName(id) {
    return SUBJECTS.find(s => s.id === id)?.name || id;
  }

  function recordActivity(message) {
    state.activity.unshift({
      message,
      date: new Date().toLocaleDateString()
    });
    state.activity = state.activity.slice(0, 40);
    save();
  }

  function recordStudyDay() {
    const date = today();
    if (!state.studyDates.includes(date)) {
      state.studyDates.push(date);
      save();
    }
  }

  function getStreak() {
    const dates = new Set(state.studyDates);
    let date = new Date();
    if (!dates.has(today())) date.setDate(date.getDate() - 1);

    let streak = 0;
    while (dates.has(
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    )) {
      streak++;
      date.setDate(date.getDate() - 1);
    }
    return streak;
  }

  function getSyllabus(board = getSelectedBoard(), grade = Number(state.grade)) {
    return LESSONS.filter(item =>
      item.board === board && item.grade === Number(grade)
    );
  }

  function getSearchableLessons() {
    return LESSONS.filter(item =>
      item.board === getSelectedBoard() &&
      item.grade === Number(state.grade)
    );
  }

  function getDailyCompleted() {
    return Object.values(state.answers).filter(item =>
      item.date === today() && item.correctToday
    ).length;
  }

  function renderProfile() {
    const fields = [
      ["#studentName", state.name],
      ["#gradeSelect", state.grade],
      ["#studentGrade", state.grade],
      ["#boardSelect", state.board],
      ["#studentBoard", state.board],
      ["#profileLanguage", state.language],
      ["#studentLanguage", state.language],
      ["#languageSelect", state.language]
    ];

    fields.forEach(([selector, value]) => {
      const element = $(selector);
      if (element) element.value = value;
    });

    const name = $("#sidebarName");
    if (name) name.textContent = state.name || "Learner";

    const grade = $("#sidebarGrade");
    if (grade) grade.textContent = `Grade ${state.grade}`;

    const welcome = $("#welcomeName");
    if (welcome) welcome.textContent = state.name || "Learner";
  }

  function renderSubjects() {
    const container = $("#subjectGrid");
    if (!container) return;

    container.innerHTML = SUBJECTS.map(subject => `
      <button class="subject-card" data-subject="${subject.id}">
        <span class="subject-icon">${subject.icon}</span>
        <strong>${subject.name}</strong>
        <small>Explore lessons, activities and practice</small>
      </button>
    `).join("");
  }

  function lessonCard(item) {
    const done = state.completed.includes(item.id);
    return `
      <article class="lesson-card" data-subject="${item.subject}">
        <span class="pill">${escapeHTML(item.difficulty)}</span>
        <h3>${escapeHTML(item.chapter)}</h3>
        <p>${escapeHTML(item.topic)}</p>
        <p>${escapeHTML(item.objective)}</p>
        <small>${getSubjectName(item.subject)} · ${item.duration} min · Grade ${item.grade}</small>
        <div class="lesson-card-actions">
          <button class="button button-small" data-open-lesson="${item.id}">
            ${done ? "Review lesson" : "Start lesson"}
          </button>
          ${done ? '<span class="status-label">✓ Completed</span>' : ""}
        </div>
      </article>
    `;
  }

  function renderLessons() {
    const container = $("#lessonList");
    if (!container) return;

    const query = ($("#topicSearch")?.value || "").trim().toLowerCase();
    const subject = $("#subjectFilter")?.value || "all";

    const filtered = getSearchableLessons().filter(item => {
      const matchesSubject = subject === "all" || item.subject === subject;
      const searchable = [
        item.chapter, item.topic, item.objective,
        item.question, item.example,
        item.explanation.join(" "), item.keywords,
        getSubjectName(item.subject)
      ].join(" ").toLowerCase();

      return matchesSubject && (!query || searchable.includes(query));
    });

    container.innerHTML = filtered.length
      ? filtered.map(lessonCard).join("")
      : `<div class="empty-state">
          <h3>No matching lessons found</h3>
          <p>Try another keyword, subject or curriculum selection.</p>
        </div>`;
  }

  function renderSyllabus() {
    const container = $("#syllabusList");
    if (!container) return;

    const board = boardCode($("#syllabusBoard")?.value || state.board);
    const grade = Number($("#syllabusGrade")?.value || state.grade);
    const query = ($("#syllabusSearch")?.value || "").trim().toLowerCase();

    const lessons = getSyllabus(board, grade).filter(item => {
      const content = [
        item.chapter, item.topic, item.objective,
        item.question, item.keywords
      ].join(" ").toLowerCase();
      return !query || content.includes(query);
    });

    container.innerHTML = lessons.length
      ? lessons.map(lessonCard).join("")
      : `<div class="empty-state">
          <h3>No sample lessons for this selection yet</h3>
          <p>More curriculum content needs to be added and checked against official board documents.</p>
        </div>`;
  }

  function renderLesson(id) {
    const lesson = LESSONS.find(item => item.id === id);
    if (!lesson) return;

    currentQuestion = lesson;

    const container = $("#lessonDetail");
    if (!container) return;

    const done = state.completed.includes(id);

    container.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">${getSubjectName(lesson.subject)} · Grade ${lesson.grade}</p>
        <h1>${escapeHTML(lesson.chapter)}</h1>
        <p>${escapeHTML(lesson.topic)}</p>
      </div>

      <div class="panel lesson-content">
        <span class="pill">${escapeHTML(lesson.difficulty)} · ${lesson.duration} minutes</span>
        <h2>What you will learn</h2>
        <p>${escapeHTML(lesson.objective)}</p>

        <h2>Understand the concept</h2>
        ${lesson.explanation.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("")}

        <div class="concept-box">
          <strong>Worked example</strong>
          <p>${escapeHTML(lesson.example)}</p>
        </div>

        <div class="panel">
          <h3>Try this activity ✏️</h3>
          <p>${escapeHTML(lesson.activity)}</p>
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

        <div class="lesson-footer">
          <button class="button" data-go="learnPage">Back to lessons</button>
          ${done ? '<span class="status-label">✓ Previously completed</span>' : ""}
        </div>
      </div>
    `;

    showPage("lessonPage");
  }

  function answerQuestion(index) {
    if (!currentQuestion) return;

    const lesson = currentQuestion;
    const correct = index === lesson.answer;
    const feedback = $("#lessonFeedback");

    state.quizCount++;

    const previous = state.answers[lesson.id] || {
      attempts: 0, correct: 0
    };

    previous.attempts++;
    previous.date = today();
    previous.correctToday = correct;

    if (correct) {
      previous.correct++;
      if (!state.completed.includes(lesson.id)) {
        state.completed.push(lesson.id);
      }
      state.mistakes = state.mistakes.filter(id => id !== lesson.id);
      scheduleRevision(lesson.id);
      recordStudyDay();
      recordActivity(`Completed ${lesson.chapter}`);
    } else {
      if (!state.mistakes.includes(lesson.id)) {
        state.mistakes.push(lesson.id);
      }
      recordActivity(`Needs more practice: ${lesson.chapter}`);
    }

    state.answers[lesson.id] = previous;
    save();

    if (feedback) {
      feedback.textContent = correct
        ? `Correct! ${lesson.explanationAnswer}`
        : `Not quite. ${lesson.explanationAnswer}`;
    }

    document.querySelectorAll("[data-answer]").forEach(button => {
      const choice = Number(button.dataset.answer);
      button.disabled = true;
      if (choice === lesson.answer) button.classList.add("correct");
      else if (choice === index) button.classList.add("incorrect");
    });

    renderDashboard();
    renderLessons();
    renderSyllabus();
    renderRevision();
    renderMistakes();
    renderProgress();
    renderActivity();
  }

  function startPractice() {
    const lessons = getSearchableLessons();
    const container = $("#quizContainer");
    if (!container) return;

    if (!lessons.length) {
      container.innerHTML = "<p>No practice questions are available for your current grade and board yet.</p>";
      return;
    }

    const lesson = lessons[Math.floor(Math.random() * lessons.length)];
    currentQuestion = lesson;

    container.innerHTML = `
      <span class="pill">${getSubjectName(lesson.subject)}</span>
      <h3>${escapeHTML(lesson.chapter)}</h3>
      <p>${escapeHTML(lesson.question)}</p>
      <div class="answer-options">
        ${lesson.options.map((option, index) => `
          <button class="answer-option" data-answer="${index}">
            ${escapeHTML(option)}
          </button>
        `).join("")}
      </div>
      <p id="lessonFeedback" class="feedback" aria-live="polite"></p>
      <button class="button" id="nextPractice" type="button">Another question</button>
    `;

    showPage("practicePage");
  }

  function scheduleRevision(id) {
    const existing = state.revision.find(item => item.id === id);
    const attempts = state.answers[id]?.correct || 1;
    const days = attempts >= 4 ? 7 : attempts >= 2 ? 3 : 1;

    if (existing) {
      existing.due = Date.now() + days * 86400000;
    } else {
      state.revision.push({
        id,
        due: Date.now() + days * 86400000
      });
    }
    save();
  }

  function renderRevision() {
    const container = $("#revisionList");
    if (!container) return;

    const due = state.revision
      .filter(item => item.due <= Date.now())
      .map(item => LESSONS.find(lesson => lesson.id === item.id))
      .filter(Boolean);

    container.innerHTML = due.length
      ? due.map(lesson => `
          <div class="activity-row">
            <span><strong>${escapeHTML(lesson.chapter)}</strong><small>${escapeHTML(lesson.topic)}</small></span>
            <button class="button button-small" data-open-lesson="${lesson.id}">Revise</button>
          </div>
        `).join("")
      : "<p>Nothing is due for revision right now. Your next review topics will appear here.</p>";
  }

  function renderMistakes() {
    const container = $("#mistakeList");
    if (!container) return;

    const lessons = state.mistakes
      .map(id => LESSONS.find(item => item.id === id))
      .filter(Boolean);

    container.innerHTML = lessons.length
      ? lessons.map(item => `
          <div class="saved-item">
            <strong>${escapeHTML(item.chapter)}</strong>
            <p>${escapeHTML(item.topic)}</p>
            <button class="button button-small" data-open-lesson="${item.id}">Try again</button>
          </div>
        `).join("")
      : "<p>No saved mistakes yet. Questions you find challenging will appear here.</p>";
  }

  function renderDailyPlan() {
    const container = $("#dailyPlanList") || $("#dailyPlan");
    if (!container) return;

    const lessons = getSearchableLessons();
    const suggestions = lessons.filter(item =>
      !state.completed.includes(item.id)
    ).slice(0, state.dailyGoal);

    container.innerHTML = suggestions.length
      ? suggestions.map(item => `
          <div class="activity-row">
            <span><strong>${escapeHTML(item.chapter)}</strong><small>${escapeHTML(item.topic)}</small></span>
            <button class="button button-small" data-open-lesson="${item.id}">Start</button>
          </div>
        `).join("")
      : "<p>You've completed the available sample lessons for this selection. Try another subject or grade.</p>";
  }

  function renderDashboard() {
    const completed = Math.min(getDailyCompleted(), state.dailyGoal);

    const summary = $("#dailyPlanSummary");
    if (summary) {
      const percent = Math.round(completed / state.dailyGoal * 100);
      summary.innerHTML = `
        <strong>${completed} / ${state.dailyGoal}</strong>
        <span>daily learning goal</span>
        <div class="progress-track">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>`;
    }

    const values = {
      "#studyStreak": `${getStreak()} days`,
      "#lessonsCompleted": state.completed.length,
      "#questionsAnswered": state.quizCount,
      "#notesCount": state.notes.length,
      "#dailyCompleted": completed,
      "#dailyGoal": `${state.dailyGoal} lessons`
    };

    Object.entries(values).forEach(([selector, value]) => {
      const element = $(selector);
      if (element) element.textContent = value;
    });

    renderSubjects();
    renderDailyPlan();
    renderMastery();
  }

  function renderMastery() {
    const container = $("#masteryMap");
    if (!container) return;

    const lessons = getSearchableLessons();
    container.innerHTML = lessons.length
      ? lessons.map(item => `
          <div class="activity-row">
            <span>${escapeHTML(item.chapter)}<small>${escapeHTML(item.topic)}</small></span>
            <span>${state.completed.includes(item.id) ? "✓ Completed" : "Not completed"}</span>
          </div>
        `).join("")
      : "<p>No sample topics available for this selection.</p>";
  }

  function renderProgress() {
    const container = $("#progressSummary");
    if (container) {
      container.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><strong>${state.completed.length}</strong><small>Lessons completed</small></div>
          <div class="stat-card"><strong>${getStreak()}</strong><small>Study-day streak</small></div>
          <div class="stat-card"><strong>${state.quizCount}</strong><small>Questions attempted</small></div>
        </div>`;
    }

    const lessons = $("#lessonsCompleted");
    if (lessons) lessons.textContent = state.completed.length;

    const questions = $("#questionsAnswered");
    if (questions) questions.textContent = state.quizCount;

    const notes = $("#notesCount");
    if (notes) notes.textContent = state.notes.length;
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

  function renderNotes() {
    const container = $("#notesList");
    if (!container) return;

    container.innerHTML = state.notes.length
      ? state.notes.map((note, index) => `
          <article class="saved-item">
            <h3>${escapeHTML(note.title)}</h3>
            <p>${escapeHTML(note.content)}</p>
            <small>${escapeHTML(note.date)}</small>
            <button class="button button-small" data-delete-note="${index}">Delete note</button>
          </article>
        `).join("")
      : "<p>Your saved notes will appear here.</p>";
  }

  function renderFlashcards() {
    const container = $("#flashcardsList");
    if (!container) return;

    container.innerHTML = state.flashcards.length
      ? state.flashcards.map((card, index) => `
          <article class="saved-item">
            <strong>${escapeHTML(card.question)}</strong>
            <p>${escapeHTML(card.answer)}</p>
            <button class="button button-small" data-delete-flashcard="${index}">Delete card</button>
          </article>
        `).join("")
      : "<p>Your flashcards will appear here.</p>";
  }

  function renderGlossary() {
    const container = $("#glossaryList");
    if (!container) return;

    const words = [
      ["Fraction", "A part of a whole.", "अंश", "अपूर्णांक"],
      ["Variable", "A symbol representing a number.", "चर", "चल"],
      ["Photosynthesis", "The process by which green plants make food.", "प्रकाश संश्लेषण", "प्रकाशसंश्लेषण"],
      ["Nucleus", "A cell structure containing genetic material.", "केंद्रक", "केंद्रक"],
      ["Noun", "A word naming a person, place, animal or thing.", "संज्ञा", "नाम"],
      ["Map", "A representation of an area.", "नक्शा", "नकाशा"]
    ];

    const query = ($("#glossarySearch")?.value || "").toLowerCase();
    const filtered = words.filter(word => word.join(" ").toLowerCase().includes(query));

    container.innerHTML = filtered.map(word => `
      <div class="activity-row">
        <span><strong>${escapeHTML(word[0])}</strong><small>${escapeHTML(word[1])}</small></span>
        <button class="button button-small" data-word="${escapeHTML(word[0])}">View</button>
      </div>
    `).join("") || "<p>No matching words found.</p>";
  }

  function showWord(word) {
    const words = {
      Fraction: "A part of a whole.",
      Variable: "A symbol representing a number.",
      Photosynthesis: "The process by which green plants make food.",
      Nucleus: "A cell structure containing genetic material.",
      Noun: "A word naming a person, place, animal or thing.",
      Map: "A representation of an area."
    };

    const dialog = $("#wordDialog");
    const content = $("#wordDialogContent");

    if (content) {
      content.innerHTML = `<h2>${escapeHTML(word)}</h2><p>${escapeHTML(words[word] || "")}</p>`;
    }
    if (dialog?.showModal) dialog.showModal();
  }

  function showPage(id) {
    document.querySelectorAll(".page").forEach(page => {
      page.classList.toggle("active", page.id === id);
    });

    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle("active", button.dataset.page === id);
    });

    if (id === "learnPage") renderLessons();
    if (id === "syllabusPage") renderSyllabus();
    if (id === "revisionPage") renderRevision();
    if (id === "mistakesPage") renderMistakes();
    if (id === "dailyPage") renderDailyPlan();
    if (id === "progressPage") {
      renderProgress();
      renderActivity();
    }
    if (id === "notebookPage") {
      renderNotes();
      renderFlashcards();
    }
    if (id === "bridgePage") renderGlossary();
  }

  function applyTheme() {
    document.body.classList.toggle("dark", state.theme === "dark");
    const button = $("#themeToggle");
    if (button) {
      button.textContent = state.theme === "dark" ? "☀️" : "🌙";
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
  }

  function saveProfile() {
    state.name = ($("#studentName")?.value || "").trim().slice(0, 40);
    state.grade = $("#gradeSelect")?.value || $("#studentGrade")?.value || state.grade;
    state.board = $("#boardSelect")?.value || $("#studentBoard")?.value || state.board;
    state.language = $("#profileLanguage")?.value || $("#studentLanguage")?.value || state.language;

    save();
    renderProfile();
    applyLanguage();
    refresh();
    toast("Your preferences have been saved.");
  }

  function refresh() {
    renderProfile();
    renderDashboard();
    renderLessons();
    renderSyllabus();
    renderRevision();
    renderMistakes();
    renderProgress();
    renderActivity();
    renderNotes();
    renderFlashcards();
    renderGlossary();
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const nav = event.target.closest("[data-page]");
      if (nav) {
        showPage(nav.dataset.page);
        return;
      }

      const go = event.target.closest("[data-go]");
      if (go) {
        showPage(go.dataset.go);
        return;
      }

      // Open a lesson first, before checking subject cards.
      const open = event.target.closest("[data-open-lesson]");
      if (open) {
        event.stopPropagation();
        renderLesson(open.dataset.openLesson);
        return;
      }

      // Subject selection.
      const subject = event.target.closest("[data-subject]");
      if (subject) {
        const filter = $("#subjectFilter");

        if (filter) {
          const subjectMap = {
            math: "Mathematics",
            english: "English",
            science: "Science",
            social: "Social Science"
          };

          filter.value = subjectMap[subject.dataset.subject] || "all";
        }

        showPage("learnPage");
        renderLessons();
        return;
      }

      const open = event.target.closest("[data-open-lesson]");
      if (open) {
        renderLesson(open.dataset.openLesson);
        return;
      }

      const answer = event.target.closest("[data-answer]");
      if (answer) {
        answerQuestion(Number(answer.dataset.answer));
        return;
      }

      const word = event.target.closest("[data-word]");
      if (word) {
        showWord(word.dataset.word);
        return;
      }

      const deleteNote = event.target.closest("[data-delete-note]");
      if (deleteNote) {
        state.notes.splice(Number(deleteNote.dataset.deleteNote), 1);
        save();
        renderNotes();
        renderProgress();
        toast("Note deleted.");
        return;
      }

      const deleteCard = event.target.closest("[data-delete-flashcard]");
      if (deleteCard) {
        state.flashcards.splice(Number(deleteCard.dataset.deleteFlashcard), 1);
        save();
        renderFlashcards();
        toast("Flashcard deleted.");
      }
    });

    $("#themeToggle")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      save();
      applyTheme();
    });

    $("#saveSetup")?.addEventListener("click", saveProfile);

    ["#gradeSelect", "#boardSelect"].forEach(selector => {
      $(selector)?.addEventListener("change", () => {
        state.grade = $("#gradeSelect")?.value || state.grade;
        state.board = $("#boardSelect")?.value || state.board;
        save();
        refresh();
      });
    });

    ["#profileLanguage", "#languageSelect"].forEach(selector => {
      $(selector)?.addEventListener("change", event => {
        state.language = event.target.value;
        save();
        applyLanguage();
      });
    });

    $("#topicSearch")?.addEventListener("input", renderLessons);
    $("#subjectFilter")?.addEventListener("change", renderLessons);
    $("#syllabusSearch")?.addEventListener("input", renderSyllabus);
    $("#syllabusBoard")?.addEventListener("change", renderSyllabus);
    $("#syllabusGrade")?.addEventListener("change", renderSyllabus);
    $("#glossarySearch")?.addEventListener("input", renderGlossary);

    $("#dailyGoalSelect")?.addEventListener("change", event => {
      state.dailyGoal = Math.max(1, Math.min(10, Number(event.target.value) || 3));
      save();
      renderDashboard();
    });

    $("#saveNote")?.addEventListener("click", () => {
      const title = ($("#noteTitle")?.value || "").trim();
      const content = ($("#noteContent")?.value || "").trim();

      if (!title || !content) {
        toast("Add a title and some note content first.");
        return;
      }

      state.notes.unshift({
        title: title.slice(0, 100),
        content: content.slice(0, 5000),
        date: new Date().toLocaleDateString()
      });

      save();
      $("#noteTitle").value = "";
      $("#noteContent").value = "";
      renderNotes();
      renderProgress();
      recordActivity("Saved a notebook entry");
      toast("Note saved.");
    });

    $("#saveFlashcard")?.addEventListener("click", () => {
      const question = ($("#flashQuestion")?.value || "").trim();
      const answer = ($("#flashAnswer")?.value || "").trim();

      if (!question || !answer) {
        toast("Add both a question and an answer.");
        return;
      }

      state.flashcards.unshift({
        question: question.slice(0, 300),
        answer: answer.slice(0, 500)
      });

      save();
      $("#flashQuestion").value = "";
      $("#flashAnswer").value = "";
      renderFlashcards();
      recordActivity("Created a flashcard");
      toast("Flashcard created.");
    });

    $("#closeWordDialog")?.addEventListener("click", () => {
      $("#wordDialog")?.close();
    });

    $("#quizContainer")?.addEventListener("click", event => {
      if (event.target.closest("#nextPractice")) startPractice();
    });

    $("#quizContainer")?.addEventListener("click", event => {
      if (event.target.closest("[data-answer]")) return;
    });

    // Start a random question when the practice page opens.
    document.querySelectorAll('[data-page="practicePage"]').forEach(button => {
      button.addEventListener("click", () => {
        if (!currentQuestion) startPractice();
      });
    });
  }

  function init() {
    renderProfile();
    applyTheme();
    applyLanguage();
    bindEvents();
    refresh();

    // Keep syllabus controls in sync with the saved profile.
    if ($("#syllabusBoard")) $("#syllabusBoard").value = state.board;
    if ($("#syllabusGrade")) $("#syllabusGrade").value = state.grade;

    renderSyllabus();
  }

  window.ABHYAS = {
    showPage,
    refresh,
    openLesson: renderLesson,
    getSyllabus,
    getState: () => JSON.parse(JSON.stringify(state)),
    recordActivity,
    startPractice
  };

  init();
})();
  
