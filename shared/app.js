
/* =====================================================
   FACTOR ACADEMY - MAIN ENGINE
   Shared by SIMPLE and FANTASY
   Version 1.0.0
===================================================== */

(() => {
  "use strict";

  const DATA = window.FACTOR_DATA;
  const META = window.FACTOR_META;

  if (!DATA || !Array.isArray(DATA.chapters)) {
    document.body.innerHTML =
      "<h2 dir='rtl'>خطا: فایل curriculum.js بارگذاری نشده است.</h2>";
    return;
  }

  const mode = document.body.dataset.mode || "simple";
  const STORAGE_KEY = "FACTOR_STUDENT_V1";

  let student = null;
  let currentChapter = null;
  let currentLesson = null;
  let currentQuiz = [];
  let currentQuestion = 0;
  let score = 0;
  let answers = [];
  let quizTitle = "";
  let quizStarted = false;

  const app = document.getElementById("app");

  if (!app) {
    document.body.insertAdjacentHTML(
      "beforeend",
      '<main id="app"></main>'
    );
  }

  const root = document.getElementById("app");

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        name: student.name,
        completed: student.completed,
        scores: student.scores,
        theme: student.theme
      }));
    } catch (error) {
      console.warn("ذخیره پیشرفت انجام نشد:", error);
    }
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || !saved.name) return null;

      return {
        name: saved.name,
        completed: Array.isArray(saved.completed)
          ? saved.completed : [],
        scores: Array.isArray(saved.scores)
          ? saved.scores : [],
        theme: saved.theme || "light"
      };
    } catch {
      return null;
    }
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function allLessons() {
    return DATA.chapters.flatMap(chapter =>
      chapter.lessons.map((lesson, index) => ({
        ...lesson,
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        lessonIndex: index
      }))
    );
  }

  function lessonKey(chapterId, lessonIndex) {
    return `${chapterId}-${lessonIndex}`;
  }

  function isCompleted(chapterId, lessonIndex) {
    return student.completed.includes(
      lessonKey(chapterId, lessonIndex)
    );
  }

  function markCompleted(chapterId, lessonIndex) {
    const key = lessonKey(chapterId, lessonIndex);

    if (!student.completed.includes(key)) {
      student.completed.push(key);
      saveProgress();
    }
  }

  function showLogin() {
    root.innerHTML = `
      <section class="login-screen">
        <div class="login-card">
          <div class="app-logo">F<span>•</span>ACTOR</div>
          <div class="login-icon">✦</div>

          <p class="eyebrow">آکادمی ریاضی هشتم</p>

          <h1>به دنیای ریاضی خوش آمدی</h1>

          <p class="muted">
            برای شروع یادگیری، نام خودت را وارد کن.
          </p>

          <form id="loginForm">
            <label for="studentName">نام دانش‌آموز</label>

            <input
              id="studentName"
              type="text"
              maxlength="35"
              placeholder="نام خود را بنویس..."
              autocomplete="name"
              required
            >

            <button class="primary-btn" type="submit">
              شروع یادگیری
              <span>←</span>
            </button>
          </form>

          <small>پیشرفت تو در همین مرورگر ذخیره می‌شود.</small>
        </div>
      </section>
    `;

    document.getElementById("loginForm")
      .addEventListener("submit", event => {
        event.preventDefault();

        const name = document
          .getElementById("studentName")
          .value.trim();

        if (name.length < 2) {
          alert("لطفاً نام معتبر وارد کن.");
          return;
        }

        student = {
          name,
          completed: [],
          scores: [],
          theme: "light"
        };

        saveProgress();
        renderDashboard();
      });
  }

  function renderDashboard() {
    const lessonCount = allLessons().length;
    const completedCount = student.completed.length;
    const percent = Math.round(
      completedCount / lessonCount * 100
    );

    root.innerHTML = `
      <div class="site-shell ${mode}">
        <header class="topbar">
          <a class="brand" href="../index.html">F<span>•</span>ACTOR</a>

          <div class="student-info">
            <span class="student-avatar">✦</span>
            <span>${escapeHTML(student.name)}</span>
          </div>

          <button class="theme-btn" id="themeToggle"
            aria-label="تغییر حالت نمایش">
            ${student.theme === "dark" ? "☀️" : "🌙"}
          </button>
        </header>

        <main class="dashboard">
          <section class="hero-panel">
            <div class="hero-content">
              <span class="eyebrow">FACTOR LEARNING ACADEMY</span>

              <h1>
                سلام ${escapeHTML(student.name)}!
                <br>
                آماده‌ای ریاضی را کشف کنی؟
              </h1>

              <p>
                قدم به قدم یاد بگیر، تمرین کن و پیشرفتت را ببین.
              </p>

              <button class="primary-btn" id="startLearning">
                شروع یادگیری
                <span>←</span>
              </button>
            </div>

            <div class="hero-art" aria-hidden="true">
              <div class="orbit orbit-one"></div>
              <div class="orbit orbit-two"></div>
              <div class="math-symbol">∑</div>
              <span class="floating-symbol symbol-a">π</span>
              <span class="floating-symbol symbol-b">√</span>
              <span class="floating-symbol symbol-c">∞</span>
            </div>
          </section>

          <section class="stats-grid">
            <article class="stat-card">
              <span>فصل‌های کتاب</span>
              <strong>${DATA.chapters.length}</strong>
            </article>

            <article class="stat-card">
              <span>درس‌های کتاب</span>
              <strong>${lessonCount}</strong>
            </article>

            <article class="stat-card">
              <span>درس‌های تکمیل‌شده</span>
              <strong>${completedCount}</strong>
            </article>

            <article class="stat-card">
              <span>میزان پیشرفت</span>
              <strong>${percent}%</strong>
            </article>
          </section>

          <section class="progress-panel">
            <div class="section-heading">
              <h2>مسیر پیشرفت تو</h2>
              <span>${completedCount} از ${lessonCount} درس</span>
            </div>

            <div class="progress-track">
              <div class="progress-fill"
                style="width:${percent}%"></div>
            </div>
          </section>

          <section class="chapter-section" id="chapters">
            <div class="section-heading">
              <div>
                <span class="eyebrow">LEARNING PATH</span>
                <h2>فصل‌های ریاضی هشتم</h2>
              </div>
            </div>

            <div class="chapter-grid">
              ${DATA.chapters.map(chapter => {
                const done = chapter.lessons.filter(
                  (_, index) => isCompleted(chapter.id, index)
                ).length;

                return `
                  <button class="chapter-card"
                    data-chapter="${chapter.id}">

                    <div class="chapter-image">
                      <img
                        src="../assets/chapter-${chapter.id}.svg"
                        alt="تصویر فصل ${chapter.id}"
                        loading="lazy"
                        onerror="this.style.display='none'"
                      >
                      <span class="chapter-number">
                        ${String(chapter.id).padStart(2, "0")}
                      </span>
                    </div>

                    <div class="chapter-content">
                      <h3>${escapeHTML(chapter.title)}</h3>
                      <p>${escapeHTML(chapter.description)}</p>

                      <div class="chapter-bottom">
                        <span>
                          ${done} از ${chapter.lessons.length} درس
                        </span>
                        <span>←</span>
                      </div>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </section>

          <section class="exam-panel">
            <span class="eyebrow">TEST CENTER</span>
            <h2>مرکز آزمون FACTOR</h2>
            <p>دانسته‌هایت را در آزمون‌های مختلف بسنج.</p>

            <div class="exam-grid">
              <button data-exam="midterm">آزمون میان‌ترم</button>
              <button data-exam="final">آزمون پایان‌ترم</button>
            </div>
          </section>

          <section class="record-panel">
            <h2>آخرین نتایج آزمون</h2>
            <div id="recentScores"></div>
          </section>
        </main>

        <footer class="site-footer">
          <strong>${escapeHTML(META.footer)}</strong>
          <p>FACTOR | آکادمی آموزشی ریاضی هشتم</p>
        </footer>
      </div>
    `;

    renderRecentScores();

    document.getElementById("startLearning")
      .addEventListener("click", () => {
        document.getElementById("chapters")
          .scrollIntoView({ behavior: "smooth" });
      });

    document.querySelectorAll("[data-chapter]")
      .forEach(button => {
        button.addEventListener("click", () => {
          openChapter(Number(button.dataset.chapter));
        });
      });

    document.querySelectorAll("[data-exam]")
      .forEach(button => {
        button.addEventListener("click", () => {
          startExam(button.dataset.exam);
        });
      });

    document.getElementById("themeToggle")
      .addEventListener("click", toggleTheme);

    applyTheme();
  }

  function renderRecentScores() {
    const area = document.getElementById("recentScores");

    if (!student.scores.length) {
      area.innerHTML = `
        <p class="muted">هنوز آزمونی انجام نداده‌ای.</p>
      `;
      return;
    }

    area.innerHTML = student.scores
      .slice(-5)
      .reverse()
      .map(item => `
        <div class="score-row">
          <span>${escapeHTML(item.title)}</span>
          <strong>${item.score}%</strong>
        </div>
      `).join("");
  }

  function openChapter(chapterId) {
    currentChapter = DATA.chapters.find(
      chapter => chapter.id === chapterId
    );

    if (!currentChapter) return;

    root.innerHTML = `
      <div class="site-shell ${mode}">
        <header class="topbar">
          <button class="back-btn" id="backHome">← بازگشت</button>
          <div class="brand">F<span>•</span>ACTOR</div>
          <span>${escapeHTML(student.name)}</span>
        </header>

        <main class="content-page">
          <div class="chapter-cover">
            <img
              src="../assets/chapter-${chapterId}.svg"
              alt="تصویر ${escapeHTML(currentChapter.title)}"
            >

            <div>
              <span class="eyebrow">CHAPTER ${chapterId}</span>
              <h1>${escapeHTML(currentChapter.title)}</h1>
              <p>${escapeHTML(currentChapter.description)}</p>
            </div>
          </div>

          <h2>درس‌های این فصل</h2>

          <div class="lesson-list">
            ${currentChapter.lessons.map((lesson, index) => `
              <button class="lesson-card"
                data-lesson="${index}">

                <span class="lesson-index">
                  ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="lesson-name">
                  <strong>${escapeHTML(lesson.title)}</strong>
                  <small>
                    ${isCompleted(chapterId, index)
                      ? "✓ تکمیل‌شده"
                      : "برای یادگیری انتخاب کن"}
                  </small>
                </span>

                <span>←</span>
              </button>
            `).join("")}
          </div>

          <button class="primary-btn chapter-test"
            id="chapterTest">
            آزمون این فصل
          </button>
        </main>

        <footer class="site-footer">
          ${escapeHTML(META.footer)}
        </footer>
      </div>
    `;

    document.getElementById("backHome")
      .addEventListener("click", renderDashboard);

    document.querySelectorAll("[data-lesson]")
      .forEach(button => {
        button.addEventListener("click", () => {
          openLesson(Number(button.dataset.lesson));
        });
      });

    document.getElementById("chapterTest")
      .addEventListener("click", () => {
        startChapterExam(chapterId);
      });
  }

  function openLesson(index) {
    currentLesson = currentChapter.lessons[index];

    root.innerHTML = `
      <div class="site-shell ${mode}">
        <header class="topbar">
          <button class="back-btn" id="backChapter">← فصل</button>
          <div class="brand">F<span>•</span>ACTOR</div>
          <span>درس ${index + 1}</span>
        </header>

        <main class="lesson-page">
          <div class="lesson-heading">
            <span class="eyebrow">
              فصل ${currentChapter.id} | درس ${index + 1}
            </span>

            <h1>${escapeHTML(currentLesson.title)}</h1>
          </div>

          <article class="learning-card">
            <div class="learning-icon">📘</div>
            <h2>آموزش درس</h2>
            <p>${escapeHTML(currentLesson.explain)}</p>
          </article>

          <article class="example-card">
            <div class="learning-icon">✏️</div>
            <h2>مثال آموزشی</h2>
            <p>${escapeHTML(currentLesson.example)}</p>
          </article>

          <article class="warning-card">
            <div class="learning-icon">💡</div>
            <h2>نکته مهم</h2>
            <p>${escapeHTML(currentLesson.pitfall)}</p>
          </article>

          <div class="lesson-actions">
            <button class="primary-btn" id="lessonQuiz">
              آزمون این درس
            </button>

            <button class="secondary-btn" id="completeLesson">
              تکمیل درس
            </button>
          </div>
        </main>

        <footer class="site-footer">
          ${escapeHTML(META.footer)}
        </footer>
      </div>
    `;

    document.getElementById("backChapter")
      .addEventListener("click", () => {
        openChapter(currentChapter.id);
      });

    document.getElementById("lessonQuiz")
      .addEventListener("click", () => {
        startLessonExam(currentChapter.id, index);
      });

    document.getElementById("completeLesson")
      .addEventListener("click", () => {
        markCompleted(currentChapter.id, index);
        alert("این درس به فهرست درس‌های تکمیل‌شده اضافه شد.");
        openLesson(index);
      });
  }

  /* -----------------------------------------------
     QUESTION GENERATOR
     Questions are generated from the lesson content.
  ------------------------------------------------ */

  function createQuestion(lesson, chapterId, index, pool) {
    const otherLessons = pool.filter(
      item => item.title !== lesson.title
    );

    const wrongAnswers = shuffle(
      otherLessons.map(item => item.explain)
    ).slice(0, 3);

    const options = shuffle([
      lesson.explain,
      ...wrongAnswers
    ]);

    return {
      title: `کدام گزینه توضیح درست‌تری درباره «${lesson.title}» ارائه می‌دهد؟`,
      options,
      correct: options.indexOf(lesson.explain),
      chapterId,
      lessonIndex: index
    };
  }

  function buildLessonQuestions(chapterId, lessonIndex) {
    const chapter = DATA.chapters.find(
      item => item.id === chapterId
    );

    const pool = allLessons();
    const lesson = chapter.lessons[lessonIndex];

    return [
      createQuestion(lesson, chapterId, lessonIndex, pool)
    ];
  }

  function buildChapterQuestions(chapterId) {
    const chapter = DATA.chapters.find(
      item => item.id === chapterId
    );

    const pool = allLessons();

    return chapter.lessons.map((lesson, index) =>
      createQuestion(lesson, chapterId, index, pool)
    );
  }

  function buildMidtermQuestions() {
    const lessons = DATA.chapters
      .filter(chapter => chapter.id <= 4)
      .flatMap(chapter => chapter.lessons.map(
        (lesson, index) => ({
          ...lesson,
          chapterId: chapter.id,
          lessonIndex: index
        })
      ));

    return shuffle(lessons).slice(0, 12).map(lesson =>
      createQuestion(
        lesson,
        lesson.chapterId,
        lesson.lessonIndex,
        allLessons()
      )
    );
  }

  function buildFinalQuestions() {
    const lessons = shuffle(allLessons()).slice(0, 20);

    return lessons.map(lesson =>
      createQuestion(
        lesson,
        lesson.chapterId,
        lesson.lessonIndex,
        allLessons()
      )
    );
  }

  /* -----------------------------------------------
     EXAM START
  ------------------------------------------------ */

  function startLessonExam(chapterId, lessonIndex) {
    currentQuiz = buildLessonQuestions(chapterId, lessonIndex);
    startQuiz(`آزمون درس ${lessonIndex + 1} - فصل ${chapterId}`);
  }

  function startChapterExam(chapterId) {
    currentQuiz = buildChapterQuestions(chapterId);
    startQuiz(`آزمون فصل ${chapterId}`);
  }

  function startExam(type) {
    if (type === "midterm") {
      currentQuiz = buildMidtermQuestions();
      startQuiz("آزمون میان‌ترم");
    } else {
      currentQuiz = buildFinalQuestions();
      startQuiz("آزمون پایان‌ترم");
    }
  }

  function startQuiz(title) {
    if (!currentQuiz.length) return;

    quizTitle = title;
    currentQuestion = 0;
    score = 0;
    answers = [];
    quizStarted = true;

    renderQuestion();
  }

  function renderQuestion() {
    const question = currentQuiz[currentQuestion];

    if (!question) {
      showQuizResult();
      return;
    }

    root.innerHTML = `
      <div class="site-shell ${mode}">
        <header class="topbar">
          <button class="back-btn" id="cancelQuiz">خروج</button>
          <div class="brand">F<span>•</span>ACTOR</div>
          <span>آزمون</span>
        </header>

        <main class="quiz-page">
          <div class="quiz-header">
            <span class="eyebrow">${escapeHTML(quizTitle)}</span>
            <h1>زمان سنجش دانسته‌ها</h1>
            <p>
              سؤال ${currentQuestion + 1}
              از ${currentQuiz.length}
            </p>
          </div>

          <div class="quiz-progress">
            <div style="width:${
              (currentQuestion / currentQuiz.length) * 100
            }%"></div>
          </div>

          <section class="question-card">
            <span class="question-number">
              QUESTION ${currentQuestion + 1}
            </span>

            <h2>${escapeHTML(question.title)}</h2>

            <div class="answer-options">
              ${question.options.map((option, index) => `
                <button class="answer-option"
                  data-answer="${index}">
                  <span>${["الف", "ب", "ج", "د"][index]}</span>
                  <strong>${escapeHTML(option)}</strong>
                </button>
              `).join("")}
            </div>
          </section>
        </main>

        <footer class="site-footer">
          ${escapeHTML(META.footer)}
        </footer>
      </div>
    `;

    document.getElementById("cancelQuiz")
      .addEventListener("click", () => {
        quizStarted = false;
        renderDashboard();
      });

    document.querySelectorAll("[data-answer]")
      .forEach(button => {
        button.addEventListener("click", () => {
          selectAnswer(Number(button.dataset.answer));
        });
      });
  }

  function selectAnswer(selected) {
    const question = currentQuiz[currentQuestion];
    const correct = selected === question.correct;

    answers.push({
      selected,
      correct,
      question: question.title
    });

    if (correct) score++;

    currentQuestion++;

    if (currentQuestion < currentQuiz.length) {
      renderQuestion();
    } else {
      showQuizResult();
    }
  }

  function showQuizResult() {
    quizStarted = false;

    const total = currentQuiz.length;
    const percent = Math.round(score / total * 100);

    student.scores.push({
      title: quizTitle,
      score: percent,
      correct: score,
      total,
      date: new Date().toLocaleDateString("fa-IR")
    });

    saveProgress();

    root.innerHTML = `
      <div class="site-shell ${mode}">
        <main class="result-page">
          <div class="result-icon">
            ${percent >= 70 ? "🏆" : "📚"}
          </div>

          <span class="eyebrow">EXAM COMPLETED</span>

          <h1>آزمون به پایان رسید</h1>
          <h2>${escapeHTML(quizTitle)}</h2>

          <div class="score-circle">
            <strong>${percent}%</strong>
            <span>درصد پاسخ صحیح</span>
          </div>

          <div class="result-stats">
            <div>
              <strong>${score}</strong>
              <span>پاسخ صحیح</span>
            </div>

            <div>
              <strong>${total - score}</strong>
              <span>پاسخ نادرست</span>
            </div>

            <div>
              <strong>${total}</strong>
              <span>کل سؤال‌ها</span>
            </div>
          </div>

          <div class="result-message">
            ${percent >= 90
              ? "عملکرد بسیار خوبی داشتی!"
              : percent >= 70
                ? "خوب پیش رفتی؛ ادامه بده."
                : "با مرور درس‌ها می‌توانی بهتر شوی."}
          </div>

          <button class="primary-btn" id="resultHome">
            بازگشت به صفحه اصلی
          </button>

          <button class="secondary-btn" id="showAnswers">
            مشاهده پاسخ‌نامه
          </button>

          <div id="answerReview"></div>
        </main>

        <footer class="site-footer">
          ${escapeHTML(META.footer)}
        </footer>
      </div>
    `;

    document.getElementById("resultHome")
      .addEventListener("click", renderDashboard);

    document.getElementById("showAnswers")
      .addEventListener("click", renderAnswerReview);
  }

  function renderAnswerReview() {
    const area = document.getElementById("answerReview");

    area.innerHTML = `
      <section class="answer-review">
        <h2>پاسخ‌نامه آزمون</h2>

        ${currentQuiz.map((question, index) => {
          const answer = answers[index];

          return `
            <article class="review-item">
              <h3>سؤال ${index + 1}</h3>
              <p>${escapeHTML(question.title)}</p>

              <p>
                پاسخ صحیح:
                <strong>
                  ${escapeHTML(question.options[question.correct])}
                </strong>
              </p>

              <span class="${answer.correct ? "correct" : "incorrect"}">
                ${answer.correct ? "پاسخ صحیح" : "پاسخ نادرست"}
              </span>
            </article>
          `;
        }).join("")}
      </section>
    `;

    area.scrollIntoView({ behavior: "smooth" });
  }

  /* -----------------------------------------------
     THEME
  ------------------------------------------------ */

  function applyTheme() {
    root.classList.toggle(
      "dark-theme",
      student.theme === "dark"
    );
  }

  function toggleTheme() {
    student.theme =
      student.theme === "dark" ? "light" : "dark";

    saveProgress();
    renderDashboard();
  }

  /* -----------------------------------------------
     APPLICATION START
  ------------------------------------------------ */

  const savedStudent = loadProgress();

  if (savedStudent) {
    student = savedStudent;
    renderDashboard();
  } else {
    showLogin();
  }

})();
