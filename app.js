/* ============================================================
   Salist Pocket — behavior, i18n (EN/FA) and scroll motion
   Fill DOWNLOADS with real GGUF URLs to activate the buttons.
   ============================================================ */

const HF_MODEL_FILES_URL = "https://huggingface.co/sl-hapy/Salist-Pocket-2B/tree/main";
const HF_MODEL_08B_URL = "https://huggingface.co/sl-hapy/Salist-Pocket-0.8B/tree/main";
const HF_BENCH_URL = "https://huggingface.co/datasets/sl-hapy/salist-persian-benchmarks/resolve/main/";

const DOWNLOADS = {
  litert_int8: HF_MODEL_FILES_URL,
  q4_k_m: HF_MODEL_FILES_URL,
  q5_k_m: HF_MODEL_FILES_URL,
  q6_k: HF_MODEL_FILES_URL,
  q8_0: HF_MODEL_FILES_URL,
  bf16: HF_MODEL_FILES_URL,
  s08_q4_k_m: HF_MODEL_08B_URL,
  s08_q5_k_m: HF_MODEL_08B_URL,
  s08_q6_k: HF_MODEL_08B_URL,
  s08_q8_0: HF_MODEL_08B_URL,
  s08_bf16: HF_MODEL_08B_URL,
  s08_mmproj: HF_MODEL_08B_URL
};

const BENCH = {
  // Exact v2.0 770-prompt results (7 x 110, anti-cheat eval.py, enable_thinking=False).
  // 9-model scores verbatim from summary (1).csv; both 0.8B models from pair_summary_0.8b.csv (fixed loop regex).
  models: [
    "Qwen3.5-9B",
    "Gemma-4-E2B",
    "Salist Pocket 2B",
    "Ferdowsi-2B",
    "Qwen3.5-2B",
    "Salist Pocket 0.8B",
    "LFM3-1.7B",
    "Diba-mini",
    "Qwen3.5-0.8B-PA",
    "Ministral-3-3B",
    "MiniCPM5-2B"
  ],
  params: ["9B", "~2B", "2.2B", "2B", "2B", "0.8B", "1.7B", "Q4_K_M", "0.8B", "3B", "2B"],
  us: [false, false, true, false, false, true, false, false, false, false, false],
  avg: [69.35, 63.64, 58.31, 57.27, 55.97, 53.64, 50.78, 50.39, 48.70, 48.31, 41.82],
  groups: [
    { key: "g.overall", name: "Overall (770 prompts)", rows: [
      { key: "b.total", n: "Total Score (770)", s: [69.35, 63.64, 58.31, 57.27, 55.97, 53.64, 50.78, 50.39, 48.70, 48.31, 41.82] },
      { key: "b.raw", n: "RAW Score (pre-penalty)", s: [77.40, 73.90, 66.49, 64.94, 66.75, 62.99, 64.29, 57.92, 58.05, 61.04, 51.04] }
    ] },
    { key: "g.if", name: "Persian Instruction Following (110)", rows: [
      { key: "b.ifeval", n: "IFEval (110)", s: [94.55, 82.73, 84.55, 70.91, 75.45, 70.91, 70.91, 68.18, 51.82, 50.00, 65.45] }
    ] },
    { key: "g.tool", name: "Persian Tool Calling (110)", rows: [
      { key: "b.tools", n: "Tools (110)", s: [90.91, 86.36, 77.27, 89.09, 88.18, 83.64, 60.91, 30.00, 73.64, 65.45, 51.82] }
    ] },
    { key: "g.fa", name: "Reasoning & Persian Culture (110)", rows: [
      { key: "b.reason", n: "Reasoning & Culture (110)", s: [56.36, 49.09, 40.00, 45.45, 36.36, 25.45, 30.00, 39.09, 34.55, 42.73, 12.73] }
    ] },
    { key: "g.rag", name: "RAG & Hallucination (110)", rows: [
      { key: "b.rag", n: "RAG (110)", s: [100.00, 100.00, 87.27, 90.91, 90.00, 88.18, 99.09, 97.27, 92.73, 68.18, 88.18] }
    ] },
    { key: "g.tr", name: "Translation FA↔EN (110)", rows: [
      { key: "b.trans", n: "Translation (110)", s: [74.55, 74.55, 61.82, 63.64, 61.82, 43.64, 57.27, 63.64, 49.09, 56.36, 34.55] },
      { key: "b.chrf", n: "chrF Score", fmt: "dec1", s: [67.5, 69.5, 59.4, 60.1, 58.1, 51.0, 55.6, 59.1, 52.0, 56.6, 42.4] }
    ] },
    { key: "g.code", name: "Coding (110)", rows: [
      { key: "b.coding", n: "Coding (110)", s: [3.64, 5.45, 18.18, 4.55, 5.45, 31.82, 1.82, 5.45, 14.55, 16.36, 22.73] }
    ] },
    { key: "g.master", name: "Persian Mastery (110)", rows: [
      { key: "b.master", n: "Persian Mastery (110)", s: [65.45, 47.27, 39.09, 36.36, 34.55, 31.82, 35.45, 49.09, 24.55, 39.09, 17.27] }
    ] },
    { key: "g.anti", name: "Anti-Cheat Diagnostics", rows: [
      { key: "b.bleed", n: "Arabic / Script Bleed", fmt: "int", lower: true, s: [2, 3, 0, 1, 1, 0, 13, 1, 0, 7, 3] },
      { key: "b.loops", n: "Loops / Degeneracy", fmt: "int", lower: true, s: [117, 142, 93, 122, 144, 21, 154, 111, 64, 149, 135] },
      { key: "b.rejects", n: "Anti-Cheat Rejects", fmt: "int", lower: true, s: [62, 79, 63, 59, 83, 72, 104, 58, 72, 98, 71] },
      { key: "b.toks", n: "Speed (tok/s)", fmt: "dec1", noBest: true, s: [57.2, 274.6, 150.6, 359.1, 412.4, null, 240.3, 402.4, null, 210.2, 324.8] }
    ] }
  ]
};

(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- translations ---------- */
  const I18N = { en: {}, fa: {} };

  /* ---------- benchmark table (built before translation capture) ---------- */
  (function renderBench() {
    const wrap = document.getElementById("benchTableInner") || document.getElementById("benchTable");
    const outer = document.getElementById("benchTable");
    const bars = document.getElementById("avgBars");
    if (!wrap) return;
    const cols = BENCH.models;
    const isUs = function (i) { return !!(BENCH.us && BENCH.us[i]); };
    const fmtVal = function (v, r) {
      if (r.fmt === "int") return String(Math.round(v));
      if (r.fmt === "dec1") return v.toFixed(1);
      return v.toFixed(2) + "%";
    };
    let html = '<table class="bench"><thead><tr><th data-i18n="th.bench">Benchmark</th>' +
      cols.map(function (m, i) {
        return '<th class="' + (isUs(i) ? "us" : "") + '"><span class="mn">' + m + '</span><small>' + BENCH.params[i] + "</small></th>";
      }).join("") + "</tr></thead><tbody>";
    BENCH.groups.forEach(function (g) {
      html += '<tr class="grp" data-bgroup="' + g.key + '"><td colspan="' + (cols.length + 1) + '" data-i18n="' + g.key + '">' + g.name + "</td></tr>";
      g.rows.forEach(function (r) {
        const nums = r.s.filter(function (v) { return v !== null; });
        const bestVal = r.noBest ? null : (r.lower ? Math.min.apply(null, nums) : Math.max.apply(null, nums));
        html += '<tr data-bgroup="' + g.key + '"><td data-i18n="' + r.key + '">' + r.n + "</td>" + r.s.map(function (v, i) {
          if (v === null) return '<td class="mono na' + (isUs(i) ? " us" : "") + '">—</td>';
          const isBest = bestVal !== null && v === bestVal;
          return '<td class="mono' + (isBest ? " best" : "") + (isUs(i) ? " us" : "") + '">' + fmtVal(v, r) + "</td>";
        }).join("") + "</tr>";
      });
    });
    wrap.innerHTML = html + "</tbody></table>";
    if (bars) {
      bars.innerHTML = cols.map(function (m, i) {
        const avg = BENCH.avg[i];
        return '<div class="avg-row' + (isUs(i) ? " us" : "") + '"><span class="avg-n">' + m + '</span><span class="bar"><i style="--w:' + avg.toFixed(1) + '%"></i></span><span class="mono avg-v">' + avg.toFixed(2) + "%</span></div>";
      }).join("");
    }
    document.querySelectorAll("[data-bfilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const f = btn.getAttribute("data-bfilter");
        document.querySelectorAll("[data-bfilter]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        wrap.querySelectorAll("tbody tr[data-bgroup]").forEach(function (tr) {
          tr.style.display = (f === "all" || tr.getAttribute("data-bgroup") === f) ? "" : "none";
        });
        if (f !== "all" && outer && outer.classList.contains("collapsed")) {
          const tgl = document.getElementById("benchToggle");
          if (tgl) tgl.click();
        }
      });
    });
  })();

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    I18N.en[el.getAttribute("data-i18n")] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    I18N.en[el.getAttribute("data-i18n-html")] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    I18N.en["aria." + el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label");
  });

  I18N.fa = {
    "brand.sub": "سالیست لبز",
    "aria.theme": "تغییر تم",
    "aria.copy": "کپی",
    "aria.menu": "منو",
    "nav.overview": "ویژگی‌ها",
    "nav.arch": "معماری",
    "nav.bench": "بنچمارک",
    "nav.downloads": "دانلودها",
    "nav.usage": "شروع کار",
    "nav.faq": "پرسش‌ها",
    "wm": "اولین",
    "wm.sub": "اولین مدل فارسی چندوجهی LiteRT-LM",
    "skip": "پرش به محتوا",
    "bench.more": "نمایش همهٔ بنچمارک‌ها",
    "bench.less": "نمایش کمتر",
    "nav.mobile": "روی گوشی",
    "hero.badge": "سالیست لبز · معرفی رسمی مدل",
    "hero.title": "سالیست پاکت",
    "cap.fa": "فارسی‌محور",
    "cap.vis": "درک تصویر ۵۱۲×۵۱۲",
    "cap.tool": "فراخوانی ابزار",
    "cap.think": "حالت تفکر",
    "bf.all": "همه (۷۷۰)",
    "bf.if": "دستور",
    "bf.tool": "ابزار",
    "bf.fa": "استدلال",
    "bf.rag": "RAG",
    "bf.tr": "ترجمه",
    "bf.code": "کدنویسی",
    "bf.master": "تسلط فارسی",
    "hero.sub": "ساخته‌شده برای فارسی؛ سریع، خصوصی و همیشه همراه شما.",
    "hero.desc": "مدل ۲.۲ میلیارد‌پارامتری با توجه هیبریدی، درک تصویر، حالت تفکر و فراخوانی ابزار؛ با اجرای کاملاً آفلاین روی گوشی و کامپیوتر در قالب LiteRT-LM و GGUF.",
    "btn.dl": "دریافت وزن‌ها",
    "btn.arch": "معماری",
    "btn.bench": "بنچمارک‌ها",
    "chat.offline": "گفتگوی محلی",
    "chat.you": "شما",
    "chat.user": "مزیت اصلی اجرای محلی چیه؟",
    "chat.name": "سالیست پاکت",
    "chat.assistant": "داده‌ها روی دستگاه خودت می‌مانند، بدون اینترنت کار می‌کند و هیچ هزینه‌ای برای API ندارد.",
    "stat.params": "پارامترها",
    "stat.layers": "لایه‌ها",
    "stat.vocab": "واژگان",
    "stat.context": "زمینه",
    "overview.title": "ویژگی‌ها",
    "overview.desc": "دستیار ۲.۲ میلیاردی جمع‌وجوری که برای گفتگوی روان فارسی و انگلیسی، خلاصه‌سازی و درک تصویر طراحی شده و بدون نیاز به اینترنت روی لپ‌تاپ، مینی‌پی‌سی یا گوشی اجرا می‌شود.",
    "hl1.t": "کارآمد از پایه",
    "hl1.d": "۱۸ لایه از ۲۴ لایه حالت خطی با اندازهٔ ثابت دارند؛ پس با بلندشدن زمینه، حافظه ثابت می‌ماند.",
    "hl2.t": "روی دستگاه و خصوصی",
    "hl2.d": "پرامپت‌ها و سندها هرگز دستگاه شما را ترک نمی‌کنند. بدون حساب کاربری، بدون API key و بدون شبکه هنگام استنتاج.",
    "hl3.t": "چندوجهی و ساختاریافته",
    "hl3.d": "درک تصویر در کنار متن، پشتیبانی از حالت تفکر قابل‌کنترل و تولید خروجی‌های ساختاریافته.",
    "hl4.t": "حجم کم",
    "hl4.d": "از ۱.۲۹ گیگابایت GGUF تا ۲.۱۲ گیگابایت LiteRT-LM چندوجهی. نسخهٔ متناسب با حافظه‌تان را انتخاب کنید.",
    "hl5.t": "زمینهٔ ۲۶۲ هزار",
    "hl5.d": "تا ۲۶۲۱۴۴ موقعیت، با ترکیب هیبریدی لایه‌ها مقرون‌به‌صرفه نگه داشته می‌شود.",
    "hl6.t": "آمادهٔ فارسی",
    "hl6.d": "پیش‌آموزش ادامه‌دار و SFT روی فارسی و انگلیسی، با اجرای کامل روی دستگاه خودتان.",
    "mob.title": "روی گوشی شما اجرا می‌شود",
    "mob.desc": "عرضه‌شده در قالب بسته‌های بومی LiteRT-LM برای سخت‌افزار موبایل، تا پردازش زبان فارسی و درک تصویر بدون نیاز به سرورهای ابری روی گوشی شما انجام شود.",
    "mob1.t": "اولین مدل فارسی LiteRT-LM",
    "mob1.d": "بسته‌بندی‌شده برای زمان‌اجرای گوگل با وزن‌های INT8 و درک تصویر ۵۱۲×۵۱۲ آمادهٔ اجرا روی گوشی.",
    "mob2.t": "دقت INT8 برای کیفیت موبایل",
    "mob2.d": "کوانتیزه‌سازی INT8 روانی زبان فارسی و کیفیت درک تصویر را روی گوشی‌های امروزی حفظ می‌کند.",
    "mob3.t": "آفلاین و خصوصی",
    "mob3.d": "پرامپت‌ها هرگز گوشی را ترک نمی‌کنند و حتی در حالت هواپیما کار می‌کند.",
    "mob4.t": "GGUF هم کار می‌کند",
    "mob4.d": "برنامهٔ مبتنی بر llama.cpp را ترجیح می‌دهید؟ نسخه‌های GGUF را در PocketPal AI یا مشابه بارگذاری کنید.",
    "arch.title": "معماری",
    "arch.desc": "معماری هیبریدی ۲۴ لایه‌ای که لایه‌های توجه خطی را با نقاط بازرسی توجه کامل و یک رمزگذار تصویر ۵۱۲×۵۱۲ ترکیب می‌کند؛ تا سرعت بالا و حافظهٔ ثابت در کنار بازیابی دقیق متن‌های طولانی حفظ شود.",
    "atab.stack": "ترکیب لایه‌ها",
    "atab.linear": "توجه خطی",
    "atab.full": "توجه کامل",
    "atab.ffn": "پیشرو و نرمال‌سازی",
    "atab.ctx": "توکنایزر و زمینه",
    "atab.vision": "رمزگذار تصویر",
    "stack.title": "نقشهٔ ۲۴ لایه",
    "stack.badge": "۱۸ خطی · ۶ کامل",
    "legend.linear": "خطی · GDN",
    "legend.full": "توجه کامل",
    "stack.desc": "سالیست پاکت ۱۸ لایهٔ توجه خطی Gated DeltaNet (GDN) را با ۶ لایهٔ توجه کامل در یک پشتهٔ ۲۴ لایه ترکیب می‌کند.\n\n• ۱۸ لایهٔ خطی (۳ بلوک از هر ۴ بلوک): ساختارهای محلی، پیوستگی جملات و تاریخچهٔ گفتگو را در یک حالت بازگشتی با اندازهٔ ثابت و مصرف حافظهٔ O(1) فشرده می‌کنند.\n• ۶ لایهٔ توجه کامل (لایه‌های ۴، ۸، ۱۲، ۱۶، ۲۰ و ۲۴): توجه سراسری دقیق را روی کل پنجره اجرا می‌کنند تا بازیابی اطلاعات از فواصل دور و دقت استدلال حفظ شود.\n\nاین نسبت ۳ به ۱ سرعت و مصرف رم پایین مدل‌های بازگشتی را بدون افت دقت ترنسفورمرها فراهم می‌کند.",
    "spec.split": "تقسیم لایه‌ها",
    "spec.interval": "فاصلهٔ توجه کامل",
    "lin.title": "حالت خطی گیت‌دار",
    "lin.desc": "۱۸ لایهٔ GDN به‌جای نگهداری کش KV رو به رشد، تاریخچهٔ توکن‌ها را در یک ماتریس حالت بازگشتی با اندازهٔ ثابت فشرده می‌کنند؛ بنابراین مصرف حافظه و زمان تولید هر توکن حتی در گفتگوهای طولانی ثابت O(1) باقی می‌ماند.\n\n• گیت‌های تطبیقی: گیت‌های ورودی، فراموشی و خروجی به‌صورت پویا تصمیم می‌گیرند چه اطلاعاتی در حالت مدل حفظ، به‌روزرسانی یا حذف شود.\n• کانولوشن علّی و ۱۶ هد: کانولوشن عمقی یک‌بعدی (هستهٔ ۴) ترتیب دقیق توکن‌های مجاور را در ۱۶ هد کلید و مقدار (بعد ۱۲۸) ثبت می‌کند که برای صرف‌ونحو فارسی بسیار مؤثر است.",
    "spec.conv": "هستهٔ کانولوشن",
    "spec.kheads": "هدهای کلید",
    "spec.vheads": "هدهای مقدار",
    "spec.headdim": "ابعاد هد",
    "spec.state": "رشد حالت",
    "spec.constant": "ثابت به‌ازای هر توکن",
    "full.title": "توجه دقیق",
    "full.desc": "هر بلوک چهارم (لایه‌های ۴، ۸، ۱۲، ۱۶، ۲۰ و ۲۴) توجه کامل مقیاس‌شده را روی کل توالی فعال اجرا می‌کند و نقش نقاط همگام‌سازی سراسری را دارد.\n\n• کش KV چهار برابر کوچک‌تر: توجه گروه‌شدهٔ پرس‌وجو (۸ هد پرس‌وجو روی ۲ هد KV با بعد ۲۵۶) حافظهٔ کش KV را ۴ برابر نسبت به توجه استاندارد کاهش می‌دهد.\n• گیت خروجی و RoPE جزئی: گیت خروجی یادگرفته‌شده نویز هدها را فیلتر می‌کند و امبدینگ‌های چرخان جزئی (۲۵٪ ابعاد با تتای ۱۰٬۰۰۰٬۰۰۰) دقت موقعیت مکانی را در زمینه‌های بسیار بلند حفظ می‌کنند.",
    "spec.qheads": "هدهای پرس‌وجو",
    "spec.kvheads": "هدهای KV",
    "spec.rope": "ضریب چرخان",
    "spec.theta": "تتای RoPE",
    "spec.outputgate": "گیت خروجی",
    "spec.enabled": "فعال",
    "ffn.title": "شبکهٔ پیشرو و نرمال‌سازی",
    "ffn.desc": "هر بلوک ترنسفورمر از شبکهٔ پیشروی SwiGLU استفاده می‌کند که بردار پنهان ۲۰۴۸ بعدی را با فعال‌سازی SiLU به ۶۱۴۴ کانال میانی گسترش داده و دوباره به ۲۰۴۸ تصویر می‌کند.\n\n• پایداری در کوانتیزه‌سازی: پیش‌نرمال‌سازی با RMSNorm (اپسیلون 1e-6) دامنهٔ فعال‌سازی‌ها را در طول ۲۴ لایه پایدار نگه می‌دارد تا کیفیت مدل حتی در نسخه‌های INT8 و GGUF حفظ شود.\n• پیش‌بینی چندتوکنی (MTP): یک لایهٔ MTP توکن‌های بعدی را به‌صورت موازی پیش‌بینی می‌کند و در اجراکننده‌های سازگار سرعت تولید را افزایش می‌دهد.",
    "spec.hidden": "اندازهٔ پنهان",
    "spec.inter": "میانی",
    "spec.act": "تابع فعال‌سازی",
    "spec.norm": "اپسیلون RMSNorm",
    "spec.mtp": "لایه‌های MTP",
    "ctx.title": "توکنایزر و زمینه",
    "ctx.desc": "سالیست پاکت از واژگان ۲۴۸٬۳۲۰ توکنی BPE استفاده می‌کند که برای پوشش بهینهٔ واژگان فارسی و انگلیسی تنظیم شده و جملات فارسی را با تعداد توکن بسیار کمتری نسبت به توکنایزرهای عمومی کدگذاری می‌کند.\n\n• امبدینگ مشترک: اشتراک‌گذاری وزن‌های ورودی و خروجی صدها میلیون پارامتر را بدون افت کیفیت صرفه‌جویی می‌کند.\n• پنجرهٔ ۲۶۲ هزار توکنی: به‌لطف خطی‌بودن ۷۵٪ لایه‌ها (حافظهٔ O(1))، مدل تا ۲۶۲٬۱۴۴ موقعیت را با کسری از حافظهٔ کش KV ترنسفورمرهای معمولی پشتیبانی می‌کند.",
    "spec.vocab": "واژگان",
    "spec.maxpos": "حداکثر موقعیت",
    "spec.eos": "شناسهٔ پایان نوبت",
    "spec.tied": "امبدینگ مشترک",
    "spec.yes": "بله",
    "vis.title": "رمزگذار تصویر ۵۱۲×۵۱۲ (Vision)",
    "vis.desc": "سالیست پاکت ستون فقرات متنی ۲۴ لایه را با یک رمزگذار تصویر Vision Transformer و مبدل ادغام پچ ترکیب می‌کند. هر تصویر ۵۱۲×۵۱۲ به پچ‌ها تقسیم شده، در ۱۹۶ توکن بصری فشرده می‌شود و مستقیماً وارد فضای امبدینگ مدل زبانی می‌گردد؛ به همین دلیل خواندن متن فارسی تصویر (OCR)، تحلیل نمودار و درک صحنه کاملاً آفلاین روی گوشی (LiteRT-LM INT8) و کامپیوتر (mmproj GGUF) اجرا می‌شود.",
    "vd.ocr.t": "خواندن متن فارسی (OCR)",
    "vd.scene.t": "درک صحنه و اشیاء",
    "vd.chart.t": "نمودار و رابط کاربری",
    "vd.ocr.q": "پرامپت: مبلغ کل و تاریخ را از عکس این قبض فارسی استخراج کن.",
    "vd.ocr.a": "متن فارسی و انگلیسی، اعداد و فیلدهای ساختاریافته را بدون نیاز به OCR ابری از روی عکس قبض، تابلو یا صفحهٔ اسکن‌شده استخراج می‌کند.",
    "vd.scene.q": "پرامپت: در این تصویر چه چیزهایی می‌بینی و شیء سمت چپ چیست؟",
    "vd.scene.a": "روابط فضایی (چپ/راست/بالا)، رنگ‌ها، شمارش اشیاء و جزئیات صحنه را با پاسخ دقیق فارسی توصیف می‌کند.",
    "vd.chart.q": "پرامپت: روند نمودار را خلاصه کن و بیشترین مقدار را بگو.",
    "vd.chart.a": "اسکرین‌شات رابط کاربری، جدول‌ها و نمودارها را می‌خواند و داده‌های کلیدی را به فارسی یا JSON برمی‌گرداند.",
    "vis.flow": "پچ‌های ۵۱۲×۵۱۲ ← رمزگذار تصویر ← ۱۹۶ توکن ← مدل هیبریدی",
    "vis.pause": "توقف",
    "vis.play": "ادامه",
    "spec.visres": "وضوح ورودی",
    "spec.vistok": "توکن‌های بصری",
    "spec.vismob": "رمزگذار LiteRT-LM",
    "spec.visgguf": "پروجکتور GGUF",
    "bench.radar": "نمودار راداری قابلیت‌ها",
    "bench.replay": "پخش مجدد ↺",
    "bench.title": "بنچمارک‌ها (v2.0)",
    "bench.desc": "ارزیابی‌شده به‌صورت محلی روی مجموعهٔ باز و ضدتقلب ۷۷۰ پرامپتی فارسی (۷ بخش × ۱۱۰ سؤال) با حالت enable_thinking=False در مقایسه با ۱۰ مدل هم‌رده و بزرگ‌تر (شامل Qwen3.5-0.8B-Persian-Agent).",
    "bench.src": "تمام اعداد بخش‌های اصلی دقیقاً مطابق فایل summary (1).csv (شامل ستون coding) هستند. نتایج Salist Pocket 0.8B و Qwen3.5-0.8B-Persian-Agent نیز روی نسخهٔ اصلاح‌شدهٔ eval.py (با رفع regex لوپ) و همان ۷۷۰ پرامپت اجرا شده است.",
    "bench.avg": "امتیاز کل بنچمارک فارسی v2.0 (۷۷۰ پرامپت)",
    "bench.dl.t": "فایل‌های بنچمارک v2.0 (۷۷۰ · JSONL + eval.py)",
    "bench.dl.badge": "۷۷۰ پرامپت · JSONL",
    "bench.dl.d": "همین ۷ فایل JSONL و eval.py را از Hugging Face دریافت کنید و روی هر مدلی بازتولید کنید.",
    "bench.dl.btn": "دانلود از HF",
    "th.bench": "بنچمارک",
    "g.overall": "نتیجهٔ کلی (۷۷۰ پرامپت)",
    "g.if": "پیروی از دستور فارسی (۱۱۰)",
    "g.tool": "فراخوانی ابزار فارسی (۱۱۰)",
    "g.fa": "استدلال و فرهنگ فارسی (۱۱۰)",
    "g.rag": "درک مطلب و عدم توهم — RAG (۱۱۰)",
    "g.tr": "ترجمهٔ دوزبانه FA↔EN (۱۱۰)",
    "g.code": "کدنویسی پایتون (۱۱۰)",
    "g.master": "تسلط و نگارش فارسی (۱۱۰)",
    "g.anti": "شاخص‌های ضدتقلب و سرعت",
    "b.total": "امتیاز کل (۷۷۰)",
    "b.raw": "امتیاز خام (پیش از جریمه)",
    "b.ifeval": "پیروی از دستور — IFEval (۱۱۰)",
    "b.tools": "فراخوانی ابزار (۱۱۰)",
    "b.reason": "استدلال و فرهنگ (۱۱۰)",
    "b.rag": "درک مطلب و RAG (۱۱۰)",
    "b.trans": "ترجمه FA↔EN (۱۱۰)",
    "b.chrf": "امتیاز chrF",
    "b.coding": "کدنویسی (۱۱۰)",
    "b.master": "تسلط فارسی (۱۱۰)",
    "b.bleed": "نشت خط عربی / دیگر",
    "b.loops": "لوپ / تکرار بی‌نهایت",
    "b.rejects": "رد شده توسط ضدتقلب",
    "b.toks": "سرعت (tok/s)",
    "dl.title": "دانلودها",
    "dl.desc": "مدل‌های Salist Pocket 2B و Salist Pocket 0.8B را برای گوشی (LiteRT-LM) یا دسکتاپ و سرورهای محلی (GGUF) از Hugging Face دریافت کنید.",
    "dl.mob.t": "گوشی · Salist Pocket 2B (LiteRT-LM)",
    "dl.mob.d": "بستهٔ آمادهٔ اجرا روی موبایل با پشتیبانی یکپارچه از متن فارسی و درک تصویر ۵۱۲×۵۱۲ با دقت INT8.",
    "dl.int8.desc": "بستهٔ کامل چندوجهی شامل رمزگذار تصویر ۵۱۲×۵۱۲ و دیکودر متنی دقیق INT8.",
    "dl.gguf.t": "کامپیوتر · Salist Pocket 2B (GGUF)",
    "dl.gguf.d": "فایل‌های استاندارد GGUF در پنج دقت مختلف، سازگار با llama.cpp، LM Studio، Ollama و برنامه‌های دسکتاپ.",
    "dl.q4.desc": "کوچک‌ترین نسخهٔ کاربردی برای گوشی و لپ‌تاپ‌های کم‌حافظه.",
    "dl.q5.desc": "گامی بالاتر از Q4 با کیفیت بهتر و افزایش حجم اندک.",
    "dl.q6.desc": "نسخهٔ شش‌بیتی باکیفیت؛ پیش‌فرض خوب برای دسکتاپ.",
    "dl.q8.desc": "نسخهٔ هشت‌بیتی، نزدیک‌ترین به دقت کامل میان نسخه‌های کوانتایزه.",
    "dl.bf16.desc": "وزن‌های بدون کوانتیزه‌سازی برای ارزیابی و کارهای بعدی.",
    "dl.s08.t": "مدل سبک و جدید · Salist Pocket 0.8B (GGUF)",
    "dl.s08.d": "مدل ۷۵۲ میلیون پارامتری فارسی با معماری هیبریدی (۱۸ لایهٔ GDN + ۶ لایهٔ GQA)، کانتکست ۲۶۲K، خلاصه‌سازی اسناد جستجو تا ۶K با ارجاع [1][2] و حالت Micro-Think.",
    "dl.s08.q4.desc": "فوق‌سبک برای گوشی و لپ‌تاپ‌های کم‌حافظه.",
    "dl.s08.q5.desc": "تعادل عالی بین سرعت و کیفیت فارسی.",
    "dl.s08.q6.desc": "پیشنهاد اصلی برای استفادهٔ روزمره روی دسکتاپ.",
    "dl.s08.q8.desc": "نزدیک‌ترین به دقت کامل؛ بهترین گزینه برای RAG و جستجو.",
    "dl.s08.bf16.desc": "وزن مرجع بدون کوانتیزه‌سازی برای ارزیابی و آموزش تکمیلی.",
    "dl.s08.mm.desc": "پروجکتور بینایی مشترک (ViT دوازده‌لایه) برای ورودی تصویر همراه فایل‌های GGUF.",
    "dl.hf.note": "برای انتخاب و دانلود مستقیم هر نسخه، وارد مخزن مدل در Hugging Face شوید.",
    "nav.models": "مدل‌ها",
    "nav.about": "درباره ما",
    "nav.community": "جامعه",
    "br.wm": "سالیست",
    "br.wm.sub": "آزمایشگاه مستقل هوش مصنوعی فارسی",
        "br.card.badge": "اجرای محلی · فارسی‌محور",
    "br.card.desc": "هوش مصنوعی خصوصی و آفلاین برای گوشی، لپ‌تاپ و موتورهای جستجوی محلی.",
    "p08.chat.q": "اسناد بازیابی‌شده را با ارجاع خلاصه کن.",
    "p08.chat.a": "بر اساس منبع [1]، این نسخه برای جستجوی آفلاین طراحی شده است. منبع [2] نیز امتناع ۱۰۰٪ در نبود مدرک را تأیید می‌کند.",
    "nav.ragb": "سرچ و RAG",
    "br.title": "سالیست لبز",
    "br.sub": "مدل‌های هوش مصنوعی فارسی؛ سریع، خصوصی و اجرا روی دستگاه.",
    "br.desc": "ما در سالیست لبز مدل‌های زبانی فشرده، دوزبانه و تخصصی فارسی می‌سازیم تا بدون نیاز به سرورهای ابری و با حفظ کامل حریم خصوصی، مستقیم روی گوشی و کامپیوتر شما اجرا شوند.",
    "br.cta.models": "مشاهدهٔ مدل‌ها",
    "br.cta.2b": "سالیست پاکت 2B",
    "br.cta.08b": "0.8B · سرچ و RAG",
    "br.cta.tg": "کانال تلگرام",
    "br.models.t": "مدل‌های ما",
    "br.models.d": "هر مدل برای یک کاربرد مشخص طراحی شده است. برای مشخصات کامل، بنچمارک‌ها و دانلود، وارد صفحهٔ اختصاصی هر مدل شوید.",
    "br.about.t": "چرا سالیست لبز؟",
    "br.about.d": "تمرکز ما روی کیفیت واقعی فارسی، شفافیت در ارزیابی و اجرای سبک آفلاین است.",
    "br.a1.t": "آفلاین و خصوصی",
    "br.a1.d": "داده‌ها و اسناد شما روی دستگاه خودتان می‌ماند؛ بدون API، بدون اشتراک و بدون ارسال به سرور.",
    "br.a2.t": "فارسی‌محور و کاربردی",
    "br.a2.d": "آموزش و پالایش دقیق برای نگارش طبیعی فارسی، ابزارها، استدلال و خلاصه‌سازی مستند.",
    "br.a3.t": "بنچمارک باز و ضدتقلب",
    "br.a3.d": "مجموعهٔ عمومی ۷۷۰ پرامپتی فارسی برای مقایسهٔ شفاف و قابل بازتولید همهٔ مدل‌ها.",
    "br.open.bench": "مشاهدهٔ بنچمارک باز",
    "br.open.demo": "دموی آنلاین",
    "nav.m2b": "مدل 2B",
    "nav.m08b": "مدل 0.8B",
    "hub.2b.badge": "عمومی · چندوجهی",
    "hub.2b.t": "Salist Pocket 2B",
    "hub.2b.d": "دستیار همه‌منظورهٔ فارسی با درک تصویر ۵۱۲×۵۱۲، حالت تفکر، فراخوانی ابزار و نسخهٔ موبایل LiteRT-LM.",
    "hub.2b.btn": "صفحهٔ کامل 2B",
    "hub.08b.badge": "تخصصی سرچ و RAG",
    "hub.08b.t": "Salist Pocket 0.8B",
    "hub.08b.d": "مدل فوق‌سبک تخصصی جستجو، خلاصه‌سازی اسناد تا ۶K با ارجاع [1][2]، ضدتوهم ۱۰۰٪ و حالت Micro-Think.",
    "hub.08b.btn": "صفحهٔ کامل 0.8B",
    "p08.wm": "تخصصی",
    "p08.wm.sub": "مدل تخصصی سرچ، RAG و خلاصه‌سازی فارسی",
    "p08.title": "سالیست پاکت ۰.۸B",
    "p08.sub": "ساخته‌شده برای سرچ، RAG و خلاصه‌سازی مستند.",
    "p08.desc": "یک مدل دوزبانهٔ فوق‌سبک ۷۵۲ میلیون پارامتری با معماری هیبریدی که تخصصی برای تولید کوئری جستجو، سنتز اسناد تا ۶K با ارجاع دقیق [1][2] و امتناع ۱۰۰٪ در نبود مدرک آموزش دیده است.",
    "p08.switch": "مشاهدهٔ مدل عمومی 2B",
    "p08.c1": "سرچ و RAG تخصصی",
    "p08.c2": "خلاصه‌سازی ۶K",
    "p08.c3": "ارجاع [1][2]",
    "p08.c4": "Micro-Think",
    "p08.c5": "۵۱۰ مگابایت Q4_K_M",
    "p08.s1": "پارامتر (۷۵۲M متن)",
    "p08.s2": "لایه (۱۸ GDN + ۶ GQA)",
    "p08.s3": "توکن واژگان",
    "p08.s4": "بافت مستند RAG",
    "p08.hl.t": "ویژگی‌های تخصصی سرچ و RAG",
    "p08.hl.d": "طراحی‌شده برای موتورهای جستجوی آفلاین، دستیارهای اسناد سازمانی و اپ‌های موبایل با حداقل مصرف رم.",
    "p08.hl1.t": "تولید کوئری جستجو",
    "p08.hl1.d": "تولید ۲ تا ۴ کوئری متنوع و انتخاب دقیق منبع (local / web / auto) با فرمت ابزار ۱۰۰٪ معتبر.",
    "p08.hl2.t": "خلاصه‌سازی تا ۶K توکن",
    "p08.hl2.d": "ترکیب چند منبع طولانی با ارجاع درون‌متنی [1][2] و صفر درصد نشت متن‌های زائد SEO.",
    "p08.hl3.t": "ضدتوهم ۱۰۰٪ دقیق",
    "p08.hl3.d": "وقتی اطلاعات کافی در منابع بازیابی‌شده نباشد، به‌جای حدس زدن با دقت ۱۰۰٪ امتناع می‌کند.",
    "p08.hl4.t": "دو حالت Direct و Micro-Think",
    "p08.hl4.d": "پاسخ فوری با enable_thinking=False یا استدلال کوتاه فارسی/انگلیسی با enable_thinking=True.",
    "p08.hl5.t": "فوق‌سبک و سریع",
    "p08.hl5.d": "نسخهٔ Q4_K_M فقط ۵۱۰ مگابایت و Q8_0 تنها ۷۷۴ مگابایت — ایده‌آل برای گوشی و لپ‌تاپ.",
    "p08.hl6.t": "توازن دوزبانه و Vision",
    "p08.hl6.d": "پیش‌آموزش روی ۴۰M توکن فارسی/انگلیسی (Wiki PPL 1.17x) همراه پروجکتور بینایی ۱۹۶ مگابایتی.",
    "p08.ragb.t": "بنچمارک تخصصی سرچ و خلاصه‌سازی ۶K",
    "p08.ragb.d": "مقایسهٔ نسخهٔ خام پایه با Salist Pocket 0.8B در دو حالت Direct و Micro-Think روی وظایف سرچ، ارجاع‌دهی و ضدتوهم.",
    "p08.pair.t": "مقایسهٔ رودرروی ردهٔ ۰.۸B (۷۷۰ پرامپت · v2.0)",
    "p08.pair.d": "ارزیابی‌شده روی نسخهٔ اصلاح‌شدهٔ eval.py با حالت enable_thinking=False.",
    "p08.f1.q": "چه زمانی 0.8B بهتر از 2B است؟",
    "p08.f1.a": "برای سرچ، RAG، خلاصه‌سازی اسناد تا ۶K با ارجاع [1][2]، فراخوانی ابزار روی دستگاه‌های کم‌حافظه و پاسخ‌دهی بسیار سریع، مدل 0.8B گزینهٔ تخصصی است. برای گفتگوی عمومی چندوجهی و موبایل LiteRT-LM از Salist Pocket 2B استفاده کنید.",
    "p08.f2.q": "کدام نسخهٔ کوانتایزه برای RAG بهتر است؟",
    "p08.f2.a": "نسخهٔ Q8_0 (۷۷۴ مگابایت) دقیق‌ترین خروجی را برای ارجاع‌دهی و سرچ می‌دهد. Q6_K (۶۰۱ مگابایت) پیش‌فرض عالی دسکتاپ و Q4_K_M (۵۱۰ مگابایت) بهترین انتخاب برای گوشی است.",
    "p08.f3.q": "آیا از ورودی تصویر پشتیبانی می‌کند؟",
    "p08.f3.a": "بله. کافی است فایل Salist-Pocket-0.8B-mmproj-f16.gguf (۱۹۶ مگابایت) را همراه هر فایل GGUF در llama.cpp یا LM Studio بارگذاری کنید.",
    "p08.f4.q": "چطور حالت ابزار و Micro-Think را فعال کنیم؟",
    "p08.f4.a": "در llama-server فلگ --jinja را اضافه کنید تا قالب بومی ابزار و toggle بین Direct و Micro-Think به‌درستی عمل کند.",
    "p2b.switch": "مدل تخصصی سرچ و RAG (0.8B)",
    "btn.donate": "حمایت مالی",
    "footer.donate": "حمایت مالی",
    "apps.t": "برنامه‌های سازگار",
    "apps.d": "برنامه‌های پیشنهادی برای اجرای نسخه‌های LiteRT-LM و GGUF روی گوشی و کامپیوتر.",
    "app.litert": "LiteRT-LM · اندروید",
    "app.ggufmob": "GGUF · اندروید",
    "app.pc": "GGUF · ویندوز / مک / لینوکس",
    "app.pccli": "GGUF · دسکتاپ و ترمینال",
    "app.oss": "GGUF · متن‌باز",
    "uc.title": "ساخته‌شده برای کارهای متمرکز",
    "uc.desc": "پایه‌ای جمع‌وجور که می‌توانید همان‌جا که داده است اجرا، سفارشی و عرضه کنید.",
    "uc1.t": "سندهای خصوصی",
    "uc1.d": "از فایل‌های حساس بدون آپلودشان در هیچ‌جا خلاصه و پیش‌نویس بسازید.",
    "uc2.t": "نوشتن با اولویت فارسی",
    "uc2.d": "نگارش، ویرایش و ترجمهٔ فارسی و انگلیسی روی دستگاه.",
    "uc3.t": "برنامه‌های توکار و آفلاین",
    "uc3.d": "با یک فایل GGUF دستیار را داخل نرم‌افزار دسکتاپ، موبایل یا شبکهٔ ایزوله بگذارید.",
    "uc4.t": "تنظیم دقیق دامنه‌ای",
    "uc4.d": "پایهٔ ۲.۲ میلیاردی آن‌قدر کوچک است که روی یک GPU با داده‌های خودتان سازگار شود.",
    "usage.title": "شروع کار",
    "usage.desc": "یک نسخه را دانلود کنید، هر اجراکنندهٔ GGUF را به آن معرفی کنید و آفلاین گفتگو کنید.",
    "utab.cli": "خط فرمان",
    "utab.server": "سرور",
    "utab.python": "پایتون",
    "usage.servernote": "سپس <code>http://localhost:8080</code> را در مرورگر باز کنید.",
    "faq.title": "سؤالات متداول",
    "faq1.q": "آیا آفلاین کار می‌کند؟",
    "faq1.a": "بله. فقط یک فایل GGUF و یک اجراکنندهٔ محلی لازم است؛ هنگام استنتاج هیچ درخواست شبکه‌ای فرستاده نمی‌شود.",
    "faq2.q": "از چه اجراکننده‌هایی پشتیبانی می‌شود؟",
    "faq2.a": "برنامه‌های GGUF مثل llama.cpp، LM Studio و Ollama روی کامپیوتر، و LiteRT-LM روی گوشی.",
    "faq3.q": "کدام نسخه را انتخاب کنم؟",
    "faq3.a": "Q4_K_M برای گوشی و حافظهٔ کم، Q6_K یا Q8_0 برای کیفیت دسکتاپ و BF16 برای ارزیابی مرجع.",
    "faq5.q": "طول زمینه چقدر است؟",
    "faq5.a": "تا ۲۶۲۱۴۴ موقعیت. زمینهٔ قابل‌استفاده به حافظه و تنظیمات اجراکننده بستگی دارد.",
    "faq8.q": "آیا روی گوشی اجرا می‌شود؟",
    "faq8.a": "بله. از نسخهٔ INT8 در Google AI Edge Gallery یا نسخهٔ Q4_K_M در OffGrid AI استفاده کنید؛ حافظهٔ لازم تقریباً اندازهٔ فایل به‌علاوهٔ فضای کش زمینه است.",
    "nav.docs": "مستندات",
    "docs.title": "مستندات",
    "docs.desc": "مدل چگونه ساخته شده، تنظیمات پشت آن چیست و حالت تفکر را چطور کنترل کنید.",
    "pipe.title": "چگونه ساخته شد",
    "pipe1.t": "مدل پایه",
    "pipe1.d": "یک پایهٔ چندوجهی ۲.۲ میلیارد‌پارامتری با پشتهٔ ۲۴ لایه و توجه هیبریدی.",
    "pipe2.t": "پیش‌آموزش ادامه‌دار",
    "pipe2.d": "متن فارسی، با LoRA (رتبهٔ ۶۴) آموزش داده و در وزن‌ها ادغام شد.",
    "pipe3.t": "تنظیم دقیق نظارت‌شده",
    "pipe3.d": "دستورهای فارسی و انگلیسی، فراخوانی ابزار، تفکر و هم‌ترازی تصویر با LoRA (رتبهٔ ۶۴) و ادغام در وزن‌ها.",
    "pipe4.t": "سالیست پاکت",
    "pipe4.d": "با دقت bfloat16 خروجی گرفته شد و در قالب GGUF (همراه mmproj) و LiteRT-LM چندوجهی بسته‌بندی شد.",
    "mc.title": "کارت مدل",
    "mc.base": "خانوادهٔ مدل",
    "mc.arch": "معماری",
    "mc.archv": "هیبریدی GDN + Attention، متن و تصویر (Vision)",
    "mc.dtype": "دقت اصلی",
    "mc.export": "تاریخ خروجی",
    "rt.title": "نکات اجرا",
    "rt.pad": "شناسهٔ پد",
    "rt.stop": "شناسه‌های توقف",
    "rt.state": "دقت حالت خطی",
    "rt.cache": "کش KV",
    "think.title": "حالت تفکر",
    "think.desc": "در قالب گفتگو، تفکر به‌صورت پیش‌فرض روشن است. برای پاسخ‌های کوتاه‌تر و سریع‌تر enable_thinking=false بدهید.",
    "lic.title": "لایسنس — PolyForm Strict 1.0.0 (فقط استفادهٔ شخصی)",
    "lic.body": "این مدل تحت مجوز رسمی <a href=\"https://polyformproject.org/licenses/strict/1.0.0\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration:underline\">PolyForm Strict 1.0.0</a> عرضه شده است. فقط برای استفادهٔ شخصی و غیرتجاری مجاز است؛ هرگونه تغییر، ساخت مدل مشتق‌شده، فروش، استفادهٔ تجاری و بازنشر ممنوع است. تمامی حقوق متعلق به سالیست لبز است.",
    "footer.docs": "مستندات"
  };

  /* ---------- toast ---------- */
  const toastContainer = document.getElementById("toastContainer");
  const toastIcons = {
    success: '<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  function toast(message, type) {
    if (!toastContainer) return;
    const kind = toastIcons[type] ? type : "info";
    const item = document.createElement("div");
    item.className = "toast toast-" + kind;
    item.innerHTML = toastIcons[kind] + "<span>" + message + "</span>";
    toastContainer.appendChild(item);
    setTimeout(function () {
      item.classList.add("removing");
      setTimeout(function () { if (item.parentNode) item.parentNode.removeChild(item); }, 160);
    }, 2400);
  }

  /* ---------- generated SVG: layers, matrix, bit strips ---------- */
  const layerGrid = document.getElementById("layerGrid");
  const layerBlocks = [];

  if (layerGrid) {
    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= 24; i++) {
      const block = document.createElement("div");
      block.className = i % 4 === 0 ? "layer full" : "layer";
      block.textContent = String(i);
      block.style.setProperty("--i", i - 1);
      layerBlocks.push(block);
      fragment.appendChild(block);
    }
    layerGrid.appendChild(fragment);
  }

  document.querySelectorAll("[data-matrix]").forEach(function (g) {
    const size = 14, pitch = 17, n = 8;
    let k = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", c * pitch);
        rect.setAttribute("y", r * pitch);
        rect.setAttribute("width", size);
        rect.setAttribute("height", size);
        rect.setAttribute("rx", 3);
        const visible = c <= r;
        rect.setAttribute("class", "cell" + (visible ? " on" : ""));
        rect.style.setProperty("--i", r + c);
        rect.style.setProperty("--o", visible ? (c === r ? 1 : 0.28 + 0.6 * ((c + 1) / (r + 1)) * 0.8).toFixed(2) : 0.55);
        g.appendChild(rect);
        k++;
      }
    }
  });

  document.querySelectorAll("[data-bits]").forEach(function (box) {
    const bits = parseInt(box.getAttribute("data-bits"), 10) || 0;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 160 22");
    svg.setAttribute("class", "bits-svg");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", bits + " / 16 bit");
    for (let i = 0; i < 16; i++) {
      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", i * 10 + 0.6);
      rect.setAttribute("y", 2);
      rect.setAttribute("width", 8.4);
      rect.setAttribute("height", 18);
      rect.setAttribute("rx", 2.2);
      rect.setAttribute("class", "bit" + (i < bits ? " on" : ""));
      rect.style.setProperty("--i", i);
      svg.appendChild(rect);
    }
    box.appendChild(svg);
  });

  /* ---------- word-mask headings ---------- */
  function splitWords(el) {
    const text = el.textContent.trim();
    if (!text) return;
    el.setAttribute("aria-label", text);
    el.textContent = "";
    const words = text.split(/\s+/);
    words.forEach(function (word, i) {
      const outer = document.createElement("span");
      outer.className = "w";
      outer.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "wi";
      inner.style.setProperty("--wi", i);
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------- nav lens ---------- */
  const navLinks = document.getElementById("navLinks");
  const navLens = document.getElementById("navLens");
  const navAnchors = navLinks ? Array.prototype.slice.call(navLinks.querySelectorAll("a[data-nav]")) : [];
  let activeNav = null;

  function positionLens() {
    if (!navLens) return;
    const active = navAnchors.filter(function (a) { return a.getAttribute("data-nav") === activeNav; })[0];
    if (!active || window.getComputedStyle(navLens).display === "none") {
      navLens.classList.remove("on");
      return;
    }
    navLens.style.setProperty("--lx", active.offsetLeft + "px");
    navLens.style.setProperty("--lw", active.offsetWidth + "px");
    navLens.classList.add("on");
  }

  function setActiveNav(id) {
    if (id === activeNav) return;
    activeNav = id;
    navAnchors.forEach(function (a) {
      const on = a.getAttribute("data-nav") === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    positionLens();
  }

  /* ---------- language ---------- */
  function updateLayerTitles(lang) {
    layerBlocks.forEach(function (block, index) {
      const n = index + 1;
      const kind = n % 4 === 0 ? (lang === "fa" ? "توجه کامل" : "full attention") : (lang === "fa" ? "توجه خطی" : "linear attention");
      block.title = (lang === "fa" ? "لایهٔ " : "Layer ") + n + " — " + kind;
    });
  }

  function setLang(lang, silent) {
    const next = lang === "fa" ? "fa" : "en";
    const dict = I18N[next];
    root.lang = next;
    root.dir = next === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key === "dl.btn") {
        el.textContent = next === "fa" ? "دریافت از Hugging Face" : "Get on Hugging Face";
      } else if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = "aria." + el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === next);
    });

    document.querySelectorAll("[data-split]").forEach(splitWords);

    document.title = next === "fa" ? (document.body.getAttribute("data-title-fa") || "سالیست لبز — هوش مصنوعی فارسی") : (document.body.getAttribute("data-title-en") || "Salist Labs — On-device Persian AI");
    updateLayerTitles(next);
    if (!silent) { try { localStorage.setItem("site-lang", next); } catch (err) { /* ignore */ } }
    requestAnimationFrame(function () { positionLens(); measureMarquee(); if (typeof placeAllLenses === "function") placeAllLenses(); });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
  });

  /* ---------- theme ---------- */
  const sunIcon = '<svg id="themeIcon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const moonIcon = '<svg id="themeIcon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function setTheme(theme, silent) {
    const next = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    if (!silent) { try { localStorage.setItem("theme", next); } catch (err) { /* ignore */ } }
    const current = document.getElementById("themeIcon");
    if (current) current.outerHTML = next === "dark" ? sunIcon : moonIcon;
  }

  setTheme(root.getAttribute("data-theme") || "dark", true);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ---------- marquee ---------- */
  const marquees = Array.prototype.slice.call(document.querySelectorAll(".marquee-track")).map(function (el) {
    return { el: el, dir: parseInt(el.getAttribute("data-dir"), 10) || -1, x: 0, w: 0 };
  });

  function measureMarquee() {
    marquees.forEach(function (m) {
      const group = m.el.querySelector(".marquee-group");
      m.w = group ? group.getBoundingClientRect().width : 0;
      if (m.dir > 0 && m.x === 0) m.x = -m.w;
    });
  }

  /* initial language (after marquee state exists) */
  setLang(root.lang === "fa" ? "fa" : "en", true);

  /* ---------- tabs ---------- */
  const tabBars = Array.prototype.slice.call(document.querySelectorAll(".lg-tab-bar"));
  function placeLens(bar, scroll) {
    const lens = bar.querySelector(".lg-tab-lens");
    const active = bar.querySelector(".lg-tab.active");
    if (!lens || !active || !active.offsetWidth) return;
    lens.style.setProperty("--lx", active.offsetLeft + "px");
    lens.style.setProperty("--lw", active.offsetWidth + "px");
    lens.classList.add("ready");
    if (scroll && bar.scrollWidth > bar.clientWidth + 2) active.scrollIntoView({ inline: "center", block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }
  function placeAllLenses() { tabBars.forEach(function (b) { placeLens(b, false); }); }

  tabBars.forEach(function (bar) {
    const tabs = Array.prototype.slice.call(bar.querySelectorAll(".lg-tab"));
    const panelSelector = bar.classList.contains("arch-tabs") ? ".arch-panel" : (bar.classList.contains("bench-tabs") ? "" : ".usage-panel");
    const panels = panelSelector ? Array.prototype.slice.call(document.querySelectorAll(panelSelector)) : [];

    tabs.forEach(function (tab, ti) {
      tab.addEventListener("keydown", function (event) {
        const rtl = root.dir === "rtl";
        let step = 0;
        if (event.key === "ArrowRight") step = rtl ? -1 : 1;
        else if (event.key === "ArrowLeft") step = rtl ? 1 : -1;
        else return;
        event.preventDefault();
        const next = tabs[(ti + step + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
      tab.addEventListener("click", function () {
        const key = tab.getAttribute("data-tab");
        tabs.forEach(function (item) {
          const active = item === tab;
          item.classList.toggle("active", active);
          if (active) {
            item.setAttribute("data-selected", "");
            item.setAttribute("aria-selected", "true");
          } else {
            item.removeAttribute("data-selected");
            item.setAttribute("aria-selected", "false");
          }
        });
        panels.forEach(function (panel) {
          panel.classList.toggle("active", panel.getAttribute("data-content") === key);
        });
        placeLens(bar, true);
      });
    });
  });
  placeAllLenses();
  window.addEventListener("resize", placeAllLenses);
  window.addEventListener("load", placeAllLenses);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeAllLenses);

  /* ---------- staggered reveal ---------- */
  document.querySelectorAll(".stats-grid, .card-grid, .download-grid, .faq-grid, .two-col").forEach(function (group) {
    Array.prototype.slice.call(group.children).forEach(function (child, index) {
      child.style.setProperty("--d", ((index % 4) * 80) + "ms");
    });
  });

  function animateCounter(el) {
    if (!el || el.dataset.counted) return;
    el.dataset.counted = "1";
    const raw = el.textContent.trim();
    const match = raw.match(/^([\d.]+)([A-Za-z]*)$/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const decimals = (match[1].split(".")[1] || "").length;
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = raw;
    }
    requestAnimationFrame(frame);
  }

  const revealItems = document.querySelectorAll(".reveal, #layerGrid");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        if (entry.target.id === "layerGrid") return;
        if (entry.target.classList.contains("stat")) animateCounter(entry.target.querySelector(".stat-n"));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("in-view"); });
  }

  /* ---------- mobile menu ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("open");
    if (burger) burger.setAttribute("aria-expanded", "false");
  }
  if (burger && nav) {
    burger.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) nav.classList.remove("hide");
    });
    navAnchors.forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("click", function (event) { if (!nav.contains(event.target)) closeMenu(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeMenu(); });
  }

  /* ---------- 3D card tilt (only while hovering, rAF-throttled) ---------- */
  if (canHover && !reduceMotion) {
    document.querySelectorAll(".solid-card, .faq-item").forEach(function (card) {
      let raf = 0, ev = null;
      function apply() {
        raf = 0;
        if (!ev) return;
        const rect = card.getBoundingClientRect();
        const px = (ev.clientX - rect.left) / rect.width;
        const py = (ev.clientY - rect.top) / rect.height;
        const k = rect.height > 380 ? 0.4 : 1;
        card.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * 7 * k).toFixed(2) + "deg) rotateY(" + ((px - 0.5) * 7 * k).toFixed(2) + "deg) translateY(-3px)";
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      }
      card.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        ev = event;
        if (!raf) raf = requestAnimationFrame(apply);
      });
      card.addEventListener("pointerleave", function () {
        ev = null;
        card.style.transform = "";
      });
    });

    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (event) {
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
        btn.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px";
      });
      btn.addEventListener("pointerleave", function () { btn.style.translate = "0 0"; });
    });
  }

  /* ---------- hero spotlight ---------- */
  if (canHover && !reduceMotion) {
    const hs = document.getElementById("hero");
    let hraf = 0, hev = null;
    if (hs) hs.addEventListener("pointermove", function (event) {
      hev = event;
      if (hraf) return;
      hraf = requestAnimationFrame(function () {
        hraf = 0;
        const r = hs.getBoundingClientRect();
        hs.style.setProperty("--hx", (hev.clientX - r.left) + "px");
        hs.style.setProperty("--hy", (hev.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- scroll engine: one rAF, cached geometry, visibility-gated ---------- */
  const progressBar = document.getElementById("progressBar");
  const toTop = document.getElementById("toTop");
  const heroSection = document.getElementById("hero");
  const wordmark = document.getElementById("wordmark");
  const heroCopy = document.getElementById("heroCopy");
  const heroVisual = document.getElementById("heroVisual");
  const heroOrbit = document.getElementById("heroOrbit");
  const parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]")).map(function (el) {
    return { el: el, parent: el.parentElement, speed: parseFloat(el.getAttribute("data-parallax")) || 0, top: 0, h: 0, visible: false };
  });
  const marqueeBox = document.querySelector(".marquee");
  const sectionIds = navAnchors.map(function (a) { return a.getAttribute("data-nav"); });
  const sectionEls = navAnchors.map(function (a) { return document.getElementById(a.getAttribute("data-nav")); });

  let vh = window.innerHeight;
  let docMax = 1, heroH = 1, gridTop = 0, gridH = 0, secTops = [];
  let lastLit = -1, lastY = window.scrollY, vel = 0, lastScrollY = window.scrollY;
  let heroVisible = true, marqueeVisible = false, gridVisible = false;
  let ticking = false, idleFrames = 0, ttShown = false;

  function absTop(el) {
    let t = 0;
    while (el) { t += el.offsetTop; el = el.offsetParent; }
    return t;
  }

  function measure() {
    vh = window.innerHeight;
    docMax = Math.max(1, root.scrollHeight - vh);
    heroH = heroSection ? heroSection.offsetHeight : 1;
    secTops = sectionEls.map(function (s) { return s ? absTop(s) : 0; });
    parallaxEls.forEach(function (p) { p.top = absTop(p.parent); p.h = p.parent.offsetHeight; });
    if (layerGrid) { gridTop = absTop(layerGrid); gridH = layerGrid.offsetHeight; }
    measureMarquee();
  }

  function track(el, cb) {
    if (!el || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) { cb(entries[0].isIntersecting); }, { rootMargin: "200px 0px" }).observe(el);
  }
  track(heroSection, function (v) { heroVisible = v; schedule(); });
  track(marqueeBox, function (v) { marqueeVisible = v; schedule(); });
  track(layerGrid, function (v) { gridVisible = v; schedule(); });
  parallaxEls.forEach(function (p) { track(p.parent, function (v) { p.visible = v; schedule(); }); });

  function schedule() {
    idleFrames = 0;
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }

  function frame() {
    const y = window.scrollY;
    vel += ((y - lastY) - vel) * 0.12;
    lastY = y;

    if (progressBar) progressBar.style.transform = "scaleX(" + (y / docMax).toFixed(4) + ")";

    if (toTop) {
      const show = y > vh * 0.8;
      if (show !== ttShown) { ttShown = show; toTop.classList.toggle("show", show); }
      if (show) toTop.style.setProperty("--p", Math.min(1, y / docMax).toFixed(3));
    }

    if (nav) {
      nav.classList.toggle("scrolled", y > 20);
      const delta = y - lastScrollY;
      if (!nav.classList.contains("open")) {
        if (delta > 6 && y > 320) nav.classList.add("hide");
        else if (delta < -4 || y < 200) nav.classList.remove("hide");
      }
      lastScrollY = y;
      let current = null;
      for (let i = 0; i < secTops.length; i++) if (secTops[i] - y <= vh * 0.4) current = sectionIds[i];
      setActiveNav(current);
    }

    if (!reduceMotion) {
      if (wordmark && y < vh * 1.3) {
        const wp = Math.min(1, y / (vh * 0.55));
        wordmark.style.opacity = (1 - wp).toFixed(3);
        wordmark.style.transform = "translate3d(0," + (y * 0.45).toFixed(1) + "px,0) scale(" + (1 - wp * 0.06).toFixed(3) + ")";
      }
      if (heroVisible && heroSection) {
        const hp = Math.min(1, Math.max(0, y / (heroH * 0.95)));
        if (heroCopy) heroCopy.style.transform = "translate3d(0," + (hp * -60).toFixed(1) + "px,0)";
        if (heroVisual) heroVisual.style.transform = "translate3d(0," + (hp * 50).toFixed(1) + "px,0) scale(" + (1 - hp * 0.08).toFixed(3) + ")";
        if (heroOrbit) heroOrbit.style.rotate = (y * 0.09).toFixed(2) + "deg";
      }

      parallaxEls.forEach(function (p) {
        if (!p.visible) return;
        const d = (p.top + p.h / 2 - y) - vh / 2;
        p.el.style.translate = "0 " + (d * p.speed).toFixed(1) + "px";
      });

      if (marqueeVisible) {
        const clamped = Math.max(-40, Math.min(40, vel));
        marquees.forEach(function (m) {
          if (!m.w) return;
          m.x += (0.7 + Math.abs(clamped) * 0.4) * m.dir;
          if (m.dir < 0 && m.x <= -m.w) m.x += m.w;
          if (m.dir > 0 && m.x >= 0) m.x -= m.w;
          m.el.style.transform = "translate3d(" + m.x.toFixed(1) + "px,0,0) skewX(" + (clamped * -0.25).toFixed(2) + "deg)";
        });
      }

    }

    const scrolling = Math.abs(vel) > 0.05;
    idleFrames = scrolling ? 0 : idleFrames + 1;
    if (marqueeVisible && !reduceMotion) requestAnimationFrame(frame);
    else if (idleFrames < 20) requestAnimationFrame(frame);
    else ticking = false;
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", function () { measure(); positionLens(); schedule(); });
  window.addEventListener("load", function () { measure(); positionLens(); schedule(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); positionLens(); schedule(); });
  if ("ResizeObserver" in window) new ResizeObserver(function () { measure(); }).observe(root);
  document.querySelectorAll(".lg-tab").forEach(function (t) { t.addEventListener("click", function () { setTimeout(measure, 60); }); });
  measure();
  schedule();

  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  /* ---------- benchmark expand / collapse ---------- */
  I18N.en["bench.less"] = "Show fewer benchmarks";
  const benchToggle = document.getElementById("benchToggle");
  const benchWrap = document.getElementById("benchTable");
  if (benchToggle && benchWrap) {
    benchToggle.addEventListener("click", function () {
      const open = benchWrap.classList.toggle("collapsed") === false;
      benchToggle.setAttribute("aria-expanded", open ? "true" : "false");
      benchToggle.classList.toggle("open", open);
      const label = benchToggle.querySelector("span");
      const key = open ? "bench.less" : "bench.more";
      label.setAttribute("data-i18n", key);
      label.textContent = I18N[root.lang === "fa" ? "fa" : "en"][key];
      setTimeout(measure, 950);
    });
  }

  /* ---------- copy ---------- */
  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  const copiedText = function () { return root.lang === "fa" ? "در کلیپ‌بورد کپی شد." : "Copied to clipboard."; };
  const copyFailed = function () { return root.lang === "fa" ? "کپی نشد؛ دستی انتخاب کنید." : "Copy failed. Select manually."; };

  document.querySelectorAll(".copy-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const block = button.closest(".code-block");
      const pre = block ? block.querySelector("pre") : null;
      if (!pre) return;
      const text = pre.innerText;
      const done = function (ok) {
        toast(ok ? copiedText() : copyFailed(), ok ? "success" : "error");
        const use = button.querySelector("use");
        if (ok && use) { use.setAttribute("href", "#i-check"); setTimeout(function () { use.setAttribute("href", "#i-copy"); }, 1500); }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
      } else {
        done(legacyCopy(text));
      }
    });
  });

  /* ---------- downloads & placeholders ---------- */
  const linkPending = function () { return root.lang === "fa" ? "لینک این نسخه هنوز اضافه نشده است." : "Link not set yet."; };

  document.querySelectorAll("[data-variant]").forEach(function (button) {
    button.addEventListener("click", function () {
      const url = DOWNLOADS[button.getAttribute("data-variant")];
      if (!url || url === "#") { toast(linkPending(), "info"); return; }
      window.open(url, "_blank", "noopener");
    });
  });

  document.querySelectorAll("[data-bench-file]").forEach(function (button) {
    button.addEventListener("click", function () {
      const fname = button.getAttribute("data-bench-file");
      window.open(HF_BENCH_URL + fname, "_blank", "noopener");
    });
  });

  /* ---------- Vision demo tabs & live streaming canvas (LFM3 style) ---------- */
  I18N.en["vis.play"] = "Play";
  I18N.en["vd.scene.q"] = "Prompt: What objects do you see, and what is on the left?";
  I18N.en["vd.scene.a"] = "Describes spatial relationships (left/right/top), colors, counts, and scene context in natural Persian or English.";
  I18N.en["vd.chart.q"] = "Prompt: Summarize the chart trend and report the peak value.";
  I18N.en["vd.chart.a"] = "Reads UI screenshots, tables, and plots and returns key takeaways or structured JSON.";

  const visDemoQ = document.getElementById("visDemoQ");
  const visDemoA = document.getElementById("visDemoA");
  let activeVDemo = "ocr";
  function renderVDemo(key) {
    activeVDemo = key;
    const dict = I18N[root.lang === "fa" ? "fa" : "en"];
    if (visDemoQ) { visDemoQ.setAttribute("data-i18n", "vd." + key + ".q"); visDemoQ.textContent = dict["vd." + key + ".q"] || ""; }
    if (visDemoA) { visDemoA.setAttribute("data-i18n", "vd." + key + ".a"); visDemoA.textContent = dict["vd." + key + ".a"] || ""; }
  }
  document.querySelectorAll("[data-vdemo]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-vdemo]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderVDemo(btn.getAttribute("data-vdemo"));
    });
  });

  (function initVisionCanvas() {
    const canvas = document.getElementById("visCanvas");
    const pauseBtn = document.getElementById("visPauseBtn");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let paused = reduceMotion;
    let t = 0;

    function updateBtn() {
      if (!pauseBtn) return;
      const span = pauseBtn.querySelector("span");
      const key = paused ? "vis.play" : "vis.pause";
      if (span) { span.setAttribute("data-i18n", key); span.textContent = I18N[root.lang === "fa" ? "fa" : "en"][key]; }
    }
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () { paused = !paused; updateBtn(); });
      updateBtn();
    }

    function draw() {
      const w = canvas.width, h = canvas.height;
      const isLight = root.getAttribute("data-theme") === "light";
      const bg = isLight ? "#f0f0f2" : "#1c1c1f";
      const boxFill = isLight ? "#ffffff" : "#141416";
      const stroke = isLight ? "#d2d2d7" : "#38383e";
      const fg = isLight ? "#1d1d1f" : "#ffffff";
      const muted = isLight ? "#86868b" : "#8e8e93";

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 1) 512x512 Patch Grid (left)
      const gx = 16, gy = 30, gs = 88, cells = 6, cs = gs / cells;
      const scanIdx = Math.floor(t * 6) % (cells * cells);
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const idx = r * cells + c;
          const active = idx === scanIdx;
          ctx.fillStyle = active ? fg : boxFill;
          ctx.fillRect(gx + c * cs + 1, gy + r * cs + 1, cs - 2, cs - 2);
          ctx.strokeStyle = stroke;
          ctx.strokeRect(gx + c * cs + 1, gy + r * cs + 1, cs - 2, cs - 2);
        }
      }
      ctx.fillStyle = muted;
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("512×512", gx + gs / 2, gy + gs + 18);

      // 2) Vision Encoder box
      const ex = 148, ey = 46, ew = 84, eh = 56;
      ctx.fillStyle = boxFill; ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.roundRect(ex, ey, ew, eh, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fg; ctx.font = "bold 11px monospace";
      ctx.fillText("ViT INT8", ex + ew / 2, ey + 26);
      ctx.fillStyle = muted; ctx.font = "10px monospace";
      ctx.fillText("Patches", ex + ew / 2, ey + 42);

      // 3) Projector / 196 tokens
      const px = 266, py = 46, pw = 76, ph = 56;
      ctx.fillStyle = boxFill; ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fg; ctx.font = "bold 11px monospace";
      ctx.fillText("196 tok", px + pw / 2, py + 26);
      ctx.fillStyle = muted; ctx.font = "10px monospace";
      ctx.fillText("Merger", px + pw / 2, py + 42);

      // 4) Salist Pocket Hybrid LM
      const lx = 374, ly = 36, lw = 72, lh = 76;
      ctx.fillStyle = boxFill; ctx.strokeStyle = fg; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 12); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1;
      ctx.fillStyle = fg; ctx.font = "bold 11px monospace";
      ctx.fillText("Salist", lx + lw / 2, ly + 34);
      ctx.fillStyle = muted; ctx.font = "10px monospace";
      ctx.fillText("2.2B LM", lx + lw / 2, ly + 50);

      // Animated streaming token pulses along paths
      const links = [[gx + gs + 4, 74, ex - 4, 74], [ex + ew + 4, 74, px - 4, 74], [px + pw + 4, 74, lx - 4, 74]];
      links.forEach(function (ln, idx) {
        ctx.strokeStyle = stroke;
        ctx.beginPath(); ctx.moveTo(ln[0], ln[1]); ctx.lineTo(ln[2], ln[3]); ctx.stroke();
        const prog = (t * 0.9 + idx * 0.33) % 1;
        const dotX = ln[0] + (ln[2] - ln[0]) * prog;
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(dotX, ln[1], 3.2, 0, Math.PI * 2); ctx.fill();
      });

      if (!paused) t += 0.018;
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ---------- Animated Benchmark Radar Chart (LFM3 style) ---------- */
  (function initRadar() {
    const svg = document.getElementById("benchRadar");
    const legend = document.getElementById("radarLegend");
    const replay = document.getElementById("radarReplayBtn");
    if (!svg) return;
    const cx = 130, cy = 110, R = 74;
    const axes = [
      { label: "IFEval", vals: [84.55, 70.91, 70.91, 51.82] },
      { label: "Tools", vals: [77.27, 83.64, 89.09, 73.64] },
      { label: "Reason", vals: [40.00, 25.45, 45.45, 34.55] },
      { label: "RAG", vals: [87.27, 88.18, 90.91, 92.73] },
      { label: "Trans", vals: [61.82, 43.64, 63.64, 49.09] },
      { label: "Mastery", vals: [39.09, 31.82, 36.36, 24.55] }
    ];
    const colors = ["var(--fg-primary)", "var(--fg-muted)", "var(--border-strong)", "var(--bg-surface-active)"];
    const names = ["Salist Pocket 2B", "Salist Pocket 0.8B", "Ferdowsi-2B", "Qwen3.5-0.8B-PA"];

    let out = "";
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      const pts = axes.map(function (_, i) {
        const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        return (cx + Math.cos(a) * R * f).toFixed(1) + "," + (cy + Math.sin(a) * R * f).toFixed(1);
      }).join(" ");
      out += '<polygon class="radar-grid" points="' + pts + '"/>';
    });
    axes.forEach(function (ax, i) {
      const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
      const x2 = cx + Math.cos(a) * R, y2 = cy + Math.sin(a) * R;
      const lx = cx + Math.cos(a) * (R + 18), ly = cy + Math.sin(a) * (R + 14) + 3;
      out += '<line class="radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
      out += '<text class="radar-lbl" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle">' + ax.label + "</text>";
    });
    [3, 2, 1, 0].forEach(function (mIdx) {
      const pts = axes.map(function (ax, i) {
        const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        const r = R * (ax.vals[mIdx] / 100);
        return (cx + Math.cos(a) * r).toFixed(1) + "," + (cy + Math.sin(a) * r).toFixed(1);
      }).join(" ");
      const cls = mIdx === 0 ? "radar-poly us" : "radar-poly";
      out += '<polygon class="' + cls + '" pathLength="1" stroke="' + colors[mIdx] + '" fill="' + colors[mIdx] + '" points="' + pts + '"/>';
    });
    svg.innerHTML = out;
    function renderPolys(progress) {
      const ease = 1 - Math.pow(1 - progress, 3);
      const polys = svg.querySelectorAll(".radar-poly");
      [3, 2, 1, 0].forEach(function (mIdx, idx) {
        const pts = axes.map(function (ax, i) {
          const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
          const r = R * (ax.vals[mIdx] / 100) * ease;
          return (cx + Math.cos(a) * r).toFixed(1) + "," + (cy + Math.sin(a) * r).toFixed(1);
        }).join(" ");
        if (polys[idx]) polys[idx].setAttribute("points", pts);
      });
    }
    let radarRaf = null;
    function playRadar() {
      if (radarRaf) cancelAnimationFrame(radarRaf);
      const start = performance.now();
      const dur = 750;
      function step(now) {
        const p = Math.min(1, (now - start) / dur);
        renderPolys(p);
        if (p < 1) radarRaf = requestAnimationFrame(step);
      }
      renderPolys(0);
      radarRaf = requestAnimationFrame(step);
    }
    if (legend) {
      const swatchColors = ["var(--fg-primary)", "var(--fg-muted)", "var(--border-strong)", "var(--bg-surface-active)"];
      legend.innerHTML = names.map(function (n, i) {
        return '<span><i style="background:' + swatchColors[i] + '"></i>' + n + "</span>";
      }).join("");
    }
    if (replay) replay.addEventListener("click", playRadar);
  })();

  document.querySelectorAll(".arch-panel .two-col > .solid-card:first-child .card-top").forEach(function (head) {
    head.addEventListener("click", function () {
      if (window.innerWidth > 900) return;
      const card = head.closest(".solid-card");
      if (card) card.classList.toggle("arch-desc-open");
    });
  });

  document.querySelectorAll("[data-placeholder]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const name = link.getAttribute("data-placeholder");
      toast(root.lang === "fa" ? "لینک «" + name + "» هنوز اضافه نشده است." : name + " link not set yet.", "info");
    });
  });
})();
