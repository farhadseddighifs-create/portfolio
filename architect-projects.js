// Project data + rendering for architect.html (cards, detail dialog, drawings).
const UI = {
   en: { view: "View project", close: "Close project", brief: "Brief", strategy: "Design strategy", drawings: "Drawings", sample: "Sample project", facts: ["Area", "Year", "Location", "Role", "Status"], jumpPlaceholder: "Go to a project ..." },
   fa: { view: "مشاهدهٔ پروژه", close: "بستن پنجرهٔ پروژه", brief: "شرح پروژه", strategy: "راهبرد طراحی", drawings: "نقشه‌ها و ترسیم‌ها", sample: "پروژهٔ نمونه", facts: ["مساحت", "سال", "موقعیت", "نقش", "وضعیت"], jumpPlaceholder: "رفتن به پروژه ..." }
};

const W = (inner) => `<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const NORTH = `<g class="thin"><circle cx="368" cy="36" r="14"/><path d="M368 50V22M362 30l6-8 6 8"/></g>`;

const PROJECTS = [
   {
      id: "villa-mansori", no: "P-01",
      art: [
         `<img src="./img/ground.webp">`,
         `<img src="./img/livingroom.webp">`,
         `<img src="./img/diningroom.webp">`
      ],
      en: {
         title: "Private Villa Interior Design", type: "Residential · Interior architecture and documentation",
         summary: "A comprehensive interior design project for a luxury villa in Abu Dhabi, with detailed layouts, materials and finishes across two floors.",
         facts: ["Multiple floors", "2025", "Abu Dhabi, UAE", "Interior architect", "Documentation"],
         captions: ["Ground and first floor layouts with room arrangement", "Living room layout & Elevation", "Dining area layout & Elevation"],
         brief: ["A private villa project in Mohamed Bin Zayed City, Abu Dhabi, designed for maximum comfort and functionality. The project includes master bedrooms, multiple living areas, dining spaces, pantries, and bathrooms with coordinated material selections.", "Every space is detailed with architectural drawings showing layouts, elevations, and material specifications including porcelain tiles, wood veneers, carpets and stone finishes."],
         strategy: ["Coordinated material palette across all spaces for visual continuity.", "Detailed technical documentation ensures precise execution of finishes and fixtures.", "Layouts optimized for circulation and functional zoning across multiple floors."],
         pdfUrl: "./img/20251006-Private Villa Interior Design-Mr Al Mansori-Abu Dhabi-Reduce Size.pdf"
      },
      fa: {
         title: "طراحی داخلی ویلای شخصی", type: "مسکونی · معماری داخلی و مستندسازی",
         summary: "پروژهٔ جامع طراحی داخلی برای ویلایی لوکس در ابوظبی، با نقشه‌های دقیق، مصالح و تکمیل‌ها در دو طبقه.",
         facts: ["چندین طبقه", "۱۴۰۳", "ابوظبی، امارات", "معمار داخلی", "مستندسازی"],
         captions: ["نقشه‌های طبقهٔ پایین و فوقانی با آرایش اتاق‌ها", "مقطع نشان‌دهندهٔ گردش عمودی و ارتفاع سقف", "جزئیات نما با مشخصات مصالح"],
         brief: ["پروژهٔ ویلای شخصی در شهر محمد بن زاید، ابوظبی، طراحی‌شده برای حداکثر راحت‌وری و کارآیی. این پروژه شامل اتاق‌های خواب اصلی، فضاهای نشیمن متعدد، فضاهای غذاخوری، آشپزخانه و حمام‌هایی است که با انتخاب مصالح هماهنگ شده‌اند.", "هر فضا با نقشه‌های معماری دقیقی تفصیل شده که نقشه‌ها، نما‌ها و مشخصات مصالح شامل سنگ چینی پورسلن، روکش چوب، فرش و تکمیل‌های سنگی را نشان می‌دهند."],
         strategy: ["پالت مصالح هماهنگ در تمام فضاها برای تداوم بصری.", "مستندسازی فنی دقیق برای اجرای صحیح تکمیل‌ها و فیکسچرها.", "نقشه‌ها بهینه‌سازی‌شده برای گردش و تقسیم‌بندی عملکردی در چندین طبقه."],
         pdfUrl: "./img/20251006-Private Villa Interior Design-Mr Al Mansori-Abu Dhabi-Reduce Size.pdf"
      }      
   },
   {
      id: "courtyard", no: "P-02",
      art: [
         W(`<rect x="40" y="30" width="320" height="220"/><rect x="140" y="90" width="120" height="100" class="hatch"/><path class="thin" d="M40 140h100M260 140h100M200 30v60M200 190v60"/><path class="dash" d="M360 100v40M40 100v40"/>${NORTH}`),
         W(`<path d="M10 200h380"/><rect x="30" y="120" width="110" height="80"/><rect x="260" y="120" width="110" height="80"/><path class="thin" d="M16 120h138M246 120h138"/><circle cx="200" cy="150" r="22"/><path d="M200 172v28"/><path class="dash" d="M390 30L150 200"/>`),
         W(`<rect x="30" y="120" width="340" height="90"/><path d="M14 120h372M10 210h380"/><g class="thin"><rect x="50" y="142" width="40" height="48"/><rect x="110" y="142" width="40" height="48"/><rect x="170" y="142" width="40" height="48"/><rect x="230" y="142" width="40" height="48"/><rect x="300" y="142" width="50" height="68"/></g>`)
      ],
      en: {
         title: "Courtyard House", type: "Residential · Concept to construction documents",
         summary: "A single-storey house organised around a shaded courtyard, cooled by cross ventilation.",
         facts: ["220 m²", "2024", "Kashan", "Architect", "Built"],
         captions: ["Plan — rooms wrapped around the courtyard", "Section — shade and stack effect", "Street elevation — a quiet, closed face"],
         brief: ["A family house in a hot, dry climate, with the street on the north and neighbours on both sides.", "The rooms face inward. The courtyard is the main climate device: a small tree, a water basin and deep shade."],
         strategy: ["Openings follow the prevailing wind and the sun path, giving cross ventilation without mechanical cooling.", "Brick walls 35 cm thick, lime plaster and a light roof finish.", "The street face stays calm and nearly closed; life happens in the court."]
      },
      fa: {
         title: "خانهٔ حیاط‌دار", type: "مسکونی · از ایده تا نقشه‌های اجرایی",
         summary: "خانه‌ای یک‌طبقه گرد حیاطی سایه‌دار، با تهویهٔ طبیعی متقاطع.",
         facts: ["۲۲۰ متر مربع", "۱۴۰۳", "کاشان", "معمار", "ساخته‌شده"],
         captions: ["پلان — اتاق‌ها پیرامون حیاط", "مقطع — سایه و اثر دودکشی", "نمای کوچه — رویی آرام و تقریباً بسته"],
         brief: ["خانه‌ای خانوادگی در اقلیم گرم و خشک، با معبر در شمال و همسایه در دو طرف.", "اتاق‌ها به درون باز می‌شوند. حیاط عنصر اصلی اقلیمی است: یک درخت کوچک، حوض و سایهٔ عمیق."],
         strategy: ["بازشوها از بادهای غالب و مسیر خورشید پیروی می‌کنند و تهویهٔ طبیعی بدون سرمایش مکانیکی می‌دهند.", "دیوار آجری ۳۵ سانتی، اندود گچ و آهک و پوشش سبک بام.", "نمای کوچه آرام و تقریباً بسته می‌ماند و زندگی در حیاط جریان دارد."]
      }
   },
   {
      id: "cafe", no: "P-03",
      art: [
         W(`<rect x="40" y="40" width="320" height="200"/><rect x="60" y="60" width="160" height="28" class="hatch"/><rect x="320" y="60" width="30" height="150" class="hatch"/><g class="thin"><circle cx="110" cy="150" r="14"/><circle cx="190" cy="150" r="14"/><circle cx="270" cy="150" r="14"/><circle cx="110" cy="205" r="14"/><circle cx="190" cy="205" r="14"/><circle cx="270" cy="205" r="14"/></g><path d="M40 240h120M200 240h160" stroke-width="4"/>`),
         W(`<path d="M10 220h380"/><rect x="40" y="70" width="320" height="150"/><rect x="60" y="170" width="90" height="50" class="hatch"/><rect x="326" y="92" width="34" height="108"/><g class="thin"><path d="M90 70v28M140 70v28M190 70v28M240 70v28"/></g><path class="dash" d="M326 100L110 150M326 190L110 170"/>`),
         W(`<rect x="40" y="70" width="320" height="150"/><rect x="60" y="104" width="180" height="96"/><rect x="262" y="104" width="50" height="116"/><path d="M60 84h180M30 70h340"/><path class="thin" d="M105 104v96M150 104v96M195 104v96M262 160h50"/><path class="hatch" d="M50 84h200"/>`)
      ],
      en: {
         title: "Neighbourhood Café Interior", type: "Hospitality · Interior architecture",
         summary: "A compact café where counter, seating and daylight zones shorten service paths and calm the room.",
         facts: ["64 m²", "2025", "Isfahan", "Interior architect", "Concept"],
         captions: ["Plan — counter, tables and bench", "Section — daylight from the south glazing", "Street elevation — glazed front and door"],
         brief: ["A 64 m² corner shop becoming a café for 28 seats, with a counter that serves both seated guests and takeaway.", "The challenge was noise and queueing at peak hours in a small room."],
         strategy: ["Counter placed along the back wall so queues never block seating.", "Fixed bench along the east wall uses the thickness of the wall for storage.", "Acoustic baffles above the counter and warm light at table height."]
      },
      fa: {
         title: "طراحی داخلی کافهٔ محله", type: "پذیرایی · معماری داخلی",
         summary: "کافه‌ای کوچک که پیشخوان، نشیمن و پهنه‌های نور، مسیر خدمت را کوتاه و فضا را آرام می‌کنند.",
         facts: ["۶۴ متر مربع", "۱۴۰۴", "اصفهان", "معمار داخلی", "طرح مفهومی"],
         captions: ["پلان — پیشخوان، میزها و نیمکت", "مقطع — نور روز از جدارهٔ شیشه‌ای جنوبی", "نمای خیابان — جبههٔ شیشه‌ای و در ورودی"],
         brief: ["مغازه‌ای ۶۴ متری در گوشهٔ خیابان که به کافه‌ای با ۲۸ صندلی تبدیل می‌شود، با پیشخوانی که هم مشتری نشسته و هم بیرون‌بر را خدمت می‌دهد.", "چالش اصلی صدا و صف در ساعات شلوغ در فضایی کوچک بود."],
         strategy: ["پیشخوان کنار دیوار انتهایی است تا صف راه نشیمن را نبندد.", "نیمکت ثابت کنار دیوار شرقی از ضخامت دیوار برای انبار استفاده می‌کند.", "صفحات آکوستیک بالای پیشخوان و نور گرم در تراز میز."]
      }
   }
      
];

const lang = () => document.documentElement.lang === "fa" ? "fa" : "en";
let openId = null, openIdx = 0;

function renderWorks() {
   const l = lang(), ui = UI[l], list = document.getElementById("worksList");
   if (!list) return;
   list.innerHTML = PROJECTS.map((p) => {
      const t = p[l];
      return `<article class="work" data-id="${p.id}" tabindex="0" role="button" aria-label="${t.title}">
         <div class="work-plate">${p.art[0]}</div>
         <div class="work-meta">
            <p class="project-no">${p.sample ? `<span class="badge">${ui.sample}</span> ` : ""}${p.no}</p>
            <h3>${t.title}</h3>
            <p class="project-type">${t.type}</p>
            <p>${t.summary}</p>
            <span class="link-arrow">${ui.view} <span aria-hidden="true">${l === "fa" ? "←" : "→"}</span></span>
         </div></article>`;
   }).join("");

   populateDropdown();
   if (openId) fillDialog();
}

function fillDialog() {
   const l = lang(), ui = UI[l], p = PROJECTS.find((x) => x.id === openId), t = p[l];
   const d = document.getElementById("projectDialog");
   const close = d.querySelector(".dlg-close");
   close.setAttribute("aria-label", ui.close);
   close.title = ui.close;
   d.querySelector(".dlg-body").innerHTML = `
      <p class="project-no">${p.sample ? `<span class="badge">${ui.sample}</span> ` : ""}${p.no}</p>
      <h2>${t.title}</h2>
      <p class="project-type">${t.type}</p>
      <figure class="dlg-fig">${p.art[openIdx]}<figcaption>${t.captions[openIdx]}</figcaption></figure>
      <div class="dlg-thumbs" role="tablist" aria-label="${ui.drawings}">${p.art.map((a, i) => `<button type="button" role="tab" class="${i === openIdx ? "is-active" : ""}" data-i="${i}" aria-selected="${i === openIdx}">${a}</button>`).join("")}</div>
      <dl class="facts">${ui.facts.map((f, i) => `<div><dt>${f}</dt><dd>${t.facts[i]}</dd></div>`).join("")}</dl>
      <div class="dlg-cols">
         <section><h3>${ui.brief}</h3>${t.brief.map((x) => `<p>${x}</p>`).join("")}</section>
         <section><h3>${ui.strategy}</h3><ul>${t.strategy.map((x) => `<li>${x}</li>`).join("")}</ul></section>
      </div>
      ${t.pdfUrl ? `<div class="dlg-pdf"><a href="${t.pdfUrl}" target="_blank" rel="noopener">📄 ${l === 'fa' ? 'دانلود سند معماری' : 'Download Document'}</a></div>` : ''}`;
}

function populateDropdown() {
   const l = lang(), ui = UI[l], btn = document.getElementById("worksJump"), list = document.getElementById("worksDropdown");
   if (!btn || !list) return;
   
   btn.querySelector(".dropdown-label").textContent = ui.jumpPlaceholder;
   list.innerHTML = PROJECTS.map((p) => {
      const t = p[l];
      return `<li role="option" data-id="${p.id}">${p.no} — ${t.title}</li>`;
   }).join("");
   
   list.querySelectorAll("li").forEach(li => {
      li.addEventListener("click", () => {
         selectDropdownItem(li.dataset.id);
      });
   });
};

function toggleDropdown() {
   const btn = document.getElementById("worksJump"), list = document.getElementById("worksDropdown");
   if (!btn || !list) return;
   const isOpen = !list.hidden;
   list.hidden = isOpen;
   btn.setAttribute("aria-expanded", !isOpen);
}

function closeDropdown() {
   const btn = document.getElementById("worksJump"), list = document.getElementById("worksDropdown");
   if (!btn || !list) return;
   list.hidden = true;
   btn.setAttribute("aria-expanded", "false");
}

function selectDropdownItem(projectId) {
   const btn = document.getElementById("worksJump"), list = document.getElementById("worksDropdown");
   if (!btn || !list) return;
   
   const projectCard = document.querySelector(`.work[data-id="${CSS.escape(projectId)}"]`);
   if (projectCard) {
      projectCard.scrollIntoView({ behavior: "smooth", block: "center" });
   }
   
   closeDropdown();
}

function openProject(id) {
   openId = id; openIdx = 0;
   fillDialog();
   const d = document.getElementById("projectDialog");
   d.showModal();
   d.querySelector(".dlg-scroll").scrollTop = 0;
}

document.addEventListener("click", (e) => {
   const card = e.target.closest(".work");
   if (card) return openProject(card.dataset.id);
   const th = e.target.closest(".dlg-thumbs button");
   if (th) { openIdx = +th.dataset.i; fillDialog(); return; }
   const d = document.getElementById("projectDialog");
   if (e.target.closest(".dlg-close") || e.target === d) { openId = null; d.close(); }
});
document.addEventListener("keydown", (e) => {
   const card = e.target.closest && e.target.closest(".work");
   if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(card.dataset.id); }
});
document.getElementById("projectDialog").addEventListener("close", () => { openId = null; });

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("worksJump");
  const list = document.getElementById("worksDropdown");

  if (btn) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown();
    });
  }
  
  if (list) {
    document.addEventListener("click", () => {
      closeDropdown();
    });
  }
});
