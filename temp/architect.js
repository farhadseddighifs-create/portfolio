// Language switch for architect.html (EN / FA). Default: English.
const STRINGS = {
   en: {
      brandName: "HOOMAN",
       brandSub: "Architecture",
      navProfile: "Profile", navWorks: "Selected Works", navApproach: "Approach", navContact: "Contact",
      heroEyebrow: "Architect · Spatial Design · Digital Practice",
      heroTitle: "Space shaped by light, order and use.",
      heroLede: "I design buildings and interiors where every line has a reason. My work sits between architecture and the digital tools that now shape how spaces are planned, shown and lived in.",
      heroCta: "View selected works",
      profileTitle: "Profile",
      profileP1: "Farhad is an architect working on residential, hospitality and small civic projects. He begins with the site, the climate and the people who will use the space, and develops the form from those constraints.",
      profileP2: "Alongside design practice, he builds software tools for drawing review, client presentation and project coordination. This lets him test ideas quickly and present them clearly.",
      worksTitle: "Selected Works",
      p1Title: "Courtyard House", p1Type: "Residential · Concept to construction documents",
      p1Text: "A single-storey house organised around a shaded courtyard. Openings are sized to the prevailing winds and the sun path, giving cross ventilation without mechanical cooling.",
      p2Title: "Neighbourhood Café Interior", p2Type: "Hospitality · Interior architecture",
      p2Text: "A compact café where the counter, seating and daylight zones are arranged to shorten service paths and keep the room calm at peak hours.",
      p3Title: "Digital Project Tools", p3Type: "Software · Coordination and presentation",
      p3Text: "Web applications for menu, order and project records, built with clear data structures and role-based access, so design teams can track decisions in one place.",
      approachTitle: "Approach",
      s1Title: "Read the site", s1Text: "Climate, context, access and the brief are studied before any form is drawn.",
      s2Title: "Test the idea", s2Text: "Massing, light and circulation are tested in simple models and digital studies.",
      s3Title: "Document with precision", s3Text: "Drawings and specifications are kept consistent so that what is built matches what was designed.",
      contactTitle: "Contact",
      contactText: "For commissions, collaborations or a conversation about a project, get in touch.",
      contactEmailLabel: "Email", contactCityLabel: "Based in", contactCity: "Tehran",
      footer: "All rights reserved.",
      caseBadge: "Sample project", caseTitle: "Hillside Studio House", caseType: "Residential · Concept, design development, documentation",
      caseText: "The house steps down the slope in three levels. Living spaces open to a south-facing terrace, while a shaded courtyard at the centre draws air through the house in summer. Thermal mass in the walls holds the day's heat, and the timber roof is detailed for a single construction sequence.",
      factArea: "Area", factAreaVal: "180 m²", factYear: "Year", factYearVal: "2025",
      factLoc: "Location", factLocVal: "Northern slope, Tehran", factRole: "Role", factRoleVal: "Lead architect"
   },
   fa: {
      brandName: "هومن",
       brandSub: "معماری",
      navProfile: "معرفی", navWorks: "آثار منتخب", navApproach: "رویکرد", navContact: "تماس",
      heroEyebrow: "معمار · طراحی فضا · تمرین دیجیتال",
      heroTitle: "فضایی که با نور، نظم و کاربرد شکل می‌گیرد.",
      heroLede: "من ساختمان و فضای داخلی را طراحی می‌کنم که هر خط آن دلیلی دارد. کارم در میانهٔ معماری و ابزارهای دیجیتالی است که امروز برنامه‌ریزی، نمایش و تجربهٔ فضا را شکل می‌دهند.",
      heroCta: "مشاهدهٔ آثار منتخب",
      profileTitle: "معرفی",
      profileP1: "فرهاد معمار است و روی پروژه‌های مسکونی، پذیرایی و کوچک‌مقیاس شهری کار می‌کند. او از زمین، اقلیم و افرادی که از فضا استفاده می‌کنند شروع می‌کند و فرم را از همین محدودیت‌ها می‌سازد.",
      profileP2: "او در کنار طراحی، ابزارهای نرم‌افزاری برای بازبینی نقشه‌ها، ارائه به کارفرما و هماهنگی پروژه می‌سازد. این کار به او کمک می‌کند ایده‌ها را سریع بیازماید و روشن ارائه کند.",
      worksTitle: "آثار منتخب",
      p1Title: "خانهٔ حیاط‌دار", p1Type: "مسکونی · از ایده تا نقشه‌های اجرایی",
      p1Text: "خانه‌ای یک‌طبقه که گرد حیاطی سایه‌دار سازمان یافته است. بازشوها بر اساس بادهای غالب و مسیر خورشید اندازه‌گذاری شده‌اند و تهویهٔ طبیعی بدون سرمایش مکانیکی فراهم می‌کنند.",
      p2Title: "طراحی داخلی کافهٔ محله", p2Type: "پذیرایی · معماری داخلی",
      p2Text: "کافه‌ای کوچک که پیشخوان، نشیمن و پهنه‌های نور روز طوری چیده شده‌اند که مسیر خدمت کوتاه شود و فضا در ساعات شلوغ آرام بماند.",
      p3Title: "ابزارهای دیجیتال پروژه", p3Type: "نرم‌افزار · هماهنگی و ارائه",
      p3Text: "برنامه‌های وب برای ثبت منو، سفارش و اطلاعات پروژه، با ساختار داده روشن و دسترسی بر اساس نقش، تا تیم طراحی تصمیم‌ها را در یک جا پیگیری کند.",
      approachTitle: "رویکرد",
      s1Title: "خواندن زمین", s1Text: "پیش از ترسیم هر فرمی، اقلیم، بستر، دسترسی و برنامهٔ کارفرما بررسی می‌شود.",
      s2Title: "آزمودن ایده", s2Text: "حجم، نور و گردش فضا در مدل‌های ساده و مطالعات دیجیتال آزموده می‌شوند.",
      s3Title: "مستندسازی دقیق", s3Text: "نقشه‌ها و مشخصات فنی هماهنگ نگه داشته می‌شوند تا آنچه ساخته می‌شود همان باشد که طراحی شده است.",
      contactTitle: "تماس",
      contactText: "برای سفارش پروژه، همکاری یا گفت‌وگو دربارهٔ یک طرح، با من در تماس باشید.",
      contactEmailLabel: "ایمیل", contactCityLabel: "محل فعالیت", contactCity: "تهران",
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

// Wait for intro animation to complete before allowing anchor scrolls
function waitForIntroComplete(callback) {
   const html = document.documentElement;
   
   // If not in intro state, run immediately
   if (!html.classList.contains('intro')) {
      callback();
      return;
   }
   
   // intro-content class is added 150ms after start, then main animation runs 900ms
   // Wait for intro-content class, then wait full animation duration (900ms) + buffer
   if (html.classList.contains('intro-content')) {
      // intro-content already added, just wait for animation
      setTimeout(callback, 1200);
   } else {
      // Wait for intro-content class to be added
      const observer = new MutationObserver(() => {
         if (html.classList.contains('intro-content')) {
            observer.disconnect();
            setTimeout(callback, 1200);
         }
      });
      observer.observe(html, { attributes: true, attributeFilter: ['class'] });
   }
}

// Ensure anchor links scroll correctly even during animations
document.querySelectorAll('a[href^="#"]').forEach(link => {
   link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href === '#top') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
         waitForIntroComplete(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
         });
      }
   });
});
