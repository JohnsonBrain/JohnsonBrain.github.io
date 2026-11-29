import { useEffect, useRef } from "react";

type Accent = "mint" | "coral" | "ice";

type FieldPoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  accent: Accent;
};

const colors: Record<Accent, string> = {
  mint: "197, 255, 120",
  coral: "255, 118, 95",
  ice: "134, 197, 255",
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function AmbientField({ reduceMotion }: { reduceMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let points: FieldPoint[] = [];
    let animationFrame = 0;
    let resizeTimer = 0;
    const pointer = { x: -1000, y: -1000, active: false };

    const createPoints = () => {
      const count = width < 760 ? 24 : clamp(Math.floor(width / 20), 38, 72);
      points = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.13,
        vy: (Math.random() - 0.5) * 0.13,
        size: index % 11 === 0 ? 1.5 : 0.65 + Math.random() * 0.75,
        accent:
          index % 13 === 0 ? "coral" : index % 8 === 0 ? "ice" : "mint",
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      createPoints();
      paint(false);
    };

    const paint = (advance: boolean) => {
      context.clearRect(0, 0, width, height);

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];

        if (advance) {
          point.x += point.vx;
          point.y += point.vy;

          if (pointer.active) {
            const dx = point.x - pointer.x;
            const dy = point.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 175 && distance > 0) {
              const force = (175 - distance) / 175;
              point.x += (dx / distance) * force * 0.3;
              point.y += (dy / distance) * force * 0.3;
            }
          }

          if (point.x < -12) point.x = width + 12;
          if (point.x > width + 12) point.x = -12;
          if (point.y < -12) point.y = height + 12;
          if (point.y > height + 12) point.y = -12;
        }

        context.beginPath();
        context.fillStyle = `rgba(${colors[point.accent]}, ${
          point.size > 1 ? 0.52 : 0.3
        })`;
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fill();

        for (let nextIndex = index + 1; nextIndex < points.length; nextIndex += 1) {
          const other = points[nextIndex];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 112) {
            context.beginPath();
            context.strokeStyle = `rgba(197, 255, 120, ${
              (1 - distance / 112) * 0.07
            })`;
            context.lineWidth = 0.65;
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        if (pointer.active) {
          const pointerDistance = Math.hypot(
            point.x - pointer.x,
            point.y - pointer.y,
          );
          if (pointerDistance < 170) {
            context.beginPath();
            context.strokeStyle = `rgba(197, 255, 120, ${
              (1 - pointerDistance / 170) * 0.13
            })`;
            context.lineWidth = 0.65;
            context.moveTo(point.x, point.y);
            context.lineTo(pointer.x, pointer.y);
            context.stroke();
          }
        }
      }
    };

    const animate = () => {
      paint(true);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      if (reduceMotion) return;
      window.cancelAnimationFrame(animationFrame);
      if (!document.hidden) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 140);
    };

    resize();
    if (!reduceMotion) {
      animationFrame = window.requestAnimationFrame(animate);
    }

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-65"
      aria-hidden="true"
    />
  );
}

export function CursorLayer({ enabled }: { enabled: boolean }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const light = lightRef.current;
    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.4;
    let ringX = pointerX;
    let ringY = pointerY;
    let animationFrame = 0;

    document.body.classList.add("has-custom-cursor");

    const animate = () => {
      ringX += (pointerX - ringX) * 0.16;
      ringY += (pointerY - ringY) * 0.16;
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (dot) {
        dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      }
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      ring?.classList.add("is-active");
      dot?.classList.add("is-active");

      if (light) {
        light.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      }

      const target = event.target instanceof Element ? event.target : null;
      const isInteractive = Boolean(target?.closest("a, button, [data-cursor]"));
      ring?.classList.toggle("is-hovering", isInteractive);
    };

    const handlePointerLeave = () => {
      ring?.classList.remove("is-active", "is-hovering");
      dot?.classList.remove("is-active");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={lightRef} className="pointer-glow" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}