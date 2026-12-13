/* Header intro animation - draws logo parts then flies to header */
(function () {
   const root = document.documentElement;
   const later = (fn, ms) => setTimeout(fn, ms);

   function finish(veil) {
      root.classList.remove("intro", "intro-pre", "intro-landed", "intro-hdone", "intro-nav", "intro-content");
      if (veil) veil.remove();
   }

   function run() {
      if (!root.classList.contains("intro")) return;
      const mark = document.querySelector(".site-header .mark-svg");
      if (!mark) return finish();

      // Clone the logo SVG
      const svg = mark.cloneNode(true);
      svg.classList.remove("mark-svg");
      svg.style.display = "block";

      // Find all drawable parts (polygons, circles, rects)
      const parts = [...svg.querySelectorAll("polygon, circle, rect, ellipse, path")].filter(
         (el) => !el.closest("defs")
      );
      if (!parts.length) return finish();

      // Calculate bounding box from viewBox
      const vb = svg.getAttribute("viewBox").split(/\s+/).map(Number);
      const [x1, y1, bw, bh] = vb;
      
      // Adjust viewBox to include padding
      svg.setAttribute("viewBox", `${x1 - 20} ${y1 - 20} ${bw + 40} ${bh + 40}`);

      // Create intro container
      const veil = document.createElement("div");
      veil.className = "intro-veil";
      const holder = document.createElement("div");
      holder.className = "intro-logo";
      holder.appendChild(svg);
      veil.appendChild(holder);
      document.body.appendChild(veil);

      // Size the holder to maintain aspect ratio (800x800 is square, so width = height)
      holder.style.width = Math.min(600, window.innerWidth * 0.8) + "px";
      holder.style.height = holder.style.width; // square aspect ratio

      // Prepare parts for animation
      parts.forEach((el) => {
         el.style.transformBox = "fill-box";
         
         // برخاستن از زمین برای بدنه اصلی
         if (el.classList.contains("mk-animeh")) {
            el.style.transformOrigin = "bottom center";  // محور پایین
            el.style.opacity = "0";
            el.style.transform = "translateY(100px) scaleY(0.3)";
         } else {
            // انیمیشن عادی برای بقیه
            el.style.transformOrigin = "center";
            el.style.opacity = "0";
            el.style.transform = "scale(0.4)";
         }
      });

      root.classList.remove("intro-pre");
      void svg.getBoundingClientRect();

      // Animate parts with stagger
      const STEP = 110, DRAW = 1000;
      parts.forEach((el, i) => {
         let delay = 150 + i * STEP;
         
         // Add extra delay for windows (mk-light) - wait until Main (mk-animeh) finishes
         if (el.classList.contains("mk-light")) {
            const mainAnimDelay = parts.findIndex(p => p.classList.contains("mk-animeh"));
            const mainStartTime = 150 + mainAnimDelay * STEP;
            const mainEndTime = mainStartTime + DRAW;
            delay = mainEndTime + 200; // Start after main finishes + 200ms buffer
         }
         
         later(() => {
            // انیمیشن برخاستن برای بدنه اصلی
            if (el.classList.contains("mk-animeh")) {
               el.style.transition = `opacity ${DRAW}ms ease, transform ${DRAW}ms cubic-bezier(0.68,-0.55,0.265,1.55)`;
               el.style.opacity = "1";
               el.style.transform = "translateY(0) scaleY(1)";  // بالا می‌رود و به شکل طبیعی برمی‌گردد
            } else {
               // انیمیشن عادی برای بقیه
               el.style.transition = `opacity ${DRAW}ms ease, transform ${DRAW}ms cubic-bezier(0.22,1,0.36,1)`;
               el.style.opacity = "1";
               el.style.transform = "none";
               
               // پنجره‌ها: رنگ سفید شروع، سپس زرد شوند (روشن شدن چراغ)
               if (el.classList.contains("mk-light")) {
                  el.style.fill = "white";  // استفاده از style.fill به جای setAttribute
                  el.style.filter = "none";  // بدون درخشندگی در حالت سفید
                  el.style.transition = `opacity ${DRAW}ms ease, transform ${DRAW}ms cubic-bezier(0.22,1,0.36,1), fill 300ms ease`;
                  later(() => {
                     el.style.fill = "#FFEC3D";
                     el.style.filter = "url(#windowGlow)";  // درخشندگی فقط زمانی که زرد است
                  }, 1000);
               }
            }
         }, delay);
      });

      const drawn = 150 + parts.length * STEP + DRAW;

      // Wait for windows to turn yellow before flying to header
      const windowsYellowTime = drawn + 1000; // 1 second after windows appear
      const flyDelay = windowsYellowTime + 500; // 500ms after they turn yellow

      // Fly to header position
      later(() => {
         const rh = mark.getBoundingClientRect();
         const sx = rh.width / (bw + 40), sy = rh.height / (bh + 40);
         const tl = rh.left + (x1 - 20) * sx, tt = rh.top + (y1 - 20) * sy;
         const tw = (bw + 40) * sx;
         const rb = holder.getBoundingClientRect();
         
         holder.style.transformOrigin = "top left";
         holder.style.transition = "transform 0.85s cubic-bezier(0.6,0,0.3,1)";
         holder.style.transform = `translate(${tl - rb.left}px, ${tt - rb.top}px) scale(${tw / rb.width})`;

         later(() => {
            root.classList.add("intro-landed");
            holder.style.opacity = "0";
            veil.classList.add("gone");

            // Sequence: header controls (0ms) → nav (150ms) → content (900ms finish)
            root.classList.add("intro-hdone");
            later(() => root.classList.add("intro-nav"), 0);
            later(() => root.classList.add("intro-content"), 150);
            later(() => finish(veil), 900);
         }, 850);
      }, flyDelay);
   }

   try {
      if (document.readyState === "complete") run();
      else window.addEventListener("load", run);
   } catch (e) { finish(); }
})();