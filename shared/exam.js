
/* =====================================================
   FACTOR ACADEMY - CONNECTED EXAM ENGINE
   Version 4.0.0
   API: window.FACTOR_EXAM_API
   Four question types | RTL | Local integration
===================================================== */

(() => {
  "use strict";

  if (window.FACTOR_EXAM_API) return;

  const DATA = window.FACTOR_DATA;
  if (!DATA || !Array.isArray(DATA.chapters)) {
    console.error("FACTOR: curriculum.js بارگذاری نشده است.");
    return;
  }

  const BANK = [
    // فصل ۱
    {c:1,t:"mcq",q:"حاصل عبارت ۸- + ۱۳ کدام است؟",o:["۵","۲۱-","۵-","۲۱"],a:[0],e:"۸- + ۱۳ = ۵"},
    {c:1,t:"blank",q:"حاصل ۳/۴ + ۱/۴ برابر با .... است.",a:["۱","یک","1"],e:"۴/۴ = ۱"},
    {c:1,t:"multi",q:"کدام عددها گویا هستند؟",o:["۱/۲","√۲","۳","π"],a:[0,2],e:"عدد گویا را می‌توان به صورت کسر دو عدد صحیح نوشت."},
    {c:1,t:"essay",q:"حاصل عبارت ۱۲- + ۵ - ۳ را با نوشتن مراحل به دست آور.",a:"ابتدا ۱۲- + ۵ = ۷- و سپس ۷- - ۳ = ۱۰-.",e:"پاسخ نهایی: ۱۰-."},

    // فصل ۲
    {c:2,t:"mcq",q:"کدام عدد اول است؟",o:["۱","۹","۱۳","۱۵"],a:[2],e:"۱۳ فقط دو شمارنده مثبت ۱ و ۱۳ دارد."},
    {c:2,t:"blank",q:"کوچک‌ترین عدد اول .... است.",a:["۲","دو","2"],e:"عدد ۲ کوچک‌ترین عدد اول و تنها عدد اول زوج است."},
    {c:2,t:"multi",q:"کدام عددها مرکب هستند؟",o:["۴","۷","۱۲","۱۷"],a:[0,2],e:"۴ و ۱۲ بیش از دو شمارنده دارند."},
    {c:2,t:"essay",q:"عدد ۲۴ را به عوامل اول تجزیه کن.",a:"۲۴ = ۲ × ۲ × ۲ × ۳ = ۲³ × ۳",e:"تجزیه درست: ۲³ × ۳."},

    // فصل ۳
    {c:3,t:"mcq",q:"مجموع زاویه‌های داخلی یک چهارضلعی چند درجه است؟",o:["۱۸۰","۲۷۰","۳۶۰","۵۴۰"],a:[2],e:"(۴ - ۲) × ۱۸۰ = ۳۶۰ درجه"},
    {c:3,t:"blank",q:"مجموع زاویه‌های داخلی پنج‌ضلعی برابر .... درجه است.",a:["۵۴۰","540"],e:"(۵ - ۲) × ۱۸۰ = ۵۴۰"},
    {c:3,t:"multi",q:"کدام شکل‌ها چندضلعی هستند؟",o:["مثلث","دایره","مربع","شکل بسته با ضلع خمیده"],a:[0,2],e:"چندضلعی شکلی بسته با ضلع‌های مستقیم است."},
    {c:3,t:"essay",q:"فرمول مجموع زاویه‌های داخلی یک n ضلعی را بنویس و برای شش‌ضلعی حساب کن.",a:"(n - 2) × 180؛ برای شش‌ضلعی: ۴ × ۱۸۰ = ۷۲۰ درجه.",e:"پاسخ: ۷۲۰ درجه."},

    // فصل ۴
    {c:4,t:"mcq",q:"اگر x=4 باشد، مقدار ۳x+۲ چیست؟",o:["۱۰","۱۲","۱۴","۱۶"],a:[2],e:"۳ × ۴ + ۲ = ۱۴"},
    {c:4,t:"blank",q:"اگر x+۷=۱۲ باشد، x برابر .... است.",a:["۵","پنج","5"],e:"x = ۱۲ - ۷ = ۵"},
    {c:4,t:"multi",q:"کدام عبارت‌ها هم‌جنس هستند؟",o:["۳x و ۵x","۲x و ۲y","۴a و ۷a","x و x²"],a:[0,2],e:"عبارت‌های هم‌جنس قسمت حرفی یکسان دارند."},
    {c:4,t:"essay",q:"معادله ۲x-۳=۹ را مرحله‌به‌مرحله حل کن.",a:"۲x=۱۲ و در نتیجه x=۶",e:"پاسخ نهایی x=۶ است."},

    // فصل ۵
    {c:5,t:"mcq",q:"نقطه (۳،۲) در کدام ربع قرار دارد؟",o:["اول","دوم","سوم","چهارم"],a:[0],e:"هر دو مختصه مثبت‌اند؛ پس نقطه در ربع اول است."},
    {c:5,t:"blank",q:"مختصه x نقطه (۵،۳) برابر .... است.",a:["۵","پنج","5"],e:"مختصه اول، x است."},
    {c:5,t:"multi",q:"کدام موارد درباره بردار درست هستند؟",o:["دارای اندازه است","دارای جهت است","همیشه فقط یک نقطه است","با پیکان نمایش داده می‌شود"],a:[0,1,3],e:"بردار دارای اندازه و جهت است و معمولاً با پیکان نمایش داده می‌شود."},
    {c:5,t:"essay",q:"نقطه A(۲،۳) را ۳ واحد به راست و ۲ واحد به بالا منتقل کن. مختصات جدید را بنویس.",a:"مختصه x برابر ۵ و مختصه y برابر ۵ می‌شود؛ پس (۵،۵).",e:"مختصات جدید: (۵،۵)."},

    // فصل ۶
    {c:6,t:"mcq",q:"مجموع زاویه‌های داخلی هر مثلث چند درجه است؟",o:["۹۰","۱۸۰","۲۷۰","۳۶۰"],a:[1],e:"مجموع زاویه‌های داخلی هر مثلث ۱۸۰ درجه است."},
    {c:6,t:"blank",q:"اگر دو زاویه مثلث ۵۰ و ۶۰ درجه باشند، زاویه سوم .... درجه است.",a:["۷۰","70"],e:"۱۸۰ - ۵۰ - ۶۰ = ۷۰"},
    {c:6,t:"multi",q:"کدام مثلث‌ها از نظر ضلع نام‌گذاری می‌شوند؟",o:["متساوی‌الاضلاع","متساوی‌الساقین","قائم‌الزاویه","مختلف‌الاضلاع"],a:[0,1,3],e:"قائم‌الزاویه نوعی دسته‌بندی بر اساس زاویه است."},
    {c:6,t:"essay",q:"آیا با ضلع‌های ۲، ۳ و ۶ می‌توان مثلث ساخت؟ دلیل بیاور.",a:"خیر؛ چون مجموع دو ضلع کوچک‌تر ۲+۳=۵ است و از ضلع سوم یعنی ۶ کوچک‌تر است.",e:"مجموع طول هر دو ضلع باید از ضلع سوم بیشتر باشد."},

    // فصل ۷
    {c:7,t:"mcq",q:"حاصل ۲ به توان ۴ کدام است؟",o:["۸","۱۲","۱۶","۳۲"],a:[2],e:"۲ × ۲ × ۲ × ۲ = ۱۶"},
    {c:7,t:"blank",q:"جذر اصلی ۸۱ برابر .... است.",a:["۹","نه","9"],e:"۹ × ۹ = ۸۱"},
    {c:7,t:"multi",q:"کدام عبارت‌ها درست هستند؟",o:["۲³=۸","۵²=۲۵","۳²=۶","۱۰⁰=۱"],a:[0,1,3],e:"۳² برابر ۹ است، نه ۶."},
    {c:7,t:"essay",q:"حاصل ۲³ + √۴۹ را حساب کن.",a:"۲³=۸ و √۴۹=۷؛ بنابراین ۸+۷=۱۵.",e:"پاسخ نهایی: ۱۵."},

    // فصل ۸
    {c:8,t:"mcq",q:"میانگین عددهای ۲، ۴ و ۶ کدام است؟",o:["۳","۴","۵","۶"],a:[1],e:"(۲+۴+۶) ÷ ۳ = ۴"},
    {c:8,t:"blank",q:"احتمال آمدن عدد ۷ در پرتاب یک تاس معمولی برابر .... است.",a:["۰","صفر","0"],e:"روی تاس معمولی عدد ۷ وجود ندارد."},
    {c:8,t:"multi",q:"کدام موارد معیارهای مرکزی داده‌ها هستند؟",o:["میانگین","میانه","نما","دامنه"],a:[0,1,2],e:"میانگین، میانه و نما معیارهای مرکزی‌اند."},
    {c:8,t:"essay",q:"میانگین داده‌های ۳، ۵، ۷ و ۹ را با راه‌حل محاسبه کن.",a:"مجموع برابر ۲۴ است و ۲۴ تقسیم بر ۴ برابر ۶ می‌شود.",e:"میانگین برابر ۶ است."},

    // فصل ۹
    {c:9,t:"mcq",q:"اگر شعاع دایره ۵ سانتی‌متر باشد، قطر آن چند سانتی‌متر است؟",o:["۵","۱۰","۱۵","۲۰"],a:[1],e:"قطر دو برابر شعاع است: ۲ × ۵ = ۱۰"},
    {c:9,t:"blank",q:"اگر شعاع دایره r باشد، قطر آن برابر .... است.",a:["۲r","2r"],e:"قطر = ۲ × شعاع"},
    {c:9,t:"multi",q:"کدام موارد از اجزای دایره هستند؟",o:["شعاع","قطر","وتر","ارتفاع مثلث"],a:[0,1,2],e:"شعاع، قطر و وتر از اجزای دایره هستند."},
    {c:9,t:"essay",q:"محیط دایره‌ای با شعاع ۳ را با استفاده از عدد π بنویس.",a:"محیط = ۲πr = ۲ × π × ۳ = ۶π",e:"پاسخ: ۶π واحد طول."}
  ];

  const LABELS = {
    mcq: "چهارگزینه‌ای",
    multi: "چندپاسخی",
    blank: "جای خالی",
    essay: "تشریحی"
  };

  const CSS = `
  #fx-overlay{position:fixed;inset:0;z-index:100000;background:#050914eF;
    display:none;align-items:center;justify-content:center;padding:12px;
    direction:rtl;font-family:Tahoma,sans-serif}
  #fx-box{width:min(760px,100%);max-height:94vh;overflow:auto;
    background:#111b32;color:#f5f7ff;border:1px solid #ffffff25;
    border-radius:22px;padding:20px;box-shadow:0 20px 70px #0009}
  #fx-box *{box-sizing:border-box}
  .fx-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .fx-head h2{font-size:19px;margin:5px 0 15px}
  .fx-muted{color:#aab8d2;font-size:13px;line-height:2}
  .fx-btn{border:0;border-radius:12px;padding:12px 17px;background:#5367e8;
    color:white;font-weight:bold;font-size:14px;margin:5px 0;cursor:pointer}
  .fx-btn.alt{background:#253653;color:#e5edff}
  .fx-btn.good{background:#15865e}
  .fx-btn:disabled{opacity:.55}
  .fx-input,.fx-area{width:100%;background:#0b1427;color:white;
    border:1px solid #ffffff30;border-radius:12px;padding:13px;
    font-size:15px;margin:8px 0;font-family:inherit}
  .fx-area{min-height:110px;resize:vertical;line-height:2}
  .fx-question{font-size:17px;line-height:2.1;margin:18px 0}
  .fx-option{display:flex;align-items:center;gap:10px;background:#1a2945;
    border:1px solid #ffffff17;padding:13px;border-radius:12px;
    margin:9px 0;line-height:1.9;cursor:pointer}
  .fx-option input{width:18px;height:18px;accent-color:#7c8cff;flex:none}
  .fx-progress{height:7px;background:#ffffff20;border-radius:10px;
    overflow:hidden;margin:15px 0}
  .fx-progress span{display:block;height:100%;background:#4dd7c1}
  .fx-answer{background:#102e2a;border:1px solid #278b70;
    border-radius:13px;padding:13px;line-height:2;margin:12px 0}
  .fx-card{background:#1a2945;border:1px solid #ffffff18;
    padding:15px;border-radius:14px;margin:10px 0;line-height:2}
  .fx-row{display:flex;gap:8px;flex-wrap:wrap}
  .fx-tag{font-size:11px;background:#ffffff14;padding:6px 10px;
    border-radius:20px;color:#cbd5e1}
  .fx-select{width:100%;background:#0b1427;color:white;
    border:1px solid #ffffff30;border-radius:12px;padding:13px;
    font-size:15px;margin:8px 0;font-family:inherit}
  .fx-close{background:#ffffff16;border:0;color:white;
    border-radius:10px;padding:8px 13px;font-size:20px;cursor:pointer}
  @media(max-width:480px){#fx-box{padding:14px}.fx-question{font-size:15px}}
  `;

  let overlay, content, questions = [], index = 0, results = [];
  let config = {}, finished = false;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    })[ch]);
  }

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(value) {
    return String(value ?? "")
      .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/ي/g, "ی").replace(/ك/g, "ک")
      .replace(/\s/g, "").replace(/٫/g, ".")
      .replace(/,/g, "").replace(/−/g, "-")
      .toLowerCase();
  }

  function mount() {
    if (overlay) return;

    const style = document.createElement("style");
    style.id = "factor-exam-style";
    style.textContent = CSS;
    document.head.appendChild(style);

    overlay = document.createElement("div");
    overlay.id = "fx-overlay";
    overlay.innerHTML = `
      <section id="fx-box" role="dialog" aria-modal="true" aria-label="آزمون FACTOR">
        <div class="fx-head">
          <h2>FACTOR | آزمون هوشمند ریاضی</h2>
          <button class="fx-close" id="fx-close" aria-label="بستن">×</button>
        </div>
        <div id="fx-content"></div>
      </section>`;
    document.body.appendChild(overlay);
    content = overlay.querySelector("#fx-content");

    overlay.querySelector("#fx-close").addEventListener("click", close);
    overlay.addEventListener("click", event => {
      // پس از پایان آزمون، نتیجه فقط از دکمه‌های ثبت/بستن ذخیره شود.
      if (event.target === overlay && !finished) close();
    });
  }

  function open() {
    mount();
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function close() {
    if (!overlay || overlay.style.display === "none") return;
    overlay.style.display = "none";
    document.body.style.overflow = "";
    if (!finished && typeof config.onExit === "function") {
      config.onExit();
    }
  }

  function chapterById(id) {
    return DATA.chapters.find(ch => Number(ch.id) === Number(id));
  }

  function lessonQuestions(chapterId, lessonIndex) {
    const chapter = chapterById(chapterId);
    const lesson = chapter?.lessons?.[lessonIndex];
    if (!lesson) return [];

    const all = DATA.chapters.flatMap(ch =>
      ch.lessons.map(ls => ({...ls, chapterId:ch.id}))
    );
    const distractors = shuffle(all.filter(x =>
      x.title !== lesson.title
    )).slice(0, 3);

    const options = shuffle([
      {text:lesson.title, correct:true},
      ...distractors.map(x => ({text:x.title, correct:false}))
    ]);

    const practice = Array.isArray(lesson.practice)
      ? lesson.practice[0] : null;

    const practiceQ = practice?.question || `یک تمرین درباره «${lesson.title}» طراحی و حل کن.`;
    const practiceA = practice?.answer || lesson.example;

    return [
      {
        c:Number(chapterId), lessonIndex, t:"mcq",
        q:`این توضیح مربوط به کدام درس است؟ «${lesson.explain}»`,
        o:options.map(x=>x.text),
        a:[options.findIndex(x=>x.correct)],
        e:`این توضیح درباره «${lesson.title}» است. ${lesson.explain}`
      },
      {
        c:Number(chapterId), lessonIndex, t:"multi",
        q:`کدام عبارت‌ها درباره «${lesson.title}» درست هستند؟`,
        o:shuffle([
          {text:lesson.explain, correct:true},
          {text:lesson.example, correct:true},
          {text:distractors[0]?.explain || "این عبارت به موضوع دیگری مربوط است.", correct:false},
          {text:distractors[1]?.example || "این مثال مربوط به موضوع دیگری است.", correct:false}
        ]).map(x=>x.text),
        a:[],
        e:`توضیح درست: ${lesson.explain} مثال: ${lesson.example}`
      },
      {
        c:Number(chapterId), lessonIndex, t:"blank",
        q:`جای خالی را کامل کن: عنوان مبحثی که در آن ${lesson.explain.slice(0,90)} ... آموزش داده می‌شود، «....» است.`,
        a:[lesson.title],
        e:`عنوان درست: ${lesson.title}`
      },
      {
        c:Number(chapterId), lessonIndex, t:"essay",
        q:`تمرین درس «${lesson.title}»: ${practiceQ}\n\nپاسخ خود را همراه با مراحل بنویس.`,
        a:practiceA,
        e:`مفهوم درس: ${lesson.explain}\nمثال: ${lesson.example}`
      }
    ].map(q => {
      if (q.t === "multi") {
        const original = [
          {text:lesson.explain, correct:true},
          {text:lesson.example, correct:true},
          {text:distractors[0]?.explain || "این عبارت به موضوع دیگری مربوط است.", correct:false},
          {text:distractors[1]?.example || "این مثال مربوط به موضوع دیگری است.", correct:false}
        ];
        const randomized = shuffle(original);
        q.o = randomized.map(x=>x.text);
        q.a = randomized.map((x,i)=>x.correct?i:-1).filter(i=>i>=0);
      }
      return q;
    });
  }

  function buildPool() {
    const type = config.type || "mixed";

    if (type === "lesson") {
      return lessonQuestions(config.chapterId, config.lessonIndex);
    }

    if (type === "chapter") {
      return BANK.filter(q => q.c === Number(config.chapterId));
    }

    if (type === "midterm") {
      return BANK.filter(q => q.c >= 1 && q.c <= 4);
    }

    return BANK;
  }

  function prepareQuestion(q) {
    const copy = {...q, a:[...q.a]};
    if (q.t === "mcq" || q.t === "multi") {
      const options = q.o.map((text, i) => ({
        text,
        correct:q.a.includes(i)
      }));
      const mixed = shuffle(options);
      copy.o = mixed.map(x=>x.text);
      copy.a = mixed.map((x,i)=>x.correct?i:-1).filter(i=>i>=0);
    }
    return copy;
  }

  function start(options = {}) {
    config = {
      type:options.type || "mixed",
      chapterId:options.chapterId,
      lessonIndex:options.lessonIndex,
      title:options.title || "آزمون ریاضی FACTOR",
      count:Number(options.count) || 0,
      onComplete:options.onComplete,
      onExit:options.onExit
    };

    let pool = buildPool();
    if (!pool.length) {
      alert("برای این بخش هنوز سؤالی ثبت نشده است.");
      return;
    }

    pool = shuffle(pool);
    const count = config.count > 0
      ? Math.min(config.count, pool.length)
      : pool.length;

    questions = pool.slice(0, count).map(prepareQuestion);
    index = 0;
    results = [];
    finished = false;

    open();
    renderQuestion();
  }

  function renderQuestion() {
    const closeButton = overlay?.querySelector("#fx-close");
    if (closeButton) closeButton.hidden = false;

    const q = questions[index];
    const typeName = LABELS[q.t];
    const progress = Math.round(index / questions.length * 100);
    let input = "";

    if (q.t === "mcq" || q.t === "multi") {
      input = q.o.map((option, i) => `
        <label class="fx-option">
          <input type="${q.t === "mcq" ? "radio" : "checkbox"}"
            name="fx-answer" value="${i}">
          <span>${esc(option)}</span>
        </label>`).join("");
    } else if (q.t === "blank") {
      input = `<input class="fx-input" id="fx-answer" autocomplete="off"
        placeholder="پاسخ را وارد کن...">`;
    } else {
      input = `<textarea class="fx-area" id="fx-answer"
        placeholder="مراحل حل و پاسخ خود را بنویس..."></textarea>`;
    }

    content.innerHTML = `
      <div class="fx-row">
        <span class="fx-tag">فصل ${q.c}</span>
        <span class="fx-tag">${esc(typeName)}</span>
        <span class="fx-tag">سؤال ${index+1} از ${questions.length}</span>
      </div>
      <div class="fx-progress"><span style="width:${progress}%"></span></div>
      <div class="fx-question">${esc(q.q).replace(/\n/g,"<br>")}</div>
      <div id="fx-inputs">${input}</div>
      <div id="fx-feedback"></div>
      <div class="fx-row">
        <button class="fx-btn" id="fx-check">ثبت پاسخ</button>
        <button class="fx-btn alt" id="fx-exit">خروج از آزمون</button>
      </div>`;

    content.querySelector("#fx-check").addEventListener("click", checkAnswer);
    content.querySelector("#fx-exit").addEventListener("click", () => {
      if (confirm("از آزمون خارج می‌شوی. نتیجه این آزمون ثبت نخواهد شد. ادامه می‌دهی؟")) {
        close();
      }
    });
  }

  function selectedAnswer(q) {
    if (q.t === "mcq" || q.t === "multi") {
      return [...content.querySelectorAll('input[name="fx-answer"]:checked')]
        .map(el => Number(el.value));
    }
    return content.querySelector("#fx-answer")?.value.trim() || "";
  }

  function checkAnswer() {
    const q = questions[index];
    const user = selectedAnswer(q);
    let mark = 0;

    if ((q.t === "mcq" || q.t === "multi") && !user.length) {
      alert("ابتدا گزینه پاسخ را انتخاب کن.");
      return;
    }
    if ((q.t === "blank" || q.t === "essay") && !user) {
      alert("ابتدا پاسخ خود را وارد کن.");
      return;
    }

    let feedback = "";

    if (q.t === "essay") {
      feedback = `
        <div class="fx-answer">
          <b>پاسخ نمونه:</b><br>${esc(q.a)}<br><br>
          <b>توضیح:</b><br>${esc(q.e)}<br><br>
          <b>پاسخ خودت را با نمونه مقایسه کن:</b>
          <div class="fx-row">
            <button class="fx-btn good" data-mark="1">کاملاً درست</button>
            <button class="fx-btn alt" data-mark="0.5">نیمه‌درست</button>
            <button class="fx-btn alt" data-mark="0">نادرست</button>
          </div>
        </div>`;
    } else if (q.t === "blank") {
      mark = q.a.some(answer => normalize(answer) === normalize(user)) ? 1 : 0;
      feedback = `
        <div class="fx-answer">
          <b>${mark ? "پاسخ درست است." : "پاسخ صحیح: " + esc(q.a[0])}</b><br>
          ${esc(q.e)}
        </div>`;
    } else {
      const correct = user.length === q.a.length &&
        user.every(value => q.a.includes(value));
      mark = correct ? 1 : 0;
      const correctText = q.t === "multi"
        ? q.a.map(i=>q.o[i]).join("، ")
        : q.o[q.a[0]];
      feedback = `
        <div class="fx-answer">
          <b>${correct ? "آفرین! پاسخ درست است." : "پاسخ درست: " + esc(correctText)}</b><br>
          ${esc(q.e)}
        </div>`;
    }

    results[index] = {
      mark,
      user,
      question:q.q,
      type:q.t,
      correctAnswer:q.t === "mcq" ? q.o[q.a[0]]
        : q.t === "multi" ? q.a.map(i=>q.o[i]).join("، ")
        : q.a,
      explanation:q.e
    };

    content.querySelector("#fx-check")?.remove();
    const feedbackEl = content.querySelector("#fx-feedback");
    feedbackEl.innerHTML = feedback;

    if (q.t === "essay") {
      feedbackEl.querySelectorAll("[data-mark]").forEach(button => {
        button.addEventListener("click", () => {
          results[index].mark = Number(button.dataset.mark);
          feedbackEl.querySelectorAll("[data-mark]").forEach(b=>b.disabled=true);
          addNextButton();
        });
      });
    } else {
      addNextButton();
    }
  }

  function addNextButton() {
    if (content.querySelector("#fx-next")) return;
    const button = document.createElement("button");
    button.className = "fx-btn";
    button.id = "fx-next";
    button.textContent = index === questions.length - 1
      ? "مشاهده نتیجه" : "سؤال بعدی ←";
    content.appendChild(button);

    button.addEventListener("click", () => {
      if (index < questions.length - 1) {
        index++;
        renderQuestion();
      } else {
        showResult();
      }
    });
  }

  function showResult() {
    const raw = results.reduce((sum, item) => sum + (item?.mark || 0), 0);
    const percent = Math.round(raw / questions.length * 100);
    const correct = results.filter(x=>x?.mark === 1).length;
    const partial = results.filter(x=>x?.mark === 0.5).length;
    const wrong = questions.length - correct - partial;

    const result = {
      title:config.title,
      score:percent,
      rawScore:Number(raw.toFixed(1)),
      total:questions.length,
      correct,
      partial,
      wrong,
      date:new Date().toLocaleDateString("fa-IR"),
      answers:results.map(x=>({...x}))
    };

    finished = true;

    // جلوگیری از خروج ناخواسته و ازدست‌رفتن نتیجه با دکمه ×
    const closeButton = overlay?.querySelector("#fx-close");
    if (closeButton) closeButton.hidden = true;

    content.innerHTML = `
      <div style="text-align:center;padding:18px">
        <div style="font-size:48px">🏆</div>
        <h2>آزمون به پایان رسید</h2>
        <div style="font-size:46px;font-weight:900;color:#58ddc8">${percent}٪</div>
        <p class="fx-muted">نمره: ${raw.toFixed(1)} از ${questions.length}</p>
        <p class="fx-muted">درست: ${correct} | نیمه‌درست: ${partial} | نادرست: ${wrong}</p>
      </div>
      <h3>پاسخ‌نامه تشریحی</h3>
      ${questions.map((q,i)=>`
        <article class="fx-card">
          <b>سؤال ${i+1} - ${esc(LABELS[q.t])}</b>
          <p>${esc(q.q).replace(/\n/g,"<br>")}</p>
          <span class="fx-tag">${
            results[i]?.mark === 1 ? "درست" :
            results[i]?.mark === 0.5 ? "نیمه‌درست" : "نادرست"
          }</span>
          <p class="fx-muted">پاسخ نمونه: ${esc(Array.isArray(results[i]?.correctAnswer)
            ? results[i].correctAnswer.join("، ") : results[i]?.correctAnswer)}</p>
          <p class="fx-muted">${esc(q.e)}</p>
        </article>`).join("")}
      <div class="fx-row">
        <button class="fx-btn" id="fx-done">ثبت نتیجه و بازگشت</button>
        <button class="fx-btn alt" id="fx-close-result">بستن</button>
      </div>`;

    content.querySelector("#fx-done").addEventListener("click", () => {
      if (typeof config.onComplete === "function") config.onComplete(result);
      close();
    });

    content.querySelector("#fx-close-result").addEventListener("click", () => {
      if (typeof config.onComplete === "function") config.onComplete(result);
      close();
    });
  }

  window.FACTOR_EXAM_API = {
    version:"4.0.0",
    start,
    close,
    getQuestionCount(type, chapterId, lessonIndex) {
      const old = config;
      config = {type, chapterId, lessonIndex};
      const count = buildPool().length;
      config = old;
      return count;
    }
  };
})();
/* =========================================
   FACTOR EXAM - APP CONNECTION BRIDGE
========================================= */

(() => {
  "use strict";

  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      "#lessonQuiz, #chapterTest, [data-exam]"
    );

    if (!button || !window.FACTOR_EXAM_API) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    let options = {};

    if (button.id === "lessonQuiz") {
      const label = document.querySelector(
        ".lesson-heading .eyebrow"
      )?.textContent || "";

      const chapterMatch = label.match(/فصل\s*(\d+)/);
      const lessonMatch = label.match(/درس\s*(\d+)/);

      if (!chapterMatch || !lessonMatch) {
        alert("اطلاعات درس پیدا نشد.");
        return;
      }

      const chapterId = Number(chapterMatch[1]);
      const lessonIndex = Number(lessonMatch[1]) - 1;

      const chapter = window.FACTOR_DATA.chapters.find(
        item => item.id === chapterId
      );

      options = {
        type: "lesson",
        chapterId,
        lessonIndex,
        title: `آزمون ${chapter.lessons[lessonIndex].title}`
      };
    }

    else if (button.id === "chapterTest") {
      const label = document.querySelector(
        ".chapter-cover .eyebrow"
      )?.textContent || "";

      const match = label.match(/(\d+)/);
      if (!match) return;

      const chapterId = Number(match[1]);
      const chapter = window.FACTOR_DATA.chapters.find(
        item => item.id === chapterId
      );

      options = {
        type: "chapter",
        chapterId,
        title: `آزمون فصل ${chapterId} - ${chapter.title}`
      };
    }

    else {
      const type = button.dataset.exam;

      options = {
        type: type === "midterm" ? "midterm" : "final",
        title: type === "midterm"
          ? "آزمون میان‌ترم ریاضی هشتم"
          : "آزمون پایان‌ترم ریاضی هشتم"
      };
    }

    options.onComplete = function (result) {
      try {
        const key = "FACTOR_STUDENT_V2";
        const saved = JSON.parse(
          localStorage.getItem(key) || "null"
        );

        if (!saved || !saved.name) return;

        if (!Array.isArray(saved.scores)) {
          saved.scores = [];
        }

        saved.scores.push({
          title: result.title,
          score: result.score,
          correct: result.correct,
          partial: result.partial,
          total: result.total,
          date: result.date
        });

        saved.scores = saved.scores.slice(-50);

        localStorage.setItem(key, JSON.stringify(saved));

        const area = document.getElementById("recentScores");

        if (area) {
          area.innerHTML = saved.scores
            .slice(-5)
            .reverse()
            .map(item => `
              <div class="score-row">
                <span>${String(item.title)
                  .replace(/[&<>"']/g, c => ({
                    "&":"&amp;","<":"&lt;",">":"&gt;",
                    '"':"&quot;","'":"&#039;"
                  })[c])}</span>
                <strong>${Number(item.score)}٪</strong>
              </div>
            `).join("");
        }
      } catch (error) {
        console.error("FACTOR: ذخیره نتیجه ناموفق بود.", error);
        alert("ذخیره نتیجه آزمون انجام نشد.");
      }
    };

    window.FACTOR_EXAM_API.start(options);
  }, true);

})();
