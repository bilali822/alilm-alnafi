const SITE_CONFIG = {
  channelUrl: "https://whatsapp.com/channel/0029VbEMy1R7NoZw2ELq6Z37",
  groupUrl: "https://chat.whatsapp.com/EhA7uthN4Xp0moU6m5Fyl8",
  siteUrl: "https://alilm-alnafi.bilalimhmd363.workers.dev/", // غيّره لدومينك عند النشر ليعمل OG وروابط المشاركة
  contactPhone: "96181274729", // اكتب رقمك بصيغة دولية بدون + مثل 961xxxxxxxx ليصلك الاقتراح مباشرة، أو اتركه فارغاً
  contactEmail: "bilalimhmd363@gmail.com",
  stats: {
    showSubscribers: false, // اجعلها true إذا أردت إظهار رقم المشتركين
    subscribersCount: 1000
  }
};

const DAILY_ITEMS = [
  { type: "آية", text: "﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾", source: "سورة طه — الآية 114" },
  { type: "حديث", text: "«مَن سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ»", source: "رواه مسلم" },
  { type: "آية", text: "﴿إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ﴾", source: "سورة فاطر — الآية 28" },
  { type: "حديث", text: "«مَن يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ»", source: "متفق عليه — البخاري ومسلم" },
  { type: "آية", text: "﴿فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ﴾", source: "سورة البقرة — الآية 152" },
  { type: "حديث", text: "«الكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ»", source: "متفق عليه — البخاري ومسلم" },
  { type: "آية", text: "﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾", source: "سورة المائدة — الآية 2" },
  { type: "حديث", text: "«مَن دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ»", source: "رواه مسلم" },
  { type: "آية", text: "﴿وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ﴾", source: "سورة العصر — الآيات 1-2" },
  { type: "حديث", text: "«بَلِّغُوا عَنِّي وَلَوْ آيَةً»", source: "رواه البخاري" }
];

const ADHKAR = {
  morning: [
    { text: "﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾ (آية الكرسي)", count: "مرة واحدة — سورة البقرة: 255" },
    { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ... (سيد الاستغفار)", count: "مرة واحدة — رواه البخاري" },
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", count: "مرة واحدة — رواه مسلم" },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", count: "3 مرات — رواه أبو داود والترمذي" },
    { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا", count: "3 مرات — رواه أبو داود" }
  ],
  evening: [
    { text: "﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾ (آية الكرسي)", count: "مرة واحدة — سورة البقرة: 255" },
    { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ... (سيد الاستغفار)", count: "مرة واحدة — رواه البخاري" },
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", count: "مرة واحدة — رواه مسلم" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", count: "3 مرات — رواه مسلم" },
    { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", count: "3 مرات — رواه أبو داود والترمذي" }
  ]
};

const TASBIH_PHRASES = [
  { text: "سُبْحَانَ اللَّهِ", target: 33 },
  { text: "الْحَمْدُ لِلَّهِ", target: 33 },
  { text: "اللَّهُ أَكْبَرُ", target: 33 },
  { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", target: 100 }
];

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => el.classList.remove("show"), 2200);
}

function initTheme() {
  const saved = localStorage.getItem("alilm_theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  if (btn) {
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", cur);
      localStorage.setItem("alilm_theme", cur);
      btn.textContent = cur === "dark" ? "☀️" : "🌙";
    });
  }
}

function initDaily() {
  const wrap = document.getElementById("dailyCard");
  if (!wrap) return;
  const start = new Date(new Date().getFullYear(), 0, 0);
  const dayOfYear = Math.floor((new Date() - start) / 86400000);
  let idx = dayOfYear % DAILY_ITEMS.length;

  function render(i) {
    const item = DAILY_ITEMS[(i + DAILY_ITEMS.length) % DAILY_ITEMS.length];
    wrap.querySelector(".daily-type").textContent = item.type === "آية" ? "✨ آية اليوم" : "📜 حديث اليوم";
    wrap.querySelector(".daily-text").textContent = item.text;
    wrap.querySelector(".daily-source").textContent = item.source;
    wrap.dataset.currentText = `${item.text}\n(${item.source}) — قناة العلم النافع`;
    window.__currentDaily = item;
  }
  render(idx);

  const nextBtn = document.getElementById("nextDaily");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      idx = (idx + 1) % DAILY_ITEMS.length;
      render(idx);
    });
  }
  const copyBtn = document.getElementById("copyDaily");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(wrap.dataset.currentText);
        toast("تم نسخ النص");
      } catch {
        toast("تعذّر النسخ");
      }
    });
  }
}

function initAdhkar() {
  const list = document.getElementById("adhkarList");
  if (!list) return;
  const tabs = document.querySelectorAll(".tab[data-adhkar]");
  function render(key) {
    list.innerHTML = ADHKAR[key].map(item => `
      <div class="dhikr-item">
        <div class="dhikr-text">${item.text}</div>
        <div class="dhikr-count">${item.count}</div>
      </div>
    `).join("");
  }
  tabs.forEach(t => {
    t.addEventListener("click", () => {
      tabs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      render(t.dataset.adhkar);
    });
  });
  render("morning");
}

function initTasbih() {
  const phraseEl = document.getElementById("tasbihPhrase");
  if (!phraseEl) return;
  const countEl = document.getElementById("tasbihCount");
  const targetEl = document.getElementById("tasbihTarget");
  const tapBtn = document.getElementById("tasbihTap");
  const resetBtn = document.getElementById("tasbihReset");
  const nextBtn = document.getElementById("tasbihNext");

  let phraseIdx = Number(localStorage.getItem("alilm_tasbih_idx") || 0) % TASBIH_PHRASES.length;
  let count = Number(localStorage.getItem("alilm_tasbih_count_" + phraseIdx) || 0);

  function render() {
    const p = TASBIH_PHRASES[phraseIdx];
    phraseEl.textContent = p.text;
    countEl.textContent = count;
    targetEl.textContent = `الهدف: ${p.target} — المتبقي: ${Math.max(0, p.target - count)}`;
  }
  function save() {
    localStorage.setItem("alilm_tasbih_idx", phraseIdx);
    localStorage.setItem("alilm_tasbih_count_" + phraseIdx, count);
  }
  tapBtn.addEventListener("click", () => {
    const p = TASBIH_PHRASES[phraseIdx];
    count = count >= p.target ? 0 : count + 1;
    if (navigator.vibrate) navigator.vibrate(count === p.target ? [40, 60, 40] : 12);
    save();
    render();
    if (count === p.target) toast("أتممت العدد، تقبّل الله");
  });
  resetBtn.addEventListener("click", () => {
    count = 0; save(); render(); toast("تم التصفير");
  });
  nextBtn.addEventListener("click", () => {
    phraseIdx = (phraseIdx + 1) % TASBIH_PHRASES.length;
    count = Number(localStorage.getItem("alilm_tasbih_count_" + phraseIdx) || 0);
    save(); render();
  });
  render();
}

function initFAQ() {
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      item.classList.toggle("open");
    });
  });
}

function initModals() {
  document.querySelectorAll("[data-open-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openModal;
      document.getElementById(id)?.classList.add("open");
    });
  });
  document.querySelectorAll(".modal-close, .modal-backdrop").forEach(el => {
    el.addEventListener("click", e => {
      if (e.target === el || el.classList.contains("modal-close")) {
        document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
      }
    });
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
  });
}

async function shareSite() {
  const url = SITE_CONFIG.siteUrl || location.href;
  const text = `العلم النافع — قناة ومجموعة إسلامية لنشر العلم النافع والتذكير بالخير\n${url}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "العلم النافع", text, url });
      return;
    } catch {}
  }
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
}

function initShare() {
  const shareBtn = document.getElementById("shareBtn");
  if (shareBtn) shareBtn.addEventListener("click", shareSite);
  const waShare = document.getElementById("waShareBtn");
  if (waShare) {
    waShare.addEventListener("click", () => {
      const url = SITE_CONFIG.siteUrl || location.href;
      const text = `العلم النافع — قناة ومجموعة إسلامية لنشر العلم النافع\n${url}`;
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
    });
  }
  const copyLink = document.getElementById("copyLinkBtn");
  if (copyLink) {
    copyLink.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.siteUrl || location.href);
        toast("تم نسخ رابط الموقع");
      } catch { toast("تعذّر النسخ"); }
    });
  }
}

function initContact() {
  const waBtn = document.getElementById("contactWhatsApp");
  const msg = "السلام عليكم، أود إرسال اقتراح أو تصحيح لقناة العلم النافع: ";
  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const phone = (SITE_CONFIG.contactPhone || "").replace(/[^\d]/g, "");
      const url = phone
        ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`
        : SITE_CONFIG.groupUrl;
      window.open(url, "_blank");
    });
  }
  const emailBtn = document.getElementById("contactEmail");
  if (emailBtn) {
    emailBtn.setAttribute("href", `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent("اقتراح/تصحيح - العلم النافع")}&body=${encodeURIComponent(msg)}`);
  }
}

function initTrust() {
  const subEl = document.getElementById("subscribersStat");
  if (!subEl) return;
  if (SITE_CONFIG.stats.showSubscribers) {
    subEl.parentElement.style.display = "";
    subEl.textContent = "+" + SITE_CONFIG.stats.subscribersCount;
  }
}

let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById("installBtn");
  if (btn) btn.style.display = "inline-flex";
});
function initInstall() {
  const btn = document.getElementById("installBtn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      btn.style.display = "none";
    } else {
      toast("افتح قائمة المتصفح واختر: إضافة إلى الشاشة الرئيسية");
    }
  });
}

function initPWA() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initDaily();
  initAdhkar();
  initTasbih();
  initFAQ();
  initModals();
  initShare();
  initContact();
  initTrust();
  initInstall();
  initPWA();
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});

/* ==== FEATURE PACK 2 ==== */
const DUAS = [
  {
    title: "دعاء الهم والحزن",
    text: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.",
    source: "رواه أحمد"
  },
  {
    title: "دعاء الاستخارة",
    text: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّهُ شَرٌّ لِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ.",
    source: "رواه البخاري"
  },
  {
    title: "دعاء الفرج والكرب",
    text: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.",
    source: "متفق عليه — البخاري ومسلم"
  },
  {
    title: "دعاء الهدى والتقى",
    text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.",
    source: "رواه مسلم"
  },
  {
    title: "دعاء العون على الذكر",
    text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.",
    source: "رواه أبو داود"
  },
  {
    title: "دعاء القرآن",
    text: "﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾",
    source: "سورة البقرة — الآية 201"
  },
  {
    title: "دعاء شرح الصدر",
    text: "﴿رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي﴾",
    source: "سورة طه — الآيات 25-28"
  },
  {
    title: "دعاء الثبات",
    text: "﴿رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ﴾",
    source: "سورة آل عمران — الآية 8"
  },
  {
    title: "دعاء الاستغفار",
    text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ.",
    source: "رواه أبو داود والترمذي"
  },
  {
    title: "دعاء الرزق",
    text: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.",
    source: "رواه الترمذي"
  }
];

function localDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function initHijriReminders() {
  const dateEl = document.getElementById("hijriDate");
  const remEl = document.getElementById("hijriReminders");
  if (!dateEl || !remEl) return;
  let hijriStr = "";
  let hijriDay = null;
  try {
    const fmt = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" });
    hijriStr = fmt.format(new Date());
    const parts = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { day: "numeric" }).formatToParts(new Date());
    const dayPart = parts.find(p => p.type === "day");
    if (dayPart) hijriDay = Number(dayPart.value.replace(/[^\d]/g, ""));
  } catch (e) {}
  if (!hijriStr) {
    try { hijriStr = new Intl.DateTimeFormat("ar-SA", { dateStyle: "full" }).format(new Date()); }
    catch (e) { hijriStr = new Date().toLocaleDateString("ar-SA"); }
  }
  dateEl.textContent = hijriStr || "التاريخ الهجري";
  const reminders = [];
  const now = new Date();
  const wd = now.getDay();
  if (hijriDay === 13 || hijriDay === 14 || hijriDay === 15) {
    reminders.push({ ok: true, text: `اليوم ${hijriDay} من الشهر الهجري — من الأيام البيض، يُستحب الصيام.` });
  } else if (hijriDay === 12) {
    reminders.push({ ok: false, text: "غداً بداية الأيام البيض (13-15) — يُستحب صيامها." });
  }
  if (wd === 1) reminders.push({ ok: true, text: "اليوم الاثنين — يُستحب صيامه." });
  else if (wd === 0) reminders.push({ ok: false, text: "غداً الاثنين — يُستحب صيامه." });
  if (wd === 4) reminders.push({ ok: true, text: "اليوم الخميس — يُستحب صيامه." });
  else if (wd === 3) reminders.push({ ok: false, text: "غداً الخميس — يُستحب صيامه." });
  if (!reminders.length) reminders.push({ ok: false, text: "لا تنبيه خاص اليوم؛ واصل وردك وذكرك." });
  remEl.innerHTML = reminders.map(r => `<div class="reminder-pill ${r.ok ? "ok" : ""}">${r.ok ? "✅" : "ℹ️"} <span>${r.text}</span></div>`).join("");
}

function initQuranWard() {
  const todayEl = document.getElementById("wardToday");
  if (!todayEl) return;
  const TOTAL = 604;
  const keyToday = "alilm_quran_today_" + localDateKey();
  let target = Number(localStorage.getItem("alilm_quran_target") || 4);
  let today = Number(localStorage.getItem(keyToday) || 0);
  let total = Number(localStorage.getItem("alilm_quran_total") || 0);
  const targetInput = document.getElementById("wardTargetInput");
  const targetEl = document.getElementById("wardTarget");
  const totalEl = document.getElementById("wardTotal");
  const todayBar = document.getElementById("wardTodayBar");
  const totalBar = document.getElementById("wardTotalBar");
  const hint = document.getElementById("wardHint");
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function save() {
    localStorage.setItem("alilm_quran_target", target);
    localStorage.setItem(keyToday, today);
    localStorage.setItem("alilm_quran_total", total);
  }
  function render() {
    targetEl.textContent = target;
    todayEl.textContent = today;
    totalEl.textContent = total;
    const todayPct = target > 0 ? Math.min(100, (today / target) * 100) : 0;
    const totalPct = Math.min(100, (total / TOTAL) * 100);
    todayBar.style.width = todayPct + "%";
    totalBar.style.width = totalPct + "%";
    if (hint) hint.textContent = total >= TOTAL ? "ما شاء الله، أتممت الختمة! تقبّل الله." : `متبقٍ للختمة: ${Math.max(0, TOTAL - total)} صفحة`;
    if (targetInput) targetInput.value = target;
  }
  if (targetInput) {
    targetInput.addEventListener("change", () => {
      target = clamp(Number(targetInput.value) || 1, 1, TOTAL);
      save(); render();
    });
  }
  document.getElementById("wardPlus")?.addEventListener("click", () => { today = clamp(today + 1, 0, TOTAL); save(); render(); });
  document.getElementById("wardMinus")?.addEventListener("click", () => { today = clamp(today - 1, 0, TOTAL); save(); render(); });
  document.getElementById("wardResetToday")?.addEventListener("click", () => { today = 0; save(); render(); toast("تم تصفير ورد اليوم"); });
  document.getElementById("wardAddRead")?.addEventListener("click", () => {
    if (today <= 0) { toast("أضف صفحات ورد اليوم أولاً"); return; }
    total = clamp(total + today, 0, TOTAL);
    today = 0;
    save(); render(); toast("تمت إضافة ورد اليوم إلى الختمة");
  });
  document.getElementById("wardResetTotal")?.addEventListener("click", () => { total = 0; today = 0; save(); render(); toast("تم بدء ختمة جديدة"); });
  render();
}

function initDuas() {
  const grid = document.getElementById("duasGrid");
  if (!grid) return;
  grid.innerHTML = DUAS.map((d, i) => `
    <article class="dua-card">
      <div class="dua-title">${d.title}</div>
      <div class="dua-text">${d.text}</div>
      <div class="dua-source">${d.source}</div>
      <div class="dua-actions">
        <button class="btn btn-outline btn-small copy-dua" type="button" data-index="${i}">نسخ الدعاء</button>
      </div>
    </article>
  `).join("");
  grid.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy-dua");
    if (!btn) return;
    const d = DUAS[Number(btn.dataset.index)];
    if (!d) return;
    try {
      await navigator.clipboard.writeText(`${d.text}\n(${d.source}) — العلم النافع`);
      toast("تم نسخ الدعاء");
    } catch (err) {
      toast("تعذّر النسخ");
    }
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawBook(ctx, cx, cy, s) {
  const w = s, h = s * 0.55;
  ctx.save();
  ctx.strokeStyle = "#4A2511";
  ctx.lineWidth = 6;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.fillStyle = "#F7EFE4";
  ctx.beginPath();
  ctx.moveTo(cx, cy - 10);
  ctx.quadraticCurveTo(cx - w * 0.35, cy - h * 0.35, cx - w * 0.5, cy - h * 0.1);
  ctx.lineTo(cx - w * 0.5, cy + h * 0.65);
  ctx.quadraticCurveTo(cx - w * 0.3, cy + h * 0.45, cx, cy + h * 0.7);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy - 10);
  ctx.quadraticCurveTo(cx + w * 0.35, cy - h * 0.35, cx + w * 0.5, cy - h * 0.1);
  ctx.lineTo(cx + w * 0.5, cy + h * 0.65);
  ctx.quadraticCurveTo(cx + w * 0.3, cy + h * 0.45, cx, cy + h * 0.7);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy - 10);
  ctx.lineTo(cx, cy + h * 0.7);
  ctx.stroke();
  ctx.lineWidth = 3;
  for (let i = 1; i <= 3; i++) {
    const yy = cy + i * 16;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.42, yy);
    ctx.quadraticCurveTo(cx - w * 0.25, yy - 8, cx - w * 0.08, yy + 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + w * 0.42, yy);
    ctx.quadraticCurveTo(cx + w * 0.25, yy - 8, cx + w * 0.08, yy + 6);
    ctx.stroke();
  }
  ctx.restore();
}

async function downloadDailyCard() {
  const item = window.__currentDaily;
  if (!item) { toast("لا يوجد تذكير للتحميل"); return; }
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
  const W = 1080, H = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#EDE2D2";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#C25914";
  ctx.lineWidth = 10;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = "#4A2511";
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, W - 108, H - 108);
  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  drawBook(ctx, W / 2, 155, 130);
  ctx.fillStyle = "#4A2511";
  ctx.font = "700 64px Amiri, serif";
  ctx.fillText("العلمُ النافع", W / 2, 270);
  const typeLabel = item.type === "آية" ? "آية" : "حديث";
  ctx.font = "700 28px Cairo, sans-serif";
  const bw = ctx.measureText(typeLabel).width + 56;
  const bx = W / 2 - bw / 2;
  const by = 310;
  ctx.fillStyle = "#F3D9BF";
  roundRect(ctx, bx, by, bw, 48, 24);
  ctx.fill();
  ctx.fillStyle = "#8F420D";
  ctx.fillText(typeLabel, W / 2, by + 25);
  const maxWidth = 840;
  let fontSize = 58, lineHeight = 88;
  ctx.font = `700 ${fontSize}px Amiri, serif`;
  let lines = wrapCanvasText(ctx, item.text, maxWidth);
  if (lines.length * lineHeight > 360) {
    fontSize = 46; lineHeight = 72;
    ctx.font = `700 ${fontSize}px Amiri, serif`;
    lines = wrapCanvasText(ctx, item.text, maxWidth);
  }
  if (lines.length * lineHeight > 400) {
    fontSize = 38; lineHeight = 60;
    ctx.font = `700 ${fontSize}px Amiri, serif`;
    lines = wrapCanvasText(ctx, item.text, maxWidth);
  }
  const startY = 430;
  ctx.fillStyle = "#4A2511";
  lines.forEach((ln, i) => ctx.fillText(ln, W / 2, startY + i * lineHeight));
  let y = startY + lines.length * lineHeight + 28;
  ctx.font = "600 30px Cairo, sans-serif";
  ctx.fillStyle = "#6B3A1E";
  ctx.fillText(item.source || "", W / 2, y);
  ctx.font = "700 30px Cairo, sans-serif";
  ctx.fillStyle = "#C25914";
  ctx.fillText("قناة العلم النافع على واتساب", W / 2, H - 160);
  ctx.font = "600 24px Cairo, sans-serif";
  ctx.fillStyle = "#4A2511";
  ctx.fillText(SITE_CONFIG.channelUrl.replace("https://", ""), W / 2, H - 112);
  canvas.toBlob(blob => {
    if (!blob) { toast("تعذّر إنشاء الصورة"); return; }
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = "تذكير-العلم-النافع.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast("تم تحميل بطاقة التذكير");
  }, "image/png");
}

function notifySupported() { return "Notification" in window; }

async function showLocalNotification(title, body) {
  if (!notifySupported() || Notification.permission !== "granted") return;
  const opts = { body, icon: "icon-192.png", badge: "icon-192.png", dir: "rtl", lang: "ar", tag: "alilm-reminder" };
  try {
    if ("serviceWorker" in navigator) {
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise(resolve => setTimeout(() => resolve(null), 700))
      ]);
      if (reg && reg.showNotification) { await reg.showNotification(title, opts); return; }
    }
  } catch (e) {}
  try { new Notification(title, opts); } catch (e) {}
}

let notifyTimer = null;
function startNotifyLoop() {
  if (notifyTimer) clearInterval(notifyTimer);
  const check = () => {
    if (localStorage.getItem("alilm_notify_enabled") !== "1") return;
    if (!notifySupported() || Notification.permission !== "granted") return;
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const today = localDateKey(now);
    const schedule = [
      { key: "morning", time: 7 * 60, title: "أذكار الصباح", body: "حان وقت أذكار الصباح — ﴿فَاذْكُرُونِي أَذْكُرْكُمْ﴾" },
      { key: "daily", time: 10 * 60, title: "تذكير اليوم", body: "لا تنسَ وردك اليومي من القرآن والذكر." },
      { key: "evening", time: 18 * 60, title: "أذكار المساء", body: "حان وقت أذكار المساء — تقبّل الله طاعتك." }
    ];
    for (const s of schedule) {
      const sentKey = `alilm_notify_sent_${s.key}_${today}`;
      if (minutes >= s.time && !localStorage.getItem(sentKey)) {
        localStorage.setItem(sentKey, "1");
        showLocalNotification(`العلم النافع — ${s.title}`, s.body);
      }
    }
  };
  check();
  notifyTimer = setInterval(check, 30000);
}

function initNotifications() {
  const btn = document.getElementById("notifyBtn");
  if (!btn) return;
  function enabled() {
    return localStorage.getItem("alilm_notify_enabled") === "1" && notifySupported() && Notification.permission === "granted";
  }
  function updateBtn() {
    if (!notifySupported()) {
      btn.textContent = "🔕";
      btn.title = "الإشعارات غير مدعومة";
      btn.classList.remove("active");
      return;
    }
    const on = enabled();
    btn.textContent = on ? "🔔" : "🔕";
    btn.classList.toggle("active", on);
    btn.title = on ? "الإشعارات مفعّلة — اضغط للإيقاف" : "تفعيل إشعارات التذكير";
  }
  async function requestPermission() {
    if (!notifySupported()) return "unsupported";
    if (Notification.permission === "granted") return "granted";
    if (Notification.permission === "denied") return "denied";
    return await new Promise(resolve => {
      try {
        const p = Notification.requestPermission(resolve);
        if (p && p.then) p.then(resolve);
      } catch (e) { resolve("denied"); }
    });
  }
  btn.addEventListener("click", async () => {
    if (enabled()) {
      localStorage.setItem("alilm_notify_enabled", "0");
      toast("تم إيقاف إشعارات التذكير");
      updateBtn();
      return;
    }
    const perm = await requestPermission();
    if (perm === "granted") {
      localStorage.setItem("alilm_notify_enabled", "1");
      toast("تم تفعيل إشعارات التذكير");
      updateBtn();
      startNotifyLoop();
      showLocalNotification("العلم النافع", "تم تفعيل إشعارات التذكير بنجاح.");
    } else if (perm === "unsupported") {
      toast("الإشعارات غير مدعومة في هذا المتصفح");
    } else {
      toast("لم يتم السماح بالإشعارات");
    }
    updateBtn();
  });
  updateBtn();
  if (enabled()) startNotifyLoop();
}

function initFeaturePack2() {
  initHijriReminders();
  initQuranWard();
  initDuas();
  initNotifications();
  const dl = document.getElementById("downloadDaily");
  if (dl && !dl.dataset.bound) {
    dl.dataset.bound = "1";
    dl.addEventListener("click", downloadDailyCard);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFeaturePack2);
} else {
  initFeaturePack2();
}

/* ==== SUGGEST FORM ==== */
function initSuggest() {
  const form = document.getElementById("suggestForm");
  if (!form) return;
  const nameEl = document.getElementById("suggestName");
  const typeEl = document.getElementById("suggestType");
  const sourceEl = document.getElementById("suggestSource");
  const textEl = document.getElementById("suggestText");
  const countEl = document.getElementById("suggestCount");

  function updateCount() {
    if (countEl) countEl.textContent = textEl.value.length;
  }
  textEl.addEventListener("input", updateCount);
  updateCount();

  function buildMessage() {
    const name = (nameEl.value || "").trim() || "عضو كريم";
    const type = typeEl.value;
    const source = (sourceEl.value || "").trim();
    const text = (textEl.value || "").trim();
    if (!text) {
      if (typeof toast === "function") toast("اكتب النص أولاً");
      return null;
    }
    let msg = "📌 نوع المشاركة: " + type + "\n";
    msg += "من: " + name + "\n";
    msg += "────────────\n\n";
    msg += text + "\n";
    if (source) msg += "\n📚 المصدر: " + source + "\n";
    msg += "\n— أُرسل عبر موقع العلم النافع";
    return msg;
  }

  const waBtn = document.getElementById("suggestWhatsApp");
  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const msg = buildMessage();
      if (!msg) return;
      const phone = (SITE_CONFIG.contactPhone || "").replace(/[^\d]/g, "");
      const url = phone
        ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg)
        : SITE_CONFIG.groupUrl;
      window.open(url, "_blank");
      if (typeof toast === "function") toast("أكمل الإرسال من واتساب");
    });
  }

  const copyBtn = document.getElementById("suggestCopy");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const msg = buildMessage();
      if (!msg) return;
      try {
        await navigator.clipboard.writeText(msg);
        if (typeof toast === "function") toast("تم نسخ النص");
      } catch (e) {
        if (typeof toast === "function") toast("تعذّر النسخ");
      }
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = buildMessage();
    if (!msg) return;
    const email = SITE_CONFIG.contactEmail;
    const subject = "مشاركة من موقع العلم النافع — " + typeEl.value;
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(msg);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSuggest);
} else {
  initSuggest();
}
