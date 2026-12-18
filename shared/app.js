
/* =====================================================
   FACTOR ACADEMY - MAIN ENGINE
   Shared by SIMPLE and FANTASY
   Version 2.0.0
===================================================== */

(() => {
  "use strict";

  const DATA = window.FACTOR_DATA;
  const META = window.FACTOR_META || {};
  const STORAGE_KEY = "FACTOR_STUDENT_V2";

  if (!DATA || !Array.isArray(DATA.chapters)) {
    document.body.innerHTML =
      "<h2 dir='rtl'>خطا: فایل curriculum.js بارگذاری نشده است.</h2>";
    return;
  }

  let app = document.getElementById("app");

  if (!app) {
    app = document.createElement("main");
    app.id = "app";
    document.body.appendChild(app);
  }

  const mode = document.body.dataset.mode || "simple";

  let student = null;
  let currentChapter = null;
  let currentLessonIndex = 0;
  let currentQuiz = [];
  let currentQuestion = 0;
  let score = 0;
  let answers = [];
  let quizTitle = "";
  let returnPage = "dashboard";

  const $ = (selector, parent = app) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = app) =>
    [...parent.querySelectorAll(selector)];

  /* -----------------------------------------------
     BASIC UTILITIES
  ------------------------------------------------ */

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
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

  function getLesson(chapterId, lessonIndex) {
    const chapter = DATA.chapters.find(
      item => item.id === Number(chapterId)
    );

    return chapter?.lessons[lessonIndex] || null;
  }

  function getChapterProgress(chapter) {
    return chapter.lessons.filter((lesson, index) =>
      isCompleted(chapter.id, index)
    ).length;
  }

  function getTotalLessons() {
    return allLessons().length;
  }

  function getProgressPercent() {
    return Math.round(
      student.completed.length / getTotalLessons() * 100
    );
  }

  /* -----------------------------------------------
     STORAGE
  ------------------------------------------------ */

  function saveProgress() {
    if (!student) return;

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
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      if (!saved || !saved.name) return null;

      return {
        name: saved.name,
        completed: Array.isArray(saved.completed)
          ? saved.completed : [],
        scores: Array.isArray(saved.scores)
          ? saved.scores : [],
        theme: saved.theme === "dark" ? "dark" : "light"
      };
    } catch {
      return null;
    }
  }

  /* -----------------------------------------------
     EXTRA VISUAL ANIMATIONS
  ------------------------------------------------ */

  function installMotionStyles() {
    if ($("#factor-motion-styles", document)) return;

    const style = document.createElement("style");
    style.id = "factor-motion-styles";

    style.textContent = `
      .factor-motion {
        position: relative;
        min-height: 190px;
        margin: 22px 0;
        padding: 22px;
        border-radius: 22px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background:
          radial-gradient(circle at 50% 50%,
          rgba(48,180,150,.22), transparent 60%),
          linear-gradient(135deg,#102e3a,#17213e);
        color: white;
      }

      .factor-motion::before,
      .factor-motion::after {
        content: "";
        position: absolute;
        width: 130px;
        height: 130px;
        border: 1px solid rgba(255,255,255,.18);
        border-radius: 50%;
        animation: factorOrbit 8s linear infinite;
      }

      .factor-motion::after {
        width: 175px;
        height: 175px;
        animation-direction: reverse;
      }

      .factor-motion-symbol {
        z-index: 1;
        font-size: clamp(42px,10vw,76px);
        font-weight: 900;
        animation: factorFloat 3s ease-in-out infinite;
        text-shadow: 0 0 25px rgba(100,255,220,.5);
      }

      .factor-motion-label {
        position: absolute;
        bottom: 17px;
        font-size: 13px;
        opacity: .85;
        z-index: 2;
      }

      .factor-motion-dot {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #8df5d0;
        box-shadow: 0 0 18px #8df5d0;
        animation: factorFloat 2.5s ease-in-out infinite;
      }

      .factor-motion-dot:nth-child(2) {
        top: 24px;
        right: 18%;
      }

      .factor-motion-dot:nth-child(3) {
        bottom: 35px;
        left: 18%;
        animation-delay: .7s;
      }

      .factor-motion-dot:nth-child(4) {
        top: 35px;
        left: 22%;
        animation-delay: 1.2s;
      }

      @keyframes factorOrbit {
        from { transform: rotate(0deg) scale(.8); }
        to { transform: rotate(360deg) scale(1.15); }
      }

      @keyframes factorFloat {
        0%,100% { transform: translateY(0); }
        50% { transform: translateY(-12px); }
      }

      .learning-steps {
        display: grid;
        gap: 12px;
        margin: 18px 0;
      }

      .learning-step {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px;
        border-radius: 15px;
        background: rgba(100,150,150,.09);
      }

      .learning-step-number {
        min-width: 30px;
        height: 30px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: rgba(40,170,140,.2);
        font-weight: bold;
      }

      .practice-card {
        padding: 20px;
        margin: 18px 0;
        border-radius: 18px;
        background: rgba(100,150,150,.09);
      }

      .practice-answer {
        display: none;
        margin-top: 15px;
        padding: 14px;
        border-radius: 12px;
        background: rgba(30,170,120,.12);
      }

      .practice-answer.visible {
        display: block;
        animation: factorFloat .4s ease;
      }

      .lesson-complete {
        color: #159b72;
        font-weight: bold;
      }

      .answer-option:disabled {
        cursor: default;
        opacity: .75;
      }

      .review-item {
        text-align: right;
      }

      .review-item .correct-answer {
        color: #159b72;
      }

      .review-item .wrong-answer {
        color: #d65b5b;
      }

      .result-page .answer-review {
        margin-top: 24px;
        text-align: right;
      }
    `;

    document.head.appendChild(style);
  }

  function getMotionInfo(chapterId) {
    const scenes = {
      1: ["−۵  ←  ۰  →  +۵", "محور عددها"],
      2: ["۲ × ۲ × ۳", "تجزیه به عامل‌های اول"],
      3: ["△  □  ⬡", "جهان چندضلعی‌ها"],
      4: ["۲x + ۳ = ۱۱", "سفر به دنیای معادله"],
      5: ["→  ↑  ↗", "حرکت و جهت بردارها"],
      6: ["△  ۱۸۰°", "زاویه‌های مثلث"],
      7: ["۲³ = ۸", "توان و ریشه دوم"],
      8: ["۱  ۲  ۳  ۴", "داده‌ها و احتمال"],
      9: ["◯  ⊙", "ساختار دایره"]
    };

    return scenes[chapterId] || ["∑", "دنیای ریاضی"];
  }

  function renderMotion(chapterId) {
    const info = getMotionInfo(chapterId);

    return `
      <section class="factor-motion" aria-label="نمایش متحرک آموزشی">
        <span class="factor-motion-dot"></span>
        <span class="factor-motion-dot"></span>
        <span class="factor-motion-dot"></span>
        <div class="factor-motion-symbol">
          ${escapeHTML(info[0])}
        </div>
        <span class="factor-motion-label">
          ${escapeHTML(info[1])}
        </span>
      </section>
    `;
  }

  /* -----------------------------------------------
     LOGIN
  ------------------------------------------------ */

  function showLogin() {
    app.innerHTML = `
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

          <small>
            پیشرفت تو در همین مرورگر ذخیره می‌شود.
          </small>
        </div>
      </section>
    `;

    $("#loginForm").addEventListener("submit", event => {
      event.preventDefault();

      const name = $("#studentName").value.trim();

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

  /* -----------------------------------------------
     SHARED HEADER AND FOOTER
  ------------------------------------------------ */

  function header(extra = "") {
    return `
      <header class="topbar">
        ${extra}
        <div class="brand">F<span>•</span>ACTOR</div>
        <span class="student-info">
          ${escapeHTML(student.name)}
        </span>
      </header>
    `;
  }

  function footer() {
    return `
      <footer class="site-footer">
        <strong>
          ${escapeHTML(
            META.footer ||
            "ساخته شده توسط علیسان جودی | مدرسه شاهد شهید آخوندی‌ها | کلاس ۸.۲"
          )}
        </strong>
        <p>FACTOR | آکادمی آموزشی ریاضی هشتم</p>
      </footer>
    `;
  }

  function shell(content) {
    app.innerHTML = `
      <div class="site-shell ${mode}">
        ${content}
      </div>
    `;

    applyTheme();
  }

  /* -----------------------------------------------
     DASHBOARD
  ------------------------------------------------ */

  function renderDashboard() {
    const lessonCount = getTotalLessons();
    const completedCount = student.completed.length;
    const percent = getProgressPercent();

    shell(`
      <header class="topbar">
        <a class="brand" href="../index.html">
          F<span>•</span>ACTOR
        </a>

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
              const done = getChapterProgress(chapter);

              return `
                <button class="chapter-card"
                  data-chapter="${chapter.id}">

                  <div class="chapter-image">
                    <img
                      src="../assets/chapter-${chapter.id}.svg"
                      alt="${escapeHTML(chapter.title)}"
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

      ${footer()}
    `);

    renderRecentScores();

    $("#startLearning").addEventListener("click", () => {
      $("#chapters").scrollIntoView({ behavior: "smooth" });
    });

    $$("[data-chapter]").forEach(button => {
      button.addEventListener("click", () => {
        openChapter(Number(button.dataset.chapter));
      });
    });

    $$("[data-exam]").forEach(button => {
      button.addEventListener("click", () => {
        startExam(button.dataset.exam);
      });
    });

    $("#themeToggle").addEventListener("click", toggleTheme);
  }

  function renderRecentScores() {
    const area = $("#recentScores");

    if (!area) return;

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
          <strong>${Number(item.score)}%</strong>
        </div>
      `).join("");
  }

  /* -----------------------------------------------
     CHAPTER PAGE
  ------------------------------------------------ */

  function openChapter(chapterId) {
    currentChapter = DATA.chapters.find(
      chapter => chapter.id === Number(chapterId)
    );

    if (!currentChapter) return;

    shell(`
      ${header(`
        <button class="back-btn" id="backHome">
          ← بازگشت
        </button>
      `)}

      <main class="content-page">
        <div class="chapter-cover">
          <img
            src="../assets/chapter-${chapterId}.svg"
            alt="${escapeHTML(currentChapter.title)}"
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

      ${footer()}
    `);

    $("#backHome").addEventListener("click", renderDashboard);

    $$("[data-lesson]").forEach(button => {
      button.addEventListener("click", () => {
        openLesson(Number(button.dataset.lesson));
      });
    });

    $("#chapterTest").addEventListener("click", () => {
      startChapterExam(chapterId);
    });
  }

  /* -----------------------------------------------
     LESSON PAGE
  ------------------------------------------------ */

  function openLesson(index) {
    currentLessonIndex = index;

    const lesson = currentChapter?.lessons[index];

    if (!lesson) return;

    const completed = isCompleted(currentChapter.id, index);

    const steps = [
      "ابتدا توضیح درس را با دقت بخوان.",
      "مثال آموزشی را مرحله‌به‌مرحله بررسی کن.",
      "به نکته مهم درس توجه کن.",
      "تمرین تشریحی را بدون نگاه کردن به پاسخ حل کن."
    ];

    shell(`
      ${header(`
        <button class="back-btn" id="backChapter">
          ← فصل
        </button>
      `)}

      <main class="lesson-page">
        <div class="lesson-heading">
          <span class="eyebrow">
            فصل ${currentChapter.id} | درس ${index + 1}
          </span>

          <h1>${escapeHTML(lesson.title)}</h1>

          ${completed
            ? '<p class="lesson-complete">✓ این درس قبلاً تکمیل شده است.</p>'
            : ""}
        </div>

        ${renderMotion(currentChapter.id)}

        <article class="learning-card">
          <div class="learning-icon">📘</div>
          <h2>آموزش درس</h2>
          <p>${escapeHTML(lesson.explain)}</p>
        </article>

        <article class="example-card">
          <div class="learning-icon">✏️</div>
          <h2>مثال آموزشی</h2>
          <p>${escapeHTML(lesson.example)}</p>
        </article>

        <article class="warning-card">
          <div class="learning-icon">💡</div>
          <h2>نکته مهم</h2>
          <p>${escapeHTML(lesson.pitfall)}</p>
        </article>

        <section class="learning-steps">
          <h2>مسیر یادگیری این درس</h2>

          ${steps.map((step, i) => `
            <div class="learning-step">
              <span class="learning-step-number">${i + 1}</span>
              <span>${escapeHTML(step)}</span>
            </div>
          `).join("")}
        </section>

        <section class="practice-card">
          <h2>تمرین تشریحی</h2>
          <p>
            با توجه به توضیح و مثال این درس،
            موضوع اصلی این مبحث را با زبان خودت توضیح بده.
          </p>

          <button class="secondary-btn" id="showPracticeAnswer">
            نمایش راهنمای پاسخ
          </button>

          <div class="practice-answer" id="practiceAnswer">
            <strong>راهنمای پاسخ:</strong>
            <p>${escapeHTML(lesson.explain)}</p>
            <p><strong>نمونه:</strong> ${escapeHTML(lesson.example)}</p>
          </div>
        </section>

        <div class="lesson-actions">
          <button class="primary-btn" id="lessonQuiz">
            آزمون این درس
          </button>

          <button class="secondary-btn" id="completeLesson">
            ${completed ? "درس تکمیل شده است" : "تکمیل درس"}
          </button>
        </div>

        <div class="lesson-navigation">
          <button class="secondary-btn" id="previousLesson"
            ${index === 0 ? "disabled" : ""}>
            درس قبلی
          </button>

          <button class="secondary-btn" id="nextLesson"
            ${index === currentChapter.lessons.length - 1 ? "disabled" : ""}>
            درس بعدی
          </button>
        </div>
      </main>

      ${footer()}
    `);

    $("#backChapter").addEventListener("click", () => {
      openChapter(currentChapter.id);
    });

    $("#lessonQuiz").addEventListener("click", () => {
      startLessonExam(currentChapter.id, index);
    });

    $("#completeLesson").addEventListener("click", () => {
      markCompleted(currentChapter.id, index);
      openLesson(index);
    });

    $("#showPracticeAnswer").addEventListener("click", () => {
      const answer = $("#practiceAnswer");
      answer.classList.toggle("visible");

      $("#showPracticeAnswer").textContent =
        answer.classList.contains("visible")
          ? "مخفی کردن پاسخ"
          : "نمایش راهنمای پاسخ";
    });

    $("#previousLesson").addEventListener("click", () => {
      if (index > 0) openLesson(index - 1);
    });

    $("#nextLesson").addEventListener("click", () => {
      if (index < currentChapter.lessons.length - 1) {
        openLesson(index + 1);
      }
    });
  }

  /* -----------------------------------------------
     QUESTION GENERATOR
     Questions are based on the supplied curriculum.
  ------------------------------------------------ */

  function createQuestion(target, variant, pool) {
    const otherTitles = pool
      .filter(item =>
        item.title !== target.title
      )
      .map(item => item.title);

    const wrongOptions = shuffle(
      [...new Set(otherTitles)]
    ).slice(0, 3);

    const options = shuffle([
      target.title,
      ...wrongOptions
    ]);

    const prompt = variant === "example"
      ? `این مثال مربوط به کدام مبحث است؟ «${target.example}»`
      : `این توضیح درباره کدام مبحث است؟ «${target.explain}»`;

    return {
      title: prompt,
      options,
      correct: options.indexOf(target.title),
      chapterId: target.chapterId,
      lessonIndex: target.lessonIndex,
      explanation: target.explain
    };
  }

  function buildLessonQuestions(chapterId, lessonIndex) {
    const lesson = getLesson(chapterId, lessonIndex);

    if (!lesson) return [];

    const target = {
      ...lesson,
      chapterId,
      lessonIndex
    };

    const pool = allLessons();

    return shuffle([
      createQuestion(target, "explain", pool),
      createQuestion(target, "example", pool)
    ]);
  }

  function buildChapterQuestions(chapterId) {
    const chapter = DATA.chapters.find(
      item => item.id === Number(chapterId)
    );

    if (!chapter) return [];

    const pool = allLessons();

    return shuffle(
      chapter.lessons.flatMap((lesson, index) => {
        const target = {
          ...lesson,
          chapterId,
          lessonIndex: index
        };

        return [
          createQuestion(target, "explain", pool),
          createQuestion(target, "example", pool)
        ];
      })
    );
  }

  function buildMidtermQuestions() {
    const lessons = allLessons().filter(
      lesson => lesson.chapterId <= 4
    );

    return shuffle(
      lessons.map(lesson =>
        createQuestion(lesson, "explain", lessons)
      )
    ).slice(0, 12);
  }

  function buildFinalQuestions() {
    const lessons = allLessons();

    return shuffle(
      lessons.map(lesson =>
        createQuestion(lesson, "example", lessons)
      )
    ).slice(0, 20);
  }

  /* -----------------------------------------------
     EXAM START
  ------------------------------------------------ */

  function launchConnectedExam(type, title, options = {}, fallbackQuestions = []) {
    const examAPI = window.FACTOR_EXAM_API;

    // در صورت در دسترس بودن موتور چهارنوعی، همان موتور اجرا می‌شود.
    if (examAPI && typeof examAPI.start === "function") {
      examAPI.start({
        type,
        title,
        chapterId: options.chapterId,
        lessonIndex: options.lessonIndex,
        onComplete(result) {
          student.scores.push({
            title,
            score: result.score,
            correct: result.correct + result.partial * 0.5,
            total: result.total,
            date: result.date
          });

          saveProgress();
          returnFromQuiz();
        },
        onExit() {
          returnFromQuiz();
        }
      });
      return;
    }

    // مسیر جایگزین برای زمانی که موتور آزمون بارگذاری نشده باشد.
    currentQuiz = fallbackQuestions;
    startQuiz(title);
  }

  function startLessonExam(chapterId, lessonIndex) {
    returnPage = "lesson";
    const title = `آزمون درس ${lessonIndex + 1} - فصل ${chapterId}`;

    launchConnectedExam(
      "lesson",
      title,
      {chapterId, lessonIndex},
      buildLessonQuestions(chapterId, lessonIndex)
    );
  }

  function startChapterExam(chapterId) {
    returnPage = "chapter";
    const title = `آزمون فصل ${chapterId}`;

    launchConnectedExam(
      "chapter",
      title,
      {chapterId},
      buildChapterQuestions(chapterId)
    );
  }

  function startExam(type) {
    returnPage = "dashboard";

    if (type === "midterm") {
      launchConnectedExam(
        "midterm",
        "آزمون میان‌ترم",
        {},
        buildMidtermQuestions()
      );
    } else {
      launchConnectedExam(
        "final",
        "آزمون پایان‌ترم",
        {},
        buildFinalQuestions()
      );
    }
  }

  function startQuiz(title) {
    if (!currentQuiz.length) {
      alert("سؤالی برای این آزمون پیدا نشد.");
      return;
    }

    quizTitle = title;
    currentQuestion = 0;
    score = 0;
    answers = [];

    renderQuestion();
  }

  /* -----------------------------------------------
     QUIZ SCREEN
  ------------------------------------------------ */

  function renderQuestion() {
    const question = currentQuiz[currentQuestion];

    if (!question) {
      showQuizResult();
      return;
    }

    const progress = Math.round(
      currentQuestion / currentQuiz.length * 100
    );

    shell(`
      ${header(`
        <button class="back-btn" id="cancelQuiz">
          خروج
        </button>
      `)}

      <main class="quiz-page">
        <div class="quiz-header">
          <span class="eyebrow">
            ${escapeHTML(quizTitle)}
          </span>

          <h1>زمان سنجش دانسته‌ها</h1>

          <p>
            سؤال ${currentQuestion + 1}
            از ${currentQuiz.length}
          </p>
        </div>

        <div class="quiz-progress">
          <div style="width:${progress}%"></div>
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

      ${footer()}
    `);

    $("#cancelQuiz").addEventListener("click", () => {
      if (!confirm("آیا می‌خواهی از آزمون خارج شوی؟")) return;
      returnFromQuiz();
    });

    $$("[data-answer]").forEach(button => {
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
      question: question.title,
      correctText: question.options[question.correct],
      selectedText: question.options[selected],
      explanation: question.explanation
    });

    if (correct) score++;

    currentQuestion++;

    if (currentQuestion < currentQuiz.length) {
      renderQuestion();
    } else {
      showQuizResult();
    }
  }

  function returnFromQuiz() {
    if (returnPage === "lesson" && currentChapter) {
      openLesson(currentLessonIndex);
    } else if (returnPage === "chapter" && currentChapter) {
      openChapter(currentChapter.id);
    } else {
      renderDashboard();
    }
  }

  /* -----------------------------------------------
     QUIZ RESULT
  ------------------------------------------------ */

  function showQuizResult() {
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

    shell(`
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

        <button class="secondary-btn" id="returnPrevious">
          بازگشت به صفحه قبلی
        </button>

        <button class="secondary-btn" id="showAnswers">
          مشاهده پاسخ‌نامه
        </button>

        <div id="answerReview"></div>
      </main>

      ${footer()}
    `);

    $("#resultHome").addEventListener("click", renderDashboard);
    $("#returnPrevious").addEventListener("click", returnFromQuiz);
    $("#showAnswers").addEventListener("click", renderAnswerReview);
  }

  function renderAnswerReview() {
    const area = $("#answerReview");

    area.innerHTML = `
      <section class="answer-review">
        <h2>پاسخ‌نامه آزمون</h2>

        ${currentQuiz.map((question, index) => {
          const answer = answers[index];

          if (!answer) return "";

          return `
            <article class="review-item">
              <h3>سؤال ${index + 1}</h3>

              <p>${escapeHTML(question.title)}</p>

              <p>
                پاسخ انتخاب‌شده:
                <strong class="${answer.correct
                  ? "correct-answer"
                  : "wrong-answer"}">
                  ${escapeHTML(answer.selectedText)}
                </strong>
              </p>

              <p>
                پاسخ صحیح:
                <strong class="correct-answer">
                  ${escapeHTML(answer.correctText)}
                </strong>
              </p>

              <p>
                توضیح:
                ${escapeHTML(answer.explanation)}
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
    if (!student) return;

    // رنگ‌بندی تم در CSS روی پوسته سایت تعریف شده است.
    const siteShell = $(".site-shell");

    if (siteShell) {
      siteShell.classList.toggle(
        "dark-theme",
        student.theme === "dark"
      );
    }

    document.body.dataset.theme = student.theme;
  }

  function toggleTheme() {
    student.theme =
      student.theme === "dark" ? "light" : "dark";

    saveProgress();
    renderDashboard();
  }

  /* -----------------------------------------------
     START APPLICATION
  ------------------------------------------------ */

  installMotionStyles();

  const savedStudent = loadProgress();

  if (savedStudent) {
    student = savedStudent;
    renderDashboard();
  } else {
    showLogin();
  }

})();
