// Language switch for the portfolio (EN / FA). Default: English.
const STRINGS = {
   en: {
      pageTitle: "H & S — Architect",
      ownerName: "Hooman Seddighi",
      brandName: "HOOMAN",
       brandSub: "Architecture",
      navProfile: "Profile", navWorks: "Selected Works", navApproach: "Approach", navContact: "Contact",
      heroEyebrow: "Architecture & Interior Design",
      heroTitle: "Design grounded in the study of people and their environment",
      heroLede: "Our design process begins with a close look at everyday life. How does light shift through a space? How do residents move through it, and where do they come together or find a quiet moment? These questions are at the heart of every project and help us create spaces that work well and respond to people’s needs.",
      profileTitle: "Profile",
      profileP1: "I work across architecture and interiors, from early concepts through design development and construction drawings. I’m especially interested in the point where an idea becomes a set of practical decisions: how spaces connect, which materials to use, and how elements fit together.",
      profileP2: "Drawings and digital models help clients and project teams compare options and make informed decisions before construction begins.",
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
      s3Title: "Prepare the design for construction", s3Text: "Construction drawings and details show the team what to build, which dimensions and materials to use, and how elements meet.",
      contactTitle: "Contact",
      contactText: "If you’re planning a project or looking to collaborate on architecture or interiors, I’d be glad to hear from you. A short email about the project or the kind of collaboration you have in mind is a good place to start.",
      contactEmailLabel: "Email", contactPhoneLabel: "Phone", contactCityLabel: "Based in", contactCity: "Mashhad",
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
      heroTitle: "طراحی بر پایهٔ کاوشگریِ زیست‌محیطی و انسانی",
      heroLede: "فرآیند طراحی ما از شناختِ دقیقِ زیستِ روزمره آغاز می‌شود. ما با واکاویِ پویاییِ نور در فضا، مسیرهای رفت‌وآمدِ ساکنان و نقاطِ پیوند و آرامش، به دنبال خلق فضاهایی هستیم که علاوه بر کارکرد، با نیازهای انسانی هم‌راستا باشند. این پرسش‌ها، هستهٔ مرکزیِ هر پروژهٔ ما را می‌سازند.",
      profileTitle: "معرفی",
      profileP1: "در زمینهٔ معماری و طراحی داخلی کار می‌کنم؛ از شکل‌گیری ایدهٔ اولیه تا توسعهٔ طرح و تهیهٔ نقشه‌ها و جزئیات اجرایی. بخش مورد علاقه‌ام جایی است که ایده به تصمیم‌های مشخص تبدیل می‌شود: فضاها چطور به هم راه پیدا کنند، چه مصالحی به کار برود و اجزا چطور به هم متصل شوند.",
      profileP2: "نقشه‌ها و مدل‌های دیجیتال به کارفرما و تیم پروژه کمک می‌کنند تفاوت گزینه‌ها را ببینند و پیش از اجرا دربارهٔ طرح و جزئیات آن تصمیم بگیرند.",
      worksTitle: "آثار برگزیده",
      p1Title: "خانهٔ حیاط‌دار", p1Type: "مسکونی · از ایده تا نقشه‌های اجرایی",
      p1Text: "خانه‌ای یک‌طبقه که گرد حیاطی سایه‌دار سازمان یافته است. بازشوها بر اساس بادهای غالب و مسیر خورشید اندازه‌گذاری شده‌اند و تهویهٔ طبیعی بدون سرمایش مکانیکی فراهم می‌کنند.",
      p2Title: "طراحی داخلی کافهٔ محله", p2Type: "پذیرایی · معماری داخلی",
      p2Text: "کافه‌ای کوچک که پیشخوان، نشیمن و پهنه‌های نور روز طوری چیده شده‌اند که مسیر خدمت کوتاه شود و فضا در ساعات شلوغ آرام بماند.",
      p3Title: "ابزارهای دیجیتال پروژه", p3Type: "نرم‌افزار · هماهنگی و ارائه",
      p3Text: "برنامه‌های وب برای ثبت منو، سفارش و اطلاعات پروژه، با ساختار داده روشن و دسترسی بر اساس نقش، تا تیم طراحی تصمیم‌ها را در یک جا پیگیری کند.",
      approachTitle: "رویکرد",
      s1Title: "شناخت محل و نیازهای پروژه", s1Text: "طراحی با شناخت شرایط محل، نور طبیعی، مسیرهای دسترسی و شیوهٔ استفاده از فضا آغاز می‌شود. گفت‌وگو با کارفرما روشن می‌کند چه چیزی باید تغییر کند و چه چیزی ارزش حفظ کردن دارد.",
      s2Title: "مقایسهٔ گزینه‌های طراحی", s2Text: "گزینه‌ها با کمک پلان، اسکیس و مدل با هم مقایسه می‌شوند. برای نمونه، مقایسهٔ دو موقعیت برای یک پنجره نشان می‌دهد که هر انتخاب چه اثری بر نور اتاق، دید به بیرون و چیدمان مبلمان دارد.",
      s3Title: "آماده‌کردن طرح برای اجرا", s3Text: "نقشه‌ها و جزئیات اجرایی مشخص می‌کنند چه چیزی، با چه ابعادی و از چه مصالحی ساخته شود و اجزا در محل اتصال چگونه به هم برسند.",
      contactTitle: "تماس",
      contactText: "اگر پروژه‌ای در دست بررسی دارید یا به دنبال همکاری در زمینهٔ معماری و طراحی داخلی هستید، خوشحال می‌شوم درباره‌اش گفت‌وگو کنیم. برای شروع، کافی است در ایمیل چند خط دربارهٔ پروژه یا نوع همکاری مدنظرتان بنویسید.",
      contactEmailLabel: "ایمیل", contactPhoneLabel: "تلفن", contactCityLabel: "محل فعالیت", contactCity: "مشهد",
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
