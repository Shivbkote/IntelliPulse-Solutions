/* ===== INTELLIPULSE SOLUTIONS — page scripts (no libraries) ===== */
(function () {
  "use strict";

  /* ---------- Header (same behaviour as before) ---------- */
  const header = document.getElementById("ipsHeader");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  const overlay = document.getElementById("ipsOverlay");
  if (header && toggle && nav) {
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      overlay && overlay.classList.toggle("is-visible", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    overlay && overlay.addEventListener("click", () => setMenu(false));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 860) setMenu(false); });
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const mq = window.matchMedia("(max-width:700px)");
  const root = $("#intel-solutions");
  if (!root) return;

  /* ---------- Reveal on scroll ---------- */
  const els = $$(".intel-reveal", root);
  if (!("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Scroll progress bar ---------- */
  const bar = $("#intelProgress");
  const updateBar = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = "scaleX(" + Math.min(1, p) + ")";
  };
  updateBar();
  window.addEventListener("scroll", updateBar, { passive: true });

  /* ---------- Count-up for "06" ---------- */
  const counter = $("[data-count]");
  if (counter && "IntersectionObserver" in window) {
    const target = +counter.dataset.count;
    const co = new IntersectionObserver((en, o) => {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      let n = 0;
      const t = setInterval(() => {
        n++;
        counter.textContent = String(n).padStart(2, "0");
        if (n >= target) clearInterval(t);
      }, 110);
    });
    co.observe(counter);
  }

  /* ---------- Desktop 3D tilt on cards ---------- */
  const cards = $$(".intel-card", root);
  const canHover = window.matchMedia("(hover:hover) and (min-width:901px)").matches;
  if (canHover) {
    cards.forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "translateY(-6px) perspective(1200px) rotateX(" + (-y * 2.5) + "deg) rotateY(" + (x * 3) + "deg)";
      });
      c.addEventListener("mouseleave", () => { c.style.transform = ""; });
    });
  }

  /* ---------- Mobile swipe deck ---------- */
  const track = $("#intelTrack");
  const dock = $("#intelDock");
  const dockBtns = $$("button", dock);
  const dots = $$("#intelDots i");
  let current = 0;

  const setActive = (i) => {
    current = i;
    dockBtns.forEach((b, k) => b.classList.toggle("on", k === i));
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  };

  const goTo = (i, smooth = true) => {
    i = Math.max(0, Math.min(cards.length - 1, i));
    const card = cards[i];
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 16, behavior: smooth ? "smooth" : "auto" });
    setActive(i);
  };

  let ticking = false;
  track.addEventListener("scroll", () => {
    if (!mq.matches || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / (cards[0].offsetWidth + 12));
      if (i !== current) setActive(Math.max(0, Math.min(cards.length - 1, i)));
      ticking = false;
    });
  }, { passive: true });

  dockBtns.forEach((b, i) => b.addEventListener("click", () => goTo(i)));
  const prev = $("#intelPrev"), next = $("#intelNext");
  prev && prev.addEventListener("click", () => goTo(current - 1));
  next && next.addEventListener("click", () => goTo(current + 1));

  /* hero chips: on mobile jump to the deck and open that card */
  $$(".intel-chip", root).forEach((chip) => {
    chip.addEventListener("click", (e) => {
      if (!mq.matches) return;
      e.preventDefault();
      $("#intelServices").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => goTo(+chip.dataset.go), 450);
    });
  });

  /* show dock only while the services section is on screen (mobile) */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en) => {
      dock.classList.toggle("show", mq.matches && en[0].isIntersecting);
    }, { threshold: 0.15 }).observe($("#intelServices"));
  }

  /* ---------- Read more (mobile) ---------- */
  $$(".intel-more", root).forEach((btn) => {
    const card = btn.closest(".intel-card");
    const p = $("p", card);
    // hide the button if text already fits
    requestAnimationFrame(() => {
      if (mq.matches && p.scrollHeight <= p.clientHeight + 2) btn.style.display = "none";
      else if (mq.matches) btn.style.display = "inline-block";
    });
    btn.addEventListener("click", () => {
      const open = card.classList.toggle("is-open");
      btn.textContent = open ? "Show less" : "Read more";
    });
  });

  /* reset state when switching between desktop and mobile */
  mq.addEventListener && mq.addEventListener("change", () => {
    cards.forEach((c) => c.classList.remove("is-open"));
    $$(".intel-more", root).forEach((b) => { b.textContent = "Read more"; b.style.display = ""; });
    goTo(0, false);
  });

  /* keyboard arrows on the deck */
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goTo(current + 1);
    if (e.key === "ArrowLeft") goTo(current - 1);
  });

  /* ---------- Hero spotlight follows pointer ---------- */
  const hero = $(".intel-hero", root);
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
    hero.style.setProperty("--my", (e.clientY - r.top) + "px");
  });

  /* ---------- Vector line draws as you scroll (desktop) ---------- */
  const draw = $("#intelDraw");
  if (draw) {
    const len = draw.getTotalLength();
    draw.style.strokeDasharray = len;
    draw.style.strokeDashoffset = len;
    const area = $(".intel-services__in", root);
    const paint = () => {
      const r = area.getBoundingClientRect();
      const p = (window.innerHeight * 0.65 - r.top) / r.height;
      draw.style.strokeDashoffset = len * (1 - Math.max(0, Math.min(1, p)));
    };
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
  }

  setActive(0);
})();