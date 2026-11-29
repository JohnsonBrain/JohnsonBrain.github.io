(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const formatter = new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const updateClock = () => { clock.textContent = formatter.format(new Date()); };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  const header = document.querySelector("[data-header]");
  const progress = document.querySelector(".scroll-progress");
  let scrollTicking = false;

  const updateScroll = () => {
    const top = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle("is-compact", top > 32);
    if (progress) progress.style.transform = `scaleX(${max > 0 ? clamp(top / max, 0, 1) : 0})`;
    scrollTicking = false;
  };

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScroll();

  const revealNodes = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }

  const ambient = document.querySelector(".ambient-light");
  const ring = document.querySelector(".cursor--ring");
  const dot = document.querySelector(".cursor--dot");
  const heroArt = document.querySelector("[data-parallax]");
  let pointerX = window.innerWidth * 0.5;
  let pointerY = window.innerHeight * 0.4;
  let ringX = pointerX;
  let ringY = pointerY;
  let cursorFrame = 0;
  let hasPointer = false;

  const animateCursor = () => {
    ringX += (pointerX - ringX) * 0.16;
    ringY += (pointerY - ringY) * 0.16;
    if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    if (dot) dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
    cursorFrame = window.requestAnimationFrame(animateCursor);
  };

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!hasPointer) {
      hasPointer = true;
      ringX = pointerX;
      ringY = pointerY;
      ring?.classList.add("is-active");
      dot?.classList.add("is-active");
      if (finePointer && !reduceMotion && !cursorFrame) animateCursor();
    }
    if (ambient) ambient.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
    if (heroArt && !reduceMotion) {
      const px = (pointerX / window.innerWidth - 0.5) * 18;
      const py = (pointerY / window.innerHeight - 0.5) * 14;
      heroArt.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    }
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    ring?.classList.remove("is-active");
    dot?.classList.remove("is-active");
  });

  if (finePointer && !reduceMotion) {
    document.querySelectorAll("a, button, .tilt-card").forEach((node) => {
      node.addEventListener("pointerenter", () => ring?.classList.add("is-hovering"));
      node.addEventListener("pointerleave", () => ring?.classList.remove("is-hovering"));
    });
  }

  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".magnetic").forEach((node) => {
      node.addEventListener("pointermove", (event) => {
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      node.addEventListener("pointerleave", () => {
        node.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      const surface = card.querySelector(".card-surface");
      if (!surface) return;

      card.addEventListener("pointermove", (event) => {
        const rect = surface.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateX = ((y / rect.height - 0.5) * -5).toFixed(2);
        const rotateY = ((x / rect.width - 0.5) * 5).toFixed(2);
        surface.style.setProperty("--rx", `${rotateX}deg`);
        surface.style.setProperty("--ry", `${rotateY}deg`);
        surface.style.setProperty("--mx", `${x}px`);
        surface.style.setProperty("--my", `${y}px`);
      });

      card.addEventListener("pointerleave", () => {
        surface.style.setProperty("--rx", "0deg");
        surface.style.setProperty("--ry", "0deg");
      });
    });
  }

  const toast = document.querySelector(".toast");
  let toastTimer = 0;
  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };

  document.querySelectorAll("[data-copy-handle]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("JohnsonBrain");
        showToast("用户名已复制");
      } catch (error) {
        const helper = document.createElement("textarea");
        helper.value = "JohnsonBrain";
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
        showToast("用户名已复制");
      }
    });
  });

  const canvas = document.querySelector("#motion-field");
  if (canvas) {
    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let points = [];
    let animationId = 0;
    const mouse = { x: -1000, y: -1000, active: false };

    const setCanvasSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      points.forEach((point) => {
        point.x = clamp(point.x, 0, width);
        point.y = clamp(point.y, 0, height);
      });
    };

    const createPoints = () => {
      const count = width < 760 ? 24 : clamp(Math.floor(width / 19), 40, 76);
      points = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        size: index % 9 === 0 ? 1.5 : 0.7 + Math.random() * 0.8,
        accent: index % 11 === 0 ? "coral" : index % 7 === 0 ? "blue" : "lime"
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i += 1) {
        const point = points[i];
        if (!reduceMotion) {
          point.x += point.vx;
          point.y += point.vy;

          if (mouse.active) {
            const dx = point.x - mouse.x;
            const dy = point.y - mouse.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 170 && distance > 0) {
              const force = (170 - distance) / 170;
              point.x += (dx / distance) * force * 0.34;
              point.y += (dy / distance) * force * 0.34;
            }
          }

          if (point.x < -10) point.x = width + 10;
          if (point.x > width + 10) point.x = -10;
          if (point.y < -10) point.y = height + 10;
          if (point.y > height + 10) point.y = -10;
        }

        const color = point.accent === "coral"
          ? "255, 118, 95"
          : point.accent === "blue"
            ? "121, 185, 255"
            : "197, 255, 120";

        context.beginPath();
        context.fillStyle = `rgba(${color}, ${point.size > 1 ? 0.52 : 0.3})`;
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fill();

        for (let j = i + 1; j < points.length; j += 1) {
          const other = points[j];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 118) {
            context.beginPath();
            context.strokeStyle = `rgba(197, 255, 120, ${(1 - distance / 118) * 0.075})`;
            context.lineWidth = 0.7;
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        if (mouse.active) {
          const mouseDistance = Math.hypot(point.x - mouse.x, point.y - mouse.y);
          if (mouseDistance < 165) {
            context.beginPath();
            context.strokeStyle = `rgba(197, 255, 120, ${(1 - mouseDistance / 165) * 0.13})`;
            context.lineWidth = 0.7;
            context.moveTo(point.x, point.y);
            context.lineTo(mouse.x, mouse.y);
            context.stroke();
          }
        }
      }
    };

    const render = () => {
      draw();
      if (!reduceMotion) animationId = window.requestAnimationFrame(render);
    };

    setCanvasSize();
    createPoints();
    render();

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setCanvasSize();
        createPoints();
      }, 150);
    });

    window.addEventListener("pointermove", (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    }, { passive: true });

    window.addEventListener("pointerleave", () => { mouse.active = false; });
    document.addEventListener("visibilitychange", () => {
      if (reduceMotion) return;
      if (document.hidden) {
        window.cancelAnimationFrame(animationId);
      } else {
        window.cancelAnimationFrame(animationId);
        animationId = window.requestAnimationFrame(render);
      }
    });
  }
})();