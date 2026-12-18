
/* =====================================================
   FACTOR ACADEMY - EXAM ENGINE
   Version 3.0.0
   4 Question Types | 9 Chapters | RTL
===================================================== */

(() => {
  "use strict";

  if (window.FACTOR_EXAM_V3) return;
  window.FACTOR_EXAM_V3 = true;

  const BANK = [
    // فصل ۱: عددهای صحیح و گویا
    {c:1,t:"mcq",q:"حاصل عبارت ۸- + ۱۳ کدام است؟",o:["۵","۲۱-","۵-","۲۱"],a:0,e:"۸- + ۱۳ = ۵"},
    {c:1,t:"blank",q:"حاصل ۳/۴ + ۱/۴ برابر با .... است.",a:["۱","یک"],e:"مخرج‌ها برابرند: ۴/۴ = ۱"},
    {c:1,t:"multi",q:"کدام عددها گویا هستند؟",o:["۱/۲","√۲","۳","π"],a:[0,2],e:"عدد گویا را می‌توان به صورت کسر دو عدد صحیح نوشت."},
    {c:1,t:"essay",q:"حاصل عبارت ۱۲- + ۵ - ۳ را با نوشتن مراحل به دست آور.",a:"ابتدا ۱۲- + ۵ = ۷- و سپس ۷- - ۳ = ۱۰-.",e:"پاسخ نهایی: ۱۰-."},

    // فصل ۲: عددهای اول
    {c:2,t:"mcq",q:"کدام عدد اول است؟",o:["۱","۹","۱۳","۱۵"],a:2,e:"۱۳ فقط دو شمارنده مثبت ۱ و ۱۳ دارد."},
    {c:2,t:"blank",q:"کوچک‌ترین عدد اول .... است.",a:["۲","دو"],e:"عدد ۲ کوچک‌ترین عدد اول و تنها عدد اول زوج است."},
    {c:2,t:"multi",q:"کدام عددها مرکب هستند؟",o:["۴","۷","۱۲","۱۷"],a:[0,2],e:"۴ و ۱۲ بیش از دو شمارنده دارند."},
    {c:2,t:"essay",q:"عدد ۲۴ را به عوامل اول تجزیه کن.",a:"۲۴ = ۲ × ۲ × ۲ × ۳ = ۲³ × ۳",e:"تجزیه درست: ۲³ × ۳."},

    // فصل ۳: چندضلعی‌ها
    {c:3,t:"mcq",q:"مجموع زاویه‌های داخلی یک چهارضلعی چند درجه است؟",o:["۱۸۰","۲۷۰","۳۶۰","۵۴۰"],a:2,e:"(۴ - ۲) × ۱۸۰ = ۳۶۰ درجه"},
    {c:3,t:"blank",q:"مجموع زاویه‌های داخلی پنج‌ضلعی برابر .... درجه است.",a:["۵۴۰","540"],e:"(۵ - ۲) × ۱۸۰ = ۵۴۰"},
    {c:3,t:"multi",q:"کدام شکل‌ها چندضلعی هستند؟",o:["مثلث","دایره","مربع","شکل بسته با ضلع خمیده"],a:[0,2],e:"چندضلعی شکلی بسته با ضلع‌های مستقیم است."},
    {c:3,t:"essay",q:"فرمول مجموع زاویه‌های داخلی یک n ضلعی را بنویس و برای شش‌ضلعی حساب کن.",a:"(n - 2) × 180؛ برای شش‌ضلعی: ۴ × ۱۸۰ = ۷۲۰ درجه.",e:"پاسخ: ۷۲۰ درجه."},

    // فصل ۴: جبر و معادله
    {c:4,t:"mcq",q:"اگر x=4 باشد، مقدار ۳x+۲ چیست؟",o:["۱۰","۱۲","۱۴","۱۶"],a:2,e:"۳ × ۴ + ۲ = ۱۴"},
    {c:4,t:"blank",q:"اگر x+۷=۱۲ باشد، x برابر .... است.",a:["۵","پنج"],e:"x = ۱۲ - ۷ = ۵"},
    {c:4,t:"multi",q:"کدام عبارت‌ها هم‌جنس هستند؟",o:["۳x و ۵x","۲x و ۲y","۴a و ۷a","x و x²"],a:[0,2],e:"عبارت‌های هم‌جنس قسمت حرفی یکسان دارند."},
    {c:4,t:"essay",q:"معادله ۲x-۳=۹ را مرحله‌به‌مرحله حل کن.",a:"۲x=۱۲ و در نتیجه x=۶",e:"پاسخ نهایی x=۶ است."},

    // فصل ۵: بردار و مختصات
    {c:5,t:"mcq",q:"نقطه (۳،۲) در کدام ربع قرار دارد؟",o:["اول","دوم","سوم","چهارم"],a:0,e:"هر دو مختصه مثبت‌اند؛ پس نقطه در ربع اول است."},
    {c:5,t:"blank",q:"مختصه x نقطه (۵،۳) برابر .... است.",a:["۵","پنج"],e:"مختصه اول، x است."},
    {c:5,t:"multi",q:"کدام موارد درباره بردار درست هستند؟",o:["دارای اندازه است","دارای جهت است","همیشه فقط یک نقطه است","با پیکان نمایش داده می‌شود"],a:[0,1,3],e:"بردار دارای اندازه و جهت است و معمولاً با پیکان نمایش داده می‌شود."},
    {c:5,t:"essay",q:"نقطه A(۲،۳) را ۳ واحد به راست و ۲ واحد به بالا منتقل کن. مختصات جدید را بنویس.",a:"مختصه x برابر ۵ و مختصه y برابر ۵ می‌شود؛ پس (۵،۵).",e:"مختصات جدید: (۵،۵)."},

    // فصل ۶: مثلث
    {c:6,t:"mcq",q:"مجموع زاویه‌های داخلی هر مثلث چند درجه است؟",o:["۹۰","۱۸۰","۲۷۰","۳۶۰"],a:1,e:"مجموع زاویه‌های داخلی هر مثلث ۱۸۰ درجه است."},
    {c:6,t:"blank",q:"اگر دو زاویه مثلث ۵۰ و ۶۰ درجه باشند، زاویه سوم .... درجه است.",a:["۷۰","70"],e:"۱۸۰ - ۵۰ - ۶۰ = ۷۰"},
    {c:6,t:"multi",q:"کدام مثلث‌ها از نظر ضلع نام‌گذاری می‌شوند؟",o:["متساوی‌الاضلاع","متساوی‌الساقین","قائم‌الزاویه","مختلف‌الاضلاع"],a:[0,1,3],e:"قائم‌الزاویه نوعی دسته‌بندی بر اساس زاویه است."},
    {c:6,t:"essay",q:"آیا با ضلع‌های ۲، ۳ و ۶ می‌توان مثلث ساخت؟ دلیل بیاور.",a:"خیر؛ چون مجموع دو ضلع کوچک‌تر ۲+۳=۵ است و از ضلع سوم یعنی ۶ کوچک‌تر است.",e:"مثلث ناممکن است؛ مجموع دو ضلع باید از ضلع سوم بزرگ‌تر باشد."},

    // فصل ۷: توان و جذر
    {c:7,t:"mcq",q:"حاصل ۲ به توان ۴ کدام است؟",o:["۸","۱۲","۱۶","۳۲"],a:2,e:"۲ × ۲ × ۲ × ۲ = ۱۶"},
    {c:7,t:"blank",q:"جذر اصلی ۸۱ برابر .... است.",a:["۹","نه"],e:"۹ × ۹ = ۸۱"},
    {c:7,t:"multi",q:"کدام عبارت‌ها درست هستند؟",o:["۲³=۸","۵²=۲۵","۳²=۶","۱۰⁰=۱"],a:[0,1,3],e:"۳² برابر ۹ است، نه ۶."},
    {c:7,t:"essay",q:"حاصل ۲³ + √۴۹ را حساب کن.",a:"۲³=۸ و √۴۹=۷؛ بنابراین ۸+۷=۱۵.",e:"پاسخ نهایی: ۱۵."},

    // فصل ۸: آمار و احتمال
    {c:8,t:"mcq",q:"میانگین عددهای ۲، ۴ و ۶ کدام است؟",o:["۳","۴","۵","۶"],a:1,e:"(۲+۴+۶) ÷ ۳ = ۴"},
    {c:8,t:"blank",q:"احتمال آمدن عدد ۷ در پرتاب یک تاس معمولی برابر .... است.",a:["۰","صفر"],e:"روی تاس معمولی عدد ۷ وجود ندارد."},
    {c:8,t:"multi",q:"کدام موارد معیارهای مرکزی داده‌ها هستند؟",o:["میانگین","میانه","نما","دامنه"],a:[0,1,2],e:"میانگین، میانه و نما معیارهای مرکزی‌اند."},
    {c:8,t:"essay",q:"میانگین داده‌های ۳، ۵، ۷ و ۹ را با راه‌حل محاسبه کن.",a:"مجموع برابر ۲۴ است و ۲۴ تقسیم بر ۴ برابر ۶ می‌شود.",e:"میانگین برابر ۶ است."},

    // فصل ۹: دایره
    {c:9,t:"mcq",q:"اگر شعاع دایره ۵ سانتی‌متر باشد، قطر آن چند سانتی‌متر است؟",o:["۵","۱۰","۱۵","۲۰"],a:1,e:"قطر دو برابر شعاع است: ۲ × ۵ = ۱۰"},
    {c:9,t:"blank",q:"اگر شعاع دایره r باشد، قطر آن برابر .... است.",a:["۲r","2r"],e:"قطر = ۲ × شعاع"},
    {c:9,t:"multi",q:"کدام موارد از اجزای دایره هستند؟",o:["شعاع","قطر","وتر","ارتفاع مثلث"],a:[0,1,2],e:"شعاع، قطر و وتر از اجزای دایره هستند."},
    {c:9,t:"essay",q:"محیط دایره‌ای با شعاع ۳ را با استفاده از عدد π بنویس.",a:"محیط = ۲πr = ۲ × π × ۳ = ۶π",e:"پاسخ: ۶π واحد طول."}
  ];

  const $ = (tag, cls, html) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html !== undefined) el.innerHTML = html;
    return el;
  };

  const style = `
  #fx-launch{position:fixed;bottom:18px;left:16px;z-index:9998;border:0;border-radius:50px;padding:14px 20px;background:linear-gradient(110deg,#16b8c5,#7566e8);color:white;font:800 14px Tahoma;box-shadow:0 8px 30px #0005}
  #fx-overlay{position:fixed;inset:0;z-index:9999;background:#050914eF;display:none;align-items:center;justify-content:center;padding:12px;font-family:Tahoma,sans-serif;direction:rtl}
  #fx-box{width:min(720px,100%);max-height:94vh;overflow:auto;background:#111b32;color:#f5f7ff;border:1px solid #ffffff25;border-radius:22px;padding:20px;box-shadow:0 20px 70px #0009}
  #fx-box *{box-sizing:border-box}
  .fx-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .fx-head h2{font-size:20px;margin:5px 0 15px}
  .fx-close{background:#ffffff16;border:0;color:white;border-radius:10px;padding:9px 13px;font-size:18px}
  .fx-muted{color:#aab8d2;font-size:13px;line-height:1.9}
  .fx-btn{border:0;border-radius:12px;padding:12px 17px;background:#5367e8;color:white;font-weight:bold;font-size:14px;margin:5px 0;cursor:pointer}
  .fx-btn.alt{background:#253653;color:#e5edff}
  .fx-btn.good{background:#15865e}
  .fx-select,.fx-input,.fx-area{width:100%;background:#0b1427;color:white;border:1px solid #ffffff30;border-radius:12px;padding:13px;font-size:15px;margin:8px 0;font-family:inherit}
  .fx-area{min-height:110px;resize:vertical;line-height:1.8}
  .fx-question{font-size:17px;line-height:2;margin:16px 0}
  .fx-option{display:flex;align-items:center;gap:10px;background:#1a2945;border:1px solid #ffffff17;padding:13px;border-radius:12px;margin:9px 0;line-height:1.8}
  .fx-option input{width:18px;height:18px;accent-color:#7c8cff}
  .fx-progress{height:7px;background:#ffffff20;border-radius:10px;overflow:hidden;margin:15px 0}
  .fx-progress span{display:block;height:100%;background:#4dd7c1}
  .fx-answer{background:#102e2a;border:1px solid #278b70;border-radius:13px;padding:13px;line-height:2;margin:12px 0}
  .fx-card{background:#1a2945;border:1px solid #ffffff18;padding:15px;border-radius:14px;margin:10px 0}
  .fx-row{display:flex;gap:8px;flex-wrap:wrap}
  .fx-tag{font-size:11px;background:#ffffff14;padding:6px 10px;border-radius:20px;color:#cbd5e1}
  @media(max-width:480px){#fx-box{padding:14px}.fx-question{font-size:15px}}
  `;

  const css = $("style");
  css.textContent = style;
  document.head.appendChild(css);

  const launch = $("button", "", "✦ آزمون استاندارد FACTOR");
  launch.id = "fx-launch";
  document.body.appendChild(launch);

  const overlay = $("div");
  overlay.id = "fx-overlay";
  overlay.innerHTML = `<section id="fx-box">
    <div class="fx-head"><h2>✦ FACTOR EXAM</h2><button class="fx-close" id="fx-close">×</button></div>
    <div id="fx-content"></div>
  </section>`;
  document.body.appendChild(overlay);

  const content = overlay.querySelector("#fx-content");

  let questions = [];
  let index = 0;
  let results = [];
  let selectedChapter = 0;
  let checked = false;

  const labels = {
    mcq:"چهارگزینه‌ای",
    multi:"تیک‌زدنی",
    blank:"جای خالی",
    essay:"تشریحی"
  };

  const shuffle = arr => [...arr].sort(() => Math.random() - .5);

  function home() {
    content.innerHTML = `
      <p class="fx-muted">نوع آزمون را انتخاب کن. سؤال‌ها از بانک آموزشی ۹ فصل انتخاب می‌شوند.</p>
      <label>انتخاب فصل</label>
      <select class="fx-select" id="fx-chapter">
        <option value="0">آزمون ترکیبی تمام فصل‌ها</option>
        ${Array.from({length:9},(_,i)=>`<option value="${i+1}">فصل ${i+1}</option>`).join("")}
      </select>
      <label>تعداد سؤال</label>
      <select class="fx-select" id="fx-count">
        <option value="4">۴ سؤال</option>
        <option value="8" selected>۸ سؤال</option>
        <option value="12">۱۲ سؤال</option>
        <option value="20">۲۰ سؤال</option>
        <option value="36">تمام بانک سؤال</option>
      </select>
      <div class="fx-card">
        <b>ترکیب آزمون</b>
        <p class="fx-muted">سؤال‌های تشریحی، تیک‌زدنی، جای خالی و چهارگزینه‌ای به‌صورت ترکیبی ارائه می‌شوند.</p>
      </div>
      <button class="fx-btn" id="fx-start">شروع آزمون ←</button>
    `;
    content.querySelector("#fx-start").onclick = () => {
      selectedChapter = Number(content.querySelector("#fx-chapter").value);
      const count = Number(content.querySelector("#fx-count").value);
      let pool = BANK.filter(q => !selectedChapter || q.c === selectedChapter);
      questions = shuffle(pool).slice(0, Math.min(count, pool.length)).map(q => {
        const copy = {...q};
        if (q.t === "mcq" || q.t === "multi") {
          const opts = q.o.map((v,i)=>({v,correct:q.a.includes(i)}));
          copy.o = shuffle(opts);
          copy.a = copy.o.map((v,i)=>v.correct?i:-1).filter(i=>i>=0);
        }
        return copy;
      });
      index = 0;
      results = [];
      checked = false;
      renderQuestion();
    };
  }

  function renderQuestion() {
    const q = questions[index];
    checked = false;
    const type = labels[q.t];
    const chapter = `فصل ${q.c}`;
    let input = "";

    if (q.t === "mcq" || q.t === "multi") {
      input = q.o.map((v,i)=>`
        <label class="fx-option">
          <input type="${q.t === "mcq" ? "radio" : "checkbox"}" name="fx-answer" value="${i}">
          <span>${v}</span>
        </label>`).join("");
    } else if (q.t === "blank") {
      input = `<input class="fx-input" id="fx-answer" placeholder="پاسخ را وارد کن...">`;
    } else {
      input = `<textarea class="fx-area" id="fx-answer" placeholder="مراحل حل و پاسخ خود را بنویس..."></textarea>`;
    }

    content.innerHTML = `
      <div class="fx-row">
        <span class="fx-tag">${chapter}</span>
        <span class="fx-tag">${type}</span>
        <span class="fx-tag">سؤال ${index+1} از ${questions.length}</span>
      </div>
      <div class="fx-progress"><span style="width:${(index/questions.length)*100}%"></span></div>
      <div class="fx-question">${q.q}</div>
      <div id="fx-inputs">${input}</div>
      <div id="fx-feedback"></div>
      <div class="fx-row">
        <button class="fx-btn" id="fx-check">ثبت پاسخ</button>
        <button class="fx-btn alt" id="fx-exit">خروج از آزمون</button>
      </div>
    `;

    content.querySelector("#fx-check").onclick = checkAnswer;
    content.querySelector("#fx-exit").onclick = () => {
      if (confirm("از آزمون خارج می‌شوی. نتیجه فعلی ذخیره نمی‌شود. ادامه می‌دهی؟")) home();
    };
  }

  function getSelected(q) {
    if (q.t === "mcq" || q.t === "multi") {
      return [...content.querySelectorAll('input[name="fx-answer"]:checked')].map(x=>Number(x.value));
    }
    return content.querySelector("#fx-answer")?.value.trim() || "";
  }

  function normalize(s) {
    return String(s).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/\s/g,"").replace(/٫/g,".").replace(/,/g,"");
  }

  function checkAnswer() {
    if (checked) return;
    const q = questions[index];
    const user = getSelected(q);
    let score = 0;
    let feedback = "";

    if (q.t === "essay") {
      if (!user) {
        alert("ابتدا پاسخ خود را بنویس.");
        return;
      }
      feedback = `
        <div class="fx-answer">
          <b>پاسخ نمونه:</b><br>${q.a}<br><br>
          <b>راهنمای تصحیح:</b> پاسخ خودت را با راه‌حل نمونه مقایسه کن و میزان درستی را مشخص کن.
          <div class="fx-row">
            <button class="fx-btn good" data-mark="1">کاملاً درست</button>
            <button class="fx-btn alt" data-mark="0.5">نیمه‌درست</button>
            <button class="fx-btn alt" data-mark="0">نادرست</button>
          </div>
        </div>`;
    } else if (q.t === "blank") {
      if (!user) { alert("پاسخ را وارد کن."); return; }
      const correct = q.a.some(a=>normalize(a)===normalize(user));
      score = correct ? 1 : 0;
      feedback = `<div class="fx-answer"><b>${correct?"پاسخ درست است":"پاسخ درست: "+q.a[0]}</b><br>${q.e}</div>`;
    } else {
      if (!user.length) { alert("حداقل یک گزینه را انتخاب کن."); return; }
      const correct = user.length === q.a.length && user.every(v=>q.a.includes(v));
      score = correct ? 1 : 0;
      feedback = `<div class="fx-answer"><b>${correct?"آفرین! پاسخ درست است.":"پاسخ صحیح مشخص شده است."}</b><br>
        ${q.t === "multi" ? q.a.map(i=>q.o[i]).join("، ") : q.o[q.a[0]]}<br>${q.e}</div>`;
    }

    results[index] = {score, user};
    checked = true;

    const feedbackEl = content.querySelector("#fx-feedback");
    feedbackEl.innerHTML = feedback;

    content.querySelector("#fx-check").remove();

    if (q.t === "essay") {
      feedbackEl.querySelectorAll("[data-mark]").forEach(btn=>{
        btn.onclick = () => {
          results[index].score = Number(btn.dataset.mark);
          feedbackEl.querySelectorAll("[data-mark]").forEach(b=>b.disabled=true);
          addNextButton();
        };
      });
    } else {
      addNextButton();
    }
  }

  function addNextButton() {
    if (content.querySelector("#fx-next")) return;
    const btn = $("button","fx-btn",index === questions.length-1 ? "مشاهده نتیجه" : "سؤال بعدی ←");
    btn.id = "fx-next";
    content.appendChild(btn);
    btn.onclick = () => {
      if (index < questions.length-1) {
        index++;
        renderQuestion();
      } else {
        showResult();
      }
    };
  }

  function showResult() {
    const total = results.reduce((sum,r)=>sum+(r?.score||0),0);
    const percent = Math.round(total / questions.length * 100);
    const correct = results.filter(r=>r?.score===1).length;
    const partial = results.filter(r=>r?.score===0.5).length;

    let report = questions.map((q,i)=>`
      <div class="fx-card">
        <b>سؤال ${i+1}: ${labels[q.t]}</b>
        <p class="fx-muted">${q.q}</p>
        <span class="fx-tag">${results[i]?.score===1?"درست":results[i]?.score===0.5?"نیمه‌درست":"نیازمند بررسی"}</span>
        <p class="fx-muted">پاسخ نمونه: ${q.t==="mcq"?q.o[q.a[0]]:q.t==="multi"?q.a.map(x=>q.o[x]).join("، "):q.a}</p>
        <p class="fx-muted">${q.e}</p>
      </div>
    `).join("");

    content.innerHTML = `
      <div style="text-align:center;padding:18px">
        <div style="font-size:48px">🏆</div>
        <h2>نتیجه آزمون</h2>
        <div style="font-size:45px;font-weight:900;color:#58ddc8">${percent}%</div>
        <p class="fx-muted">نمره: ${total.toFixed(1)} از ${questions.length}</p>
        <p class="fx-muted">درست: ${correct} | نیمه‌درست: ${partial} | نیازمند بررسی: ${questions.length-correct-partial}</p>
      </div>
      <h3>پاسخ‌نامه تشریحی</h3>
      ${report}
      <button class="fx-btn" id="fx-again">آزمون دوباره</button>
      <button class="fx-btn alt" id="fx-home">بازگشت</button>
    `;
    content.querySelector("#fx-again").onclick = home;
    content.querySelector("#fx-home").onclick = home;
  }

  launch.onclick = () => {
    overlay.style.display = "flex";
    home();
  };
  overlay.querySelector("#fx-close").onclick = () => overlay.style.display = "none";
  overlay.addEventListener("click",e=>{
    if(e.target===overlay) overlay.style.display="none";
  });

})();
