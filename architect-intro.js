/* Opening intro: the three strokes of H become the header mark. */
(function () {
   const root = document.documentElement;
   const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

   function progress(time, start, end) {
      const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
      return t * t * (3 - 2 * t);
   }

   function coords(polygon) {
      return Array.from(polygon.points, ({ x, y }) => [x, y]).flat();
   }

   function setPoints(polygon, from, to, t) {
      polygon.setAttribute("points", from.map((n, i) => n + (to[i] - n) * t).join(" "));
   }

   async function animateFor(duration, draw) {
      const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
      const start = await nextFrame();
      let time = 0;
      while (time < duration) {
         time = Math.min((await nextFrame()) - start, duration);
         draw(time);
      }
   }

   async function run() {
      if (!root.classList.contains("intro")) return;
      let veil;
      try {
         const mark = document.querySelector(".site-header .mark-svg");
         if (!mark || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
         const svg = mark.cloneNode(true);
         svg.classList.remove("mark-svg");
         const glow = svg.querySelector("#windowGlow");
         if (glow) glow.id = "introWindowGlow";

         const { x, y, width, height } = svg.viewBox.baseVal;
         const w = width + 40, h = height + 40;
         svg.setAttribute("viewBox", `${x - 20} ${y - 20} ${w} ${h}`);

         const arrow = svg.querySelector(".mk-animeh");
         const panels = [...svg.querySelectorAll(".mk-main")];
         const lines = [...svg.querySelectorAll(".mk-door:not(.mk-animeh)")];
         const windows = [...svg.querySelectorAll(".mk-light")];
         if (!arrow || arrow.points.length !== 9) return;

         veil = document.createElement("div");
         veil.className = "intro-veil";
         veil.setAttribute("aria-hidden", "true");
         const holder = document.createElement("div");
         holder.className = "intro-logo";
         holder.style.width = `min(600px, 80vw, ${80 * w / h}dvh)`;
         holder.style.height = "auto";
         holder.style.aspectRatio = `${w} / ${h}`;
         holder.append(svg);
         veil.append(holder);

         // The three verticals on each side share one silhouette in the initial H.
         // The crossbar uses the arrow's nine vertices, folded into a rectangle.
         const crossbar = [285,328, 460,328, 635,328, 635,372, 520,372, 520,372, 400,372, 400,372, 285,372];
         const chevron = [228,340, 460,214, 692,340, 677,368, 517,279, 517,435, 403,435, 403,279, 243,368];
         const arrowEnd = coords(arrow);
         const originals = new Map([arrow, ...panels, ...lines].map((el) => [el, el.getAttribute("points")]));
         const rails = lines.map((el) => {
            const to = coords(el);
            const vertical = Math.abs(to[5] - to[1]) > Math.abs(to[4] - to[0]);
            const left = to[0] < 460;
            if (vertical) {
               const cx = left ? 285 : 635;
               return { el, to, from: [cx - 21,148, cx + 21,148, cx + 21,552, cx - 21,552], start: 640, end: 1330 };
            }
            const anchor = left ? to[2] : to[0];
            return { el, to, from: to.map((n, i) => i % 2 ? n : anchor), start: 2040, end: 2390, isBase: true };
         });
         const wings = panels.map((el) => {
            const to = coords(el);
            const hinge = to[0] < 460 ? 182.5 : 737.5;
            const from = to.map((n, i) => i % 2 ? 390 + (n - 390) * .63 : hinge + (n - hinge) * .22);
            return { el, from, to };
         });

         windows.forEach((el) => {
            Object.assign(el.style, {
               opacity: "0", fill: "white", filter: "none",
               transformBox: "fill-box", transformOrigin: "center", transform: "scale(0.4)"
            });
         });

         function draw(time) {
            holder.style.opacity = progress(time, 0, 220);
            rails.forEach(({ el, from, to, start, end, isBase }) => {
               setPoints(el, from, to, progress(time, start, end));
               if (isBase) el.style.opacity = progress(time, start, start + 90);
            });
            if (time < 1820) setPoints(arrow, crossbar, chevron, progress(time, 1330, 1820));
            else setPoints(arrow, chevron, arrowEnd, progress(time, 1820, 2300));
            const wingProgress = progress(time, 1730, 2340);
            wings.forEach(({ el, from, to }) => {
               setPoints(el, from, to, wingProgress);
               el.style.opacity = wingProgress;
            });
         }

         draw(0);
         document.body.append(veil);
         root.classList.remove("intro-pre");
         await animateFor(2490, draw);
         originals.forEach((points, el) => el.setAttribute("points", points));

         // Resume the original sequence: white windows → yellow glow → header flight.
         windows.forEach((el) => {
            el.style.transition = "opacity 1000ms ease, transform 1000ms cubic-bezier(.22,1,.36,1), fill 300ms ease";
            el.style.opacity = "1";
            el.style.transform = "none";
         });
         await wait(1000);
         windows.forEach((el) => {
            el.style.fill = "#FFEC3D";
            if (glow) el.style.filter = `url(#${glow.id})`;
         });
         await wait(810);

         // Align the SVG artwork itself, including its different padding in the header.
         const from = svg.getScreenCTM();
         const to = mark.getScreenCTM();
         const box = holder.getBoundingClientRect();
         const scale = to.a / from.a;
         const dx = to.e - box.left - (from.e - box.left) * scale;
         const dy = to.f - box.top - (from.f - box.top) * scale;
         const flight = holder.animate([
            { transform: "none" },
            { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }
         ], { duration: 850, easing: "cubic-bezier(.6,0,.3,1)", fill: "both" });
         await flight.finished;

         root.classList.add("intro-landed", "intro-hdone", "intro-nav");
         holder.style.opacity = "0";
         veil.classList.add("gone");
         await wait(150);
         root.classList.add("intro-content");
         await wait(900);
      } finally {
         veil?.remove();
         root.classList.remove("intro", "intro-pre", "intro-landed", "intro-hdone", "intro-nav", "intro-content");
      }
   }

   const start = () => run().catch((error) => console.warn("Portfolio intro skipped:", error));
   if (document.readyState === "complete") start();
   else window.addEventListener("load", start, { once: true });
})();
