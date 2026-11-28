document.documentElement.classList.add("fx");
(function () {
   const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
   const scan = () => document.querySelectorAll(".work,.steps li,.block .prose,.block h2").forEach((el) => { if (!el.dataset.fx) { el.dataset.fx = 1; io.observe(el); } });
   scan();
   new MutationObserver(scan).observe(document.getElementById("worksList"), { childList: true });
})();
