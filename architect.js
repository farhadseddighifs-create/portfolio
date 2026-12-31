// Language switch for the portfolio (EN / FA). Default: English.
const STRINGS = {
   en: {
      pageTitle: "H & S — Architect",
      ownerName: "Hooman Seddighi",
      brandName: "HOOMAN",
       brandSub: "Architecture",
      navProfile: "Profile", navWorks: "Selected Works", navApproach: "Approach", navContact: "Contact",
      heroEyebrow: "Architecture & Interior Design",
      heroTitle: "Exploring Everyday Life",
      heroLede: "The design process begins with a close reading of daily life. By examining how light moves through a space, how people move through it, and where they pause and rest, we work toward spaces that go beyond function and align with human needs.",
      profileTitle: "Profile",
      profileSupplementTitle: "Additional information",
      profilePending: "Experience and language details are provisional.",
      profileExperienceTitle: "Experience and responsibilities",
      profileRole1: "Senior Architect · Khat-o-Faza Studio",
      profileDates1: "2022–present",
      profileDuty1: "Coordinating design and construction documentation, reviewing drawings, and addressing site queries.",
      profileRole2: "Architect · Aban Architecture Office",
      profileDates2: "2018–2022",
      profileDuty2: "Design development, 3D modelling, and client presentations.",
      profileLanguagesTitle: "Languages",
      profileLanguages: "Persian: native · English: professional (C1)",
      profileEducationTitle: "Education",
      profileDegree1: "Bachelor’s in Architecture",
      profileUniversity1: "Ferdowsi University of Mashhad",
      profileDegree2: "Master’s in Interior Design",
      profileUniversity2: "Islamic Azad University, Mashhad Branch",
      profileCvTitle: "Printable CVs",
      profileCvFa: "Persian CV",
      profileCvEn: "English CV",
      profileP1: "Architect and interior designer with a Master’s degree in Interior Design. My work sits in the space between idea and execution: from the first reading of a site, through the development of the design, the preparation of construction drawings, and time spent on site.",
      profileP2: "To me, architecture is a profession in which imagination must be translated into precise, buildable decisions: how spaces connect to one another, which materials are chosen, and how components meet and sit together. It is this attention to detail that produces spaces which feel calm, coherent and enduring to the people who live in them.",
      profileP3: "On the technical side, I work with a full set of design and modelling software—Revit, 3ds Max, Rhino, AutoCAD and SketchUp, alongside rendering tools—and I treat drawings and digital models not simply as drafting tools but as a shared language for conversation with clients and project teams: a language that makes the differences between options clear before construction begins, and makes decisions dependable.",
      profileP4: "Supervising projects has taught me that a design is only acceptable if it also works properly in reality: buildable, maintainable, and faithful to the original idea. That outlook, together with my interest in working alongside teams and clients who care deeply about the quality of space, is what drives my professional path.",
      worksTitle: "Selected Works",
      p1Title: "Courtyard House", p1Type: "Residential · Concept to construction documents",
      p1Text: "A single-storey house organised around a shaded courtyard. Openings are sized to the prevailing winds and the sun path, giving cross ventilation without mechanical cooling.",
      p2Title: "Neighbourhood Café Interior", p2Type: "Hospitality · Interior architecture",
      p2Text: "A compact café where the counter, seating and daylight zones are arranged to shorten service paths and keep the room calm at peak hours.",
      p3Title: "Digital Project Tools", p3Type: "Software · Coordination and presentation",
      p3Text: "Web applications for menu, order and project records, built with clear data structures and role-based access, so design teams can track decisions in one place.",
      approachTitle: "Approach",
      s1Title: "Understand the site and the brief", s1Text: "Design begins with a close look at the site, its daylight and access, and how people will use the space. Conversations with the client help clarify what needs to change and what is worth keeping.",
      s2Title: "Compare design options", s2Text: "Plans, sketches, and models make it possible to compare alternatives. Testing two positions for a window, for example, shows how each affects daylight, views, and furniture layout.",
      s3Title: "Prepare the design for construction", s3Text: "Construction drawings and details define what is built, at what dimensions and in what materials, and how components come together at their junctions—so that the finished work meets that same expectation on site.",
      contactTitle: "Contact",
      contactText: "If you’re planning a project or looking to collaborate on architecture or interiors, I’d be glad to hear from you. A short email about the project or the kind of collaboration you have in mind is a good place to start.",
      contactEmailLabel: "Email", contactPhoneLabel: "Phone", contactCityLabel: "Based in", contactCity: "Mashhad, Iran",
      footer: "All rights reserved.",
      caseBadge: "Sample project", caseTitle: "Hillside Studio House", caseType: "Residential · Concept, design development, documentation",
      caseText: "The house steps down the slope in three levels. Living spaces open to a south-facing terrace, while a shaded courtyard at the centre draws air through the house in summer. Thermal mass in the walls holds the day's heat, and the timber roof is detailed for a single construction sequence.",
      factArea: "Area", factAreaVal: "180 m²", factYear: "Year", factYearVal: "2025",
      factLoc: "Location", factLocVal: "Northern slope, Tehran", factRole: "Role", factRoleVal: "Lead architect"
   },
   fa: {
      pageTitle: "H & S — Architect",
      ownerName: "هومن صدیقی",
      brandName: "هومن",
       brandSub: "معماری",
      navProfile: "معرفی", navWorks: "آثار برگزیده", navApproach: "رویکرد", navContact: "تماس",
      heroEyebrow: "معماری و طراحی داخلی",
      heroTitle: "کاوش در زیستِ روزمره",
      heroLede: "فرآیند طراحی از شناختِ دقیقِ زندگی روزمره آغاز می‌شود. با واکاویِ پویاییِ نور در فضا، مسیرهای رفت‌وآمد و جای درنگ و آسایش آدمها، فضاهایی شکل می گیرد که فراتر از کارکرد، با نیازهای انسانی هم‌راستاست.",
      profileTitle: "معرفی",
      profileSupplementTitle: "اطلاعات تکمیلی",
      profilePending: "سوابق و سطح زبان فعلاً فرضی‌اند.",
      profileExperienceTitle: "سوابق و مسئولیت‌ها",
      profileRole1: "معمار ارشد · استودیو خط و فضا",
      profileDates1: "از ۱۴۰۱ تا امروز",
      profileDuty1: "هماهنگی طراحی و مدارک اجرایی، بازبینی نقشه‌ها و پاسخ‌گویی به مسائل کارگاه.",
      profileRole2: "معمار · دفتر معماری آبان",
      profileDates2: "۱۳۹۷–۱۴۰۱",
      profileDuty2: "توسعهٔ طرح، مدل‌سازی و ارائه به کارفرما.",
      profileLanguagesTitle: "زبان‌ها",
      profileLanguages: "فارسی: زبان مادری · انگلیسی: حرفه‌ای (C1)",
      profileEducationTitle: "تحصیلات",
      profileDegree1: "کارشناسی معماری",
      profileUniversity1: "دانشگاه فردوسی مشهد",
      profileDegree2: "کارشناسی ارشد طراحی داخلی",
      profileUniversity2: "دانشگاه آزاد اسلامی واحد مشهد",
      profileCvTitle: "رزومهٔ قابل چاپ",
      profileCvFa: "رزومهٔ فارسی",
      profileCvEn: "رزومهٔ انگلیسی",
      profileP1: "معمار و طراح داخلی، دارای مدرک کارشناسی ارشد در رشته طراحی داخلی. حوزه فعالیت من در فضای میان «ایده» و «اجرا» تعریف می‌شود: از نخستین بررسی و درک سایت (محل پروژه) گرفته تا توسعه طرح، تهیه نقشه‌های اجرایی و حضور در کارگاه ساختمانی.",
      profileP2: "از دیدگاه من، معماری حرفه‌ای است که در آن تخیل باید به تصمیماتی دقیق و قابل‌اجرا تبدیل شود؛ تصمیماتی پیرامون نحوه اتصال فضاها به یکدیگر، انتخاب مصالح، و چگونگی تلاقی و قرارگیری اجزا در کنار هم. همین توجه دقیق به جزئیات است که فضاهایی را خلق می‌کند که برای ساکنانش، حسی از آرامش، انسجام و ماندگاری به همراه دارد.",
      profileP3: "در بُعد فنی، من با مجموعه‌ای کامل از نرم‌افزارهای طراحی و مدل‌سازی — شامل Revit، 3ds Max، Rhino، AutoCAD و SketchUp — و همچنین ابزارهای رندرینگ کار می‌کنم. من به نقشه‌ها و مدل‌های دیجیتال نه صرفاً به عنوان ابزاری برای ترسیم، بلکه به چشم زبانی مشترک برای گفتگو با کارفرمایان و تیم‌های پروژه می‌نگرم؛ زبانی که پیش از آغاز ساخت‌وساز، تفاوت میان گزینه‌های مختلف را شفاف می‌سازد و تصمیم‌گیری‌ها را بر پایه‌ای قابل‌اتکا استوار می‌کند.",
      profileP4: "تجربه نظارت بر پروژه‌ها به من آموخته است که یک طرح تنها زمانی قابل‌قبول است که در واقعیت نیز به‌درستی عمل کند: یعنی قابل‌ساخت باشد، نگهداری آن آسان باشد و به ایده اولیه وفادار بماند. این نگرش، در کنار اشتیاق من به همکاری با تیم‌ها و کارفرمایانی که عمیقاً به کیفیت فضا اهمیت می‌دهند، نیروی محرکه مسیر حرفه‌ای من است.",
      worksTitle: "آثار برگزیده",
      p1Title: "خانهٔ حیاط‌دار", p1Type: "مسکونی · از ایده تا نقشه‌های اجرایی",
      p1Text: "خانه‌ای یک‌طبقه که گرد حیاطی سایه‌دار سازمان یافته است. بازشوها بر اساس بادهای غالب و مسیر خورشید اندازه‌گذاری شده‌اند و تهویهٔ طبیعی بدون سرمایش مکانیکی فراهم می‌کنند.",
      p2Title: "طراحی داخلی کافهٔ محله", p2Type: "پذیرایی · معماری داخلی",
      p2Text: "کافه‌ای کوچک که پیشخوان، نشیمن و پهنه‌های نور روز طوری چیده شده‌اند که مسیر خدمت کوتاه شود و فضا در ساعات شلوغ آرام بماند.",
      p3Title: "ابزارهای دیجیتال پروژه", p3Type: "نرم‌افزار · هماهنگی و ارائه",
      p3Text: "برنامه‌های وب برای ثبت منو، سفارش و اطلاعات پروژه، با ساختار داده روشن و دسترسی بر اساس نقش، تا تیم طراحی تصمیم‌ها را در یک جا پیگیری کند.",
      approachTitle: "رویکرد",
      s1Title: "شناخت محل و نیازهای پروژه", s1Text: "طراحی با شناخت شرایط سایت، نور طبیعی، مسیرهای دسترسی و شیوهٔ استفاده از فضا آغاز می‌شود. گفت‌وگو با کارفرما روشن می‌کند چه چیزی باید تغییر کند و چه چیزی ارزش حفظ کردن دارد.",
      s2Title: "مقایسهٔ گزینه‌های طراحی", s2Text: "گزینه‌ها با کمک پلان، اسکیس و مدل با هم مقایسه می‌شوند. برای نمونه، مقایسهٔ دو موقعیت برای یک پنجره نشان می‌دهد که هر انتخاب چه اثری بر نور اتاق، دید به بیرون و چیدمان مبلمان دارد.",
      s3Title: "آماده‌کردن طرح برای اجرا", s3Text: "نقشه‌ها و جزئیات اجرایی مشخص می‌کنند چه چیزی، با چه ابعادی و از چه مصالحی ساخته شود و اجزا در محل اتصال چگونه به هم برسند و در زمان اجرا نیز همان انتظار را برآورده کنند.",
      contactTitle: "تماس",
      contactText: "اگر پروژه‌ای در دست بررسی دارید یا به دنبال همکاری در زمینهٔ معماری و طراحی داخلی هستید، خوشحال می‌شوم درباره‌اش گفت‌وگو کنیم. برای شروع، کافی است در ایمیل چند خط دربارهٔ پروژه یا نوع همکاری مدنظرتان بنویسید.",
      contactEmailLabel: "ایمیل", contactPhoneLabel: "تلفن", contactCityLabel: "محل فعالیت", contactCity: "مشهد، ایران",
      footer: "کلیه حقوق محفوظ است.",
      caseBadge: "پروژهٔ نمونه", caseTitle: "خانهٔ استودیویی بر دامنه", caseType: "مسکونی · مفهوم، توسعهٔ طرح و مستندسازی",
      caseText: "خانه پله‌پله در امتداد شیب زمین و در سه تراز ساخته می‌شود. فضاهای زندگی به تراس جنوبی باز می‌شوند و حیاط سایهٔ مرکزی در تابستان هوا را از میان خانه عبور می‌دهد. جرم حرارتی دیوارها گرمای روز را نگه می‌دارد و سقف چوبی برای یک توالی اجرایی واحد جزئیات شده است.",
      factArea: "مساحت", factAreaVal: "۱۸۰ متر مربع", factYear: "سال", factYearVal: "۱۴۰۴",
      factLoc: "موقعیت", factLocVal: "دامنهٔ شمالی، تهران", factRole: "نقش", factRoleVal: "معمار سرپرست"
   }
};

function setLanguage(lang) {
   const dict = STRINGS[lang];
   if (!dict) return;
   document.documentElement.lang = lang;
   document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
   document.querySelectorAll("[data-i18n]").forEach((el) => {
      const text = dict[el.dataset.i18n];
      if (text !== undefined) el.textContent = text;
   });
   document.querySelectorAll(".lang button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
   });
   localStorage.setItem("portfolioLang", lang);
   if (typeof renderWorks === "function") renderWorks();
}

document.querySelectorAll(".lang button").forEach((btn) => {
   btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage(localStorage.getItem("portfolioLang") || "en");

// Logo click to scroll to very top
const logoLink = document.querySelector(".mark");
if (logoLink) {
   logoLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
   });
}

// Mobile menu toggle
const menuBtn = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("siteNav");
if (menuBtn && siteNav) {
   menuBtn.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open);
   });
   siteNav.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
         siteNav.classList.remove("is-open");
         menuBtn.setAttribute("aria-expanded", "false");
      })
   );
}

// Drawing bays use native details/summary for pointer and keyboard input.
const portfolioPanels = [...document.querySelectorAll("details.portfolio-panel")];
const stickyHeader = document.querySelector(".site-header");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const panelFromHash = (hash) => portfolioPanels.find((panel) => `#${panel.id}` === hash);

function closeOtherPanel(next) {
   const previous = portfolioPanels.find((panel) => panel.open && panel !== next);
   if (!previous) return false;
   previous.open = false;
   return true;
}

function headerHeight() {
   return stickyHeader?.getBoundingClientRect().height ?? 0;
}

function scrollToPanel(panel, behavior) {
   const top = window.scrollY + panel.getBoundingClientRect().top - headerHeight();
   window.scrollTo({ top, behavior });
}

let finishPanelGrowth;

function growPanel(panel) {
   if (reduceMotion.matches || !panel.animate || !CSS.supports("clip-path", "inset(0 round 3px)")) return;

   const heading = panel.querySelector(".panel-heading");
   const content = panel.querySelector(".panel-content");
   const base = panel.getBoundingClientRect();
   const face = heading.getBoundingClientRect();
   const sheet = content.getBoundingClientRect();
   if (!face.width || !sheet.height) return;

   // Grow only the first screenful of long sections; their full layout is already in place.
   const drop = sheet.top - face.top;
   const depth = Math.min(sheet.height, window.innerHeight * .6);
   const layer = document.createElement("div");
   layer.className = "panel-growth";
   layer.setAttribute("aria-hidden", "true");
   layer.inert = true;
   const copy = heading.cloneNode(true);
   const left = face.left - sheet.left;
   const right = sheet.right - face.right;
   Object.assign(layer.style, {
      left: `${sheet.left - base.left}px`, top: `${face.top - base.top}px`,
      width: `${sheet.width}px`, height: `${drop + depth}px`
   });
   Object.assign(copy.style, { left: `${left}px`, width: `${face.width}px`, height: `${face.height}px` });
   layer.append(copy);
   panel.classList.add("is-expanding");
   panel.append(layer);

   const duration = 550;
   const easing = "cubic-bezier(.25, .72, .25, 1)";
   const growth = layer.animate([
      { clipPath: `inset(0 ${right}px ${drop + depth - face.height}px ${left}px round 3px)` },
      { clipPath: `inset(${drop}px 0 0 0 round 0px)` }
   ], { duration, easing, fill: "both" });
   const animations = [growth,
      copy.animate([{ transform: "translateY(0)" }, { transform: `translateY(${drop}px)` }], { duration, easing }),
      copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration * .58, easing: "ease-in", fill: "both" }),
      layer.animate([{ opacity: 1 }, { opacity: 1, offset: .42 }, { opacity: 0 }], { duration, fill: "both" }),
      content.animate([{ opacity: 0 }, { opacity: 0, offset: .28 }, { opacity: 1, offset: .86 }, { opacity: 1 }], { duration })
   ];

   function finish() {
      finishPanelGrowth = undefined;
      growth.onfinish = null;
      animations.forEach((animation) => animation.cancel());
      layer.remove();
      panel.classList.remove("is-expanding");
      content.removeEventListener("focusin", finish);
      content.removeEventListener("pointerdown", finish);
   }
   finishPanelGrowth = finish;
   growth.onfinish = finish;
   content.addEventListener("focusin", finish);
   content.addEventListener("pointerdown", finish);
}

function openPanel(panel, animate = true) {
   if (panel.open) return false;
   finishPanelGrowth?.();
   const switched = closeOtherPanel(panel);
   panel.open = true;
   if (animate) growPanel(panel);
   return switched;
}

window.addEventListener("resize", () => finishPanelGrowth?.());
reduceMotion.addEventListener?.("change", () => finishPanelGrowth?.());
document.querySelectorAll(".lang button").forEach((button) => {
   button.addEventListener("click", () => finishPanelGrowth?.());
});

portfolioPanels.forEach((panel) => {
   const summary = panel.querySelector("summary");
   summary.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      if (panel.open) {
         finishPanelGrowth?.();
         return; // Native summary activation closes it.
      }
      event.preventDefault();
      if (!openPanel(panel)) return;
      requestAnimationFrame(() => {
         if (!panel.open) return;
         const { top, bottom } = summary.getBoundingClientRect();
         if (top < headerHeight() || bottom > window.innerHeight) scrollToPanel(panel, "instant");
      });
   });
});

function waitForIntroComplete(callback) {
   const root = document.documentElement;
   if (!root.classList.contains("intro")) return callback();
   const observer = new MutationObserver(() => {
      if (root.classList.contains("intro")) return;
      observer.disconnect();
      callback();
   });
   observer.observe(root, { attributes: true, attributeFilter: ["class"] });
}

function openFromLink(panel, focusHeading = false) {
   waitForIntroComplete(() => {
      openPanel(panel, focusHeading);
      if (focusHeading) panel.querySelector("summary").focus({ preventScroll: true });
      scrollToPanel(panel, focusHeading && !reduceMotion.matches ? "smooth" : "instant");
   });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
   const panel = panelFromHash(link.getAttribute("href"));
   if (!panel) return;
   link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openFromLink(panel, true);
   });
});

function openHashPanel() {
   const panel = panelFromHash(location.hash);
   if (panel) openFromLink(panel);
}
window.addEventListener("pageshow", openHashPanel);
window.addEventListener("hashchange", openHashPanel);
