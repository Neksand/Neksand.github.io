/* Motion for the portfolio. ~150 lines, no dependencies. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ---------- entrance ---------- */
  const ready = () => document.body.classList.add("ready");
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(ready));
  }
  setTimeout(ready, 400);

  /* ---------- Astana clock ---------- */
  const clock = document.getElementById("clock");
  const tick = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Almaty",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());
  };
  tick();
  setInterval(tick, 15000);

  /* ---------- scroll: progress + sticky header ---------- */
  const bar = document.querySelector(".progress i");
  const header = document.querySelector(".top");
  let queued = false;

  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      if (header) header.classList.toggle("stuck", scrollY > 24);
      if (!reduce && scrollY < innerHeight * 1.2) {
        root.style.setProperty("--shift", String(Math.round(scrollY)));
      }
      queued = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  const targets = document.querySelectorAll("[data-reveal]");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
    );
    targets.forEach((el) => io.observe(el));
    // failsafe: never leave content invisible if the observer stays quiet
    setTimeout(() => targets.forEach((el) => el.classList.add("in")), 4000);
  }

  /* ---------- cursor light ---------- */
  if (matchMedia("(hover: hover)").matches && !reduce) {
    let px = 0;
    let py = 0;
    let frame = 0;
    addEventListener(
      "pointermove",
      (e) => {
        px = e.clientX;
        py = e.clientY;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          root.style.setProperty("--mx", px + "px");
          root.style.setProperty("--my", py + "px");
          frame = 0;
        });
      },
      { passive: true }
    );
  }

  /* ---------- flow field in the hero ---------- */
  const canvas = document.getElementById("field");
  if (!canvas || reduce) return;

  const ctx = canvas.getContext("2d");
  const mouse = { x: 0.5, y: 0.5 };
  let w = 0;
  let h = 0;
  let zones = [];
  let raf = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(10, Math.min(26, Math.round(h / 34)));
    zones = Array.from({ length: count }, (_, i) => ({
      y: h * 0.16 + (i * h * 0.7) / count,
      amp: 14 + 30 * Math.abs(Math.sin(i * 0.62 + 0.4)),
      phase: i * 0.42,
      ember: i % 6 === 3
    }));
  };

  addEventListener("resize", resize, { passive: true });
  resize();

  addEventListener(
    "pointermove",
    (e) => {
      mouse.x = e.clientX / innerWidth;
      mouse.y = e.clientY / innerHeight;
    },
    { passive: true }
  );

  const render = (t) => {
    ctx.clearRect(0, 0, w, h);
    const px = mouse.x * w;
    const py = mouse.y * h;

    for (const z of zones) {
      const pull = Math.max(0, 1 - Math.abs(z.y - py) / (h * 0.42));
      ctx.beginPath();
      for (let x = -20; x <= w + 20; x += 14) {
        const wave =
          Math.sin(x * 0.0042 + t * 0.00042 + z.phase) * z.amp * 0.8 +
          Math.sin(x * 0.011 - t * 0.00061 + z.phase * 1.7) * z.amp * 0.25;
        const nudge = pull * 18 * Math.exp(-Math.pow((x - px) / (w * 0.25), 2));
        const y = z.y + wave + nudge;
        x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = z.ember
        ? `rgba(255, 90, 54, ${0.22 + pull * 0.35})`
        : `rgba(237, 234, 228, ${0.07 + pull * 0.16})`;
      ctx.stroke();
    }

    raf = requestAnimationFrame(render);
  };

  const start = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  document.addEventListener("visibilitychange", () => {
    document.hidden ? stop() : start();
  });

  start();
})();
