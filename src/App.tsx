import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Box,
  Check,
  Clock3,
  Code2,
  Compass,
  Copy,
  CodeXml,
  Layers3,
  MapPin,
  Menu,
  MousePointer2,
  Orbit,
  Rocket,
  Search,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AmbientField, CursorLayer } from "./components/AmbientField";
import { useToast } from "./components/ToastProvider";

type FocusItem = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  visual: "product" | "orbit" | "code";
  tags: string[];
};

const navItems = [
  { label: "关于", href: "#about" },
  { label: "方向", href: "#focus" },
  { label: "方式", href: "#approach" },
  { label: "联系", href: "#contact" },
];

const principles = [
  {
    index: "01",
    icon: Compass,
    title: "先理解，再表达",
    description: "从真实问题出发，让每个视觉选择都有清晰的理由。",
  },
  {
    index: "02",
    icon: Layers3,
    title: "简单，但不单薄",
    description: "把结构、动效与细节放在同一条体验曲线上。",
  },
  {
    index: "03",
    icon: Zap,
    title: "持续打磨",
    description: "性能、可访问性与完成度，同样是设计的一部分。",
  },
];

const focusItems: FocusItem[] = [
  {
    index: "01",
    eyebrow: "Web experience",
    title: "数字体验",
    description:
      "从信息结构到交互动效，构建清晰、耐看且真正好用的网页体验。",
    icon: Layers3,
    visual: "product",
    tags: ["React", "TypeScript", "UI / UX"],
  },
  {
    index: "02",
    eyebrow: "Creative code",
    title: "创意编程",
    description:
      "用 Canvas、CSS 与交互逻辑，让页面拥有自己的节奏、生命与性格。",
    icon: Orbit,
    visual: "orbit",
    tags: ["Canvas", "Motion", "Interaction"],
  },
  {
    index: "03",
    eyebrow: "Open source",
    title: "开源与分享",
    description:
      "通过公开实践记录学习过程，让作品可复用，也让知识持续流动。",
    icon: Code2,
    visual: "code",
    tags: ["GitHub", "Learning", "Sharing"],
  },
];

const processItems = [
  { index: "01", icon: Search, title: "感知", subtitle: "Understand" },
  { index: "02", icon: Box, title: "构建", subtitle: "Prototype" },
  { index: "03", icon: Sparkles, title: "打磨", subtitle: "Refine" },
  { index: "04", icon: Rocket, title: "交付", subtitle: "Ship" },
];

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, [query]);

  return matches;
}

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // The fallback below handles browsers with restricted clipboard access.
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand("copy");
  helper.remove();
  return copied;
}

function LocalClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 tabular-nums" aria-label="上海当前时间">
      <Clock3 size={14} aria-hidden="true" />
      Shanghai <span className="text-white/85">{time || "--:--:--"}</span>
    </span>
  );
}

function SectionMarker({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/40">
      <span className="text-mint-400">{index}</span>
      <span className="h-px w-8 bg-white/15" />
      <span>{label}</span>
    </div>
  );
}

function FocusCardVisual({ visual }: { visual: FocusItem["visual"] }) {
  if (visual === "product") {
    return (
      <div className="relative grid h-full place-items-center overflow-hidden">
        <div className="absolute inset-x-10 bottom-0 top-12 rounded-t-2xl border border-white/10 bg-white/[0.035] shadow-2xl backdrop-blur-md">
          <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
            <i className="size-1.5 rounded-full bg-coral-500" />
            <i className="size-1.5 rounded-full bg-amber-300/70" />
            <i className="size-1.5 rounded-full bg-mint-400" />
            <span className="ml-2 h-1 w-16 rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-[70px_1fr] gap-3 p-3">
            <div className="space-y-2">
              <span className="block h-1.5 w-10 rounded-full bg-mint-400/70" />
              <span className="block h-1 w-12 rounded-full bg-white/10" />
              <span className="block h-1 w-8 rounded-full bg-white/10" />
            </div>
            <div className="space-y-2">
              <span className="block h-1.5 w-4/5 rounded-full bg-white/20" />
              <span className="block h-1 w-full rounded-full bg-white/10" />
              <span className="block h-1 w-3/4 rounded-full bg-white/10" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <span className="h-8 rounded-lg border border-mint-400/20 bg-mint-400/[0.06]" />
                <span className="h-8 rounded-lg border border-white/10 bg-white/[0.035]" />
              </div>
            </div>
          </div>
        </div>
        <span className="absolute right-5 top-5 rounded-full border border-mint-400/20 bg-mint-400/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-widest text-mint-300">
          Live
        </span>
      </div>
    );
  }

  if (visual === "orbit") {
    return (
      <div className="relative grid h-full place-items-center overflow-hidden">
        <div className="card-orbit card-orbit--one" />
        <div className="card-orbit card-orbit--two" />
        <div className="card-orbit card-orbit--three" />
        <div className="relative grid size-24 place-items-center rounded-full border border-white/10 bg-ink-950/70 shadow-glow backdrop-blur-2xl">
          <Orbit className="size-8 text-mint-400" strokeWidth={1.25} />
          <span className="absolute -bottom-6 font-mono text-[8px] uppercase tracking-[0.24em] text-white/35">
            in motion
          </span>
        </div>
        <span className="absolute bottom-5 left-5 font-mono text-[8px] tracking-widest text-white/25">
          X 114.06 / Y 22.54
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full items-center overflow-hidden px-6">
      <div className="w-full rounded-2xl border border-white/10 bg-ink-950/65 p-4 font-mono shadow-2xl backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between text-[9px] text-white/30">
          <span>experience.tsx</span>
          <span className="text-mint-400">03</span>
        </div>
        <div className="space-y-2.5 text-[10px] leading-none">
          <div className="flex items-center gap-1.5">
            <span className="text-coral-400">const</span>
            <span className="text-ice-400">idea</span>
            <span className="text-white/30">=</span>
            <span className="h-1 w-12 rounded-full bg-mint-400/30" />
          </div>
          <div className="flex items-center gap-1.5 pl-4">
            <span className="text-white/25">01</span>
            <span className="h-1 w-16 rounded-full bg-white/20" />
            <span className="h-1 w-9 rounded-full bg-coral-500/50" />
          </div>
          <div className="flex items-center gap-1.5 pl-4">
            <span className="text-white/25">02</span>
            <span className="h-1 w-10 rounded-full bg-ice-400/40" />
            <span className="h-1 w-20 rounded-full bg-white/10" />
          </div>
          <div className="flex items-center gap-1.5 pl-4">
            <span className="text-white/25">03</span>
            <span className="h-1 w-20 rounded-full bg-mint-400/40" />
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            <span className="text-white/20">{"}"}</span>
            <span className="h-1 w-8 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
      <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] font-mono text-xs text-mint-400">
        {"{}"}
      </span>
    </div>
  );
}

function FocusCard({
  item,
  index,
  reduceMotion,
  finePointer,
}: {
  item: FocusItem;
  index: number;
  reduceMotion: boolean;
  finePointer: boolean;
}) {
  const Icon = item.icon;
  const shellRef = useRef<HTMLDivElement>(null);

  const tilt = (event: ReactPointerEvent<HTMLElement>) => {
    if (!finePointer || reduceMotion || !shellRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    shellRef.current.style.transform = `perspective(900px) rotateX(${
      y * -4
    }deg) rotateY(${x * 5}deg) translate3d(0,-4px,0)`;
  };

  const resetTilt = () => {
    if (shellRef.current) shellRef.current.style.transform = "";
  };

  return (
    <article
      className="reveal group h-full"
      style={{ transitionDelay: `${index * 90}ms` }}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      data-cursor
    >
      <div
        ref={shellRef}
        className="card-shell glass-card flex h-full flex-col overflow-hidden rounded-[28px]"
      >
        <div className="relative h-64 overflow-hidden border-b border-white/[0.07] bg-[linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.012))]">
          <FocusCardVisual visual={item.visual} />
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-6 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
            <span>{item.index}</span>
            <Icon className="size-4 text-mint-400/80" aria-hidden="true" />
            <span>{item.eyebrow}</span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.035em] text-white">
            {item.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-white/48">
            {item.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] text-white/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
export default function App() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const { notify } = useToast();
  const progressRef = useRef<HTMLDivElement>(null);
  const heroArtRef = useRef<HTMLDivElement>(null);
  const [headerCompact, setHeaderCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showBootScreen, setShowBootScreen] = useState(true);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(top / max, 0), 1) : 0;
      const nextCompact = top > 32;
      setHeaderCompact((current) => (current === nextCompact ? current : nextCompact));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -7% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    const heroArt = heroArtRef.current;
    if (!heroArt || reduceMotion || !finePointer) return;

    const move = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 14;
      heroArt.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [finePointer, reduceMotion]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowBootScreen(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  function moveMagnet<T extends HTMLElement>(event: ReactPointerEvent<T>) {
    if (!finePointer || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.13;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function resetMagnet<T extends HTMLElement>(event: ReactPointerEvent<T>) {
    event.currentTarget.style.transform = "";
  }

  async function handleCopy() {
    const success = await copyText("JohnsonBrain");
    if (success) {
      setCopied(true);
      notify({
        title: "用户名已复制",
        description: "JohnsonBrain 已写入剪贴板。",
        variant: "success",
      });
      return;
    }

    notify({
      title: "复制失败",
      description: "请手动复制 JohnsonBrain。",
      variant: "error",
    });
  }

  return (
    <div className="page-shell relative min-h-screen overflow-x-clip">
      {showBootScreen ? (
        <div className="boot-screen" aria-hidden="true">
          <div className="flex items-baseline gap-2 font-display text-3xl font-black tracking-[-0.075em] sm:text-4xl">
            <span className="boot-word">JOHNSON</span>
            <span className="boot-word text-mint-400">BRAIN</span>
          </div>
          <div className="boot-track">
            <span />
          </div>
        </div>
      ) : null}

      <a className="skip-link" href="#main">
        跳到主要内容
      </a>

      <div className="noise-layer" aria-hidden="true" />
      <AmbientField reduceMotion={reduceMotion} />
      <CursorLayer enabled={finePointer && !reduceMotion} />

      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <header
        className={`site-header ${headerCompact ? "is-compact" : ""}`}
        data-header
      >
        <a
          href="#top"
          className="brand-link flex min-w-0 items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint-400"
          aria-label="JohnsonBrain 首页"
          onPointerMove={moveMagnet}
          onPointerLeave={resetMagnet}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.055] font-display text-sm font-black tracking-[-0.08em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.08)]">
            JB<span className="text-mint-400">.</span>
          </span>
          <span className="hidden text-xs font-semibold leading-4 tracking-[-0.01em] text-white sm:block">
            JohnsonBrain
            <small className="block font-mono text-[8px] font-normal uppercase tracking-[0.17em] text-white/35">
              Creative developer
            </small>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-xs text-white/52 transition hover:bg-white/[0.055] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <a
            href="https://github.com/JohnsonBrain"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.045] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-white/65 transition hover:border-mint-400/30 hover:text-white sm:flex"
            onPointerMove={moveMagnet}
            onPointerLeave={resetMagnet}
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint-400 opacity-45" />
              <span className="relative inline-flex size-1.5 rounded-full bg-mint-400" />
            </span>
            Open to ideas
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.045] text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "关闭导航" : "打开导航"}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          className={`mobile-nav md:hidden ${menuOpen ? "is-open" : ""}`}
          aria-label="移动端导航"
        >
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-white/65 transition hover:bg-white/[0.055] hover:text-white"
            >
              <span>{item.label}</span>
              <span className="font-mono text-[9px] text-white/25">
                0{index + 1}
              </span>
            </a>
          ))}
        </nav>
      </header>

      <main id="main" className="relative z-10">
        <section
          id="top"
          className="mx-auto flex min-h-[100svh] w-full max-w-[1500px] flex-col justify-center px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-14 lg:pt-36"
        >
          <div className="reveal mb-12 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/38 lg:mb-16">
            <span>Creative developer</span>
            <span className="h-px w-10 bg-white/15" />
            <span className="hidden sm:inline">Based in China</span>
            <span className="hidden h-px w-10 bg-white/15 sm:block" />
            <span className="inline-flex items-center gap-1.5 text-white/30">
              <MapPin size={11} className="text-coral-400" aria-hidden="true" />
              Shanghai
            </span>
          </div>

          <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(360px,.72fr)] lg:gap-10">
            <div>
              <p className="reveal mb-5 flex items-center gap-2 text-xs text-mint-300/75">
                <Sparkles size={14} aria-hidden="true" />
                Ideas, shaped into experiences.
              </p>
              <h1
                className="reveal max-w-[900px] font-display text-[clamp(4.2rem,10.8vw,10.4rem)] font-semibold leading-[0.82] tracking-[-0.085em] text-white"
                style={{ transitionDelay: "70ms" }}
                aria-label="把灵感写成体验"
              >
                <span className="block text-white/92">把灵感</span>
                <span className="hero-title-gradient block">
                  <em className="not-italic text-mint-400">写</em>成体验
                  <span className="ml-1 text-coral-500">.</span>
                </span>
              </h1>

              <div
                className="reveal mt-10 flex max-w-3xl flex-col gap-6 border-t border-white/[0.09] pt-7 sm:mt-14 sm:flex-row sm:items-end sm:justify-between"
                style={{ transitionDelay: "160ms" }}
              >
                <p className="max-w-md text-base leading-8 text-white/50">
                  在代码与设计之间，构建清晰、灵动且令人记住的数字体验。
                  <span className="mt-2 block text-sm text-white/28">
                    React · TypeScript · Motion · Interaction
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="https://github.com/JohnsonBrain"
                    target="_blank"
                    rel="noreferrer"
                    className="primary-button group"
                    onPointerMove={moveMagnet}
                    onPointerLeave={resetMagnet}
                  >
                    <CodeXml size={17} aria-hidden="true" />
                    <span>浏览 GitHub</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#about"
                    className="text-link inline-flex items-center gap-2 text-xs font-semibold text-white/50 transition hover:text-white"
                  >
                    继续探索
                    <ArrowDown size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div
              ref={heroArtRef}
              className="hero-art relative min-h-[430px] sm:min-h-[560px] lg:min-h-[620px]"
              aria-hidden="true"
            >
              <div className="orbit-aura" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="orbit-stage">
                  <div className="orbit-ring orbit-ring--one">
                    <span />
                  </div>
                  <div className="orbit-ring orbit-ring--two">
                    <span />
                  </div>
                  <div className="orbit-ring orbit-ring--three">
                    <span />
                  </div>
                  <div className="orbit-core">
                    <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-white/32">
                      JB / 26
                    </span>
                    <strong className="my-2 font-display text-7xl font-light leading-none text-mint-400 sm:text-8xl">
                      ∞
                    </strong>
                    <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-white/42">
                      Ideas in motion
                    </span>
                  </div>
                </div>
              </div>

              <div className="floating-chip floating-chip--top animate-float-soft">
                <span className="size-1.5 rounded-full bg-mint-400 shadow-[0_0_12px_#c5ff78]" />
                BUILD WITH CURIOSITY
              </div>
              <div className="floating-chip floating-chip--bottom">
                <span>SCROLL TO EXPLORE</span>
                <span className="font-mono text-white/30">01—04</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-white/[0.07] pt-5 text-[9px] font-medium uppercase tracking-[0.18em] text-white/28 lg:mt-16">
            <button
              type="button"
              className="inline-flex items-center gap-2 transition hover:text-white/60"
              onClick={() =>
                notify({
                  title: "准备好了",
                  description: "向下滚动，看看正在构建的方向。",
                  variant: "info",
                })
              }
            >
              <span className="scroll-track">
                <span />
              </span>
              Scroll
            </button>
            <LocalClock />
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...Array(2)].flatMap((_, groupIndex) =>
              ["DESIGN", "CODE", "MOTION", "CURIOSITY", "CRAFT", "DETAIL"].map(
                (word) => (
                  <span
                    key={`${groupIndex}-${word}`}
                    className="flex items-center"
                  >
                    {word}
                    <Sparkles className="mx-8 size-3 text-mint-400/45" />
                  </span>
                ),
              ),
            )}
          </div>
        </div>
        <section
          id="about"
          className="section-shell mx-auto w-full max-w-[1500px] px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44"
        >
          <SectionMarker index="01" label="About" />
          <div className="mt-10 grid gap-14 lg:grid-cols-[1.4fr_.6fr] lg:gap-24">
            <div className="reveal">
              <h2 className="max-w-5xl font-display text-[clamp(2.85rem,6.2vw,6.9rem)] font-medium leading-[0.95] tracking-[-0.06em] text-white">
                把复杂的问题，
                <br />
                整理成
                <em className="font-serif font-normal text-mint-400">清晰</em>
                而有
                <em className="font-serif font-normal text-coral-400">质感</em>
                的体验。
              </h2>
              <p className="mt-10 max-w-2xl text-base leading-8 text-white/48 sm:text-lg">
                我关注代码与设计相遇的地方。喜欢用克制但有记忆点的视觉语言，
                把真实的意图转换成清楚、自然、带一点惊喜的数字产品。
              </p>
            </div>
            <div
              className="reveal flex flex-col justify-end"
              style={{ transitionDelay: "110ms" }}
            >
              <div className="glass-card rounded-3xl p-6">
                <MousePointer2
                  className="mb-8 size-5 text-mint-400"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="text-sm leading-7 text-white/55">
                  一个页面首先应该好用，然后才是好看。剩下的，是恰到好处的节奏、
                  质感和让人愿意多停留一秒的细节。
                </p>
                <div className="mt-7 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                  <span className="size-1.5 rounded-full bg-mint-400 shadow-[0_0_14px_#c5ff78]" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                    Open to thoughtful ideas
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-24 grid border-y border-white/[0.08] md:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.index}
                  className="reveal principle-cell md:border-r md:last:border-r-0"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-mint-400">
                      {principle.index}
                    </span>
                    <Icon
                      size={17}
                      strokeWidth={1.4}
                      className="text-white/32"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-16 font-display text-xl font-semibold tracking-[-0.025em] text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-7 text-white/42">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="focus"
          className="relative mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
          <SectionMarker index="02" label="Focus" />
          <div className="reveal mt-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-4xl font-display text-[clamp(2.8rem,6vw,6.2rem)] font-medium leading-[0.96] tracking-[-0.055em] text-white">
              三个方向，
              <br />
              同一种
              <em className="font-serif font-normal text-mint-400">好奇心</em>。
            </h2>
            <p className="max-w-xs text-sm leading-7 text-white/40 lg:text-right">
              从想法到落地，关注结构、表达与体验之间的连接。
            </p>
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-3">
            {focusItems.map((item, index) => (
              <FocusCard
                key={item.index}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
                finePointer={finePointer}
              />
            ))}
          </div>
        </section>

        <section
          id="approach"
          className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
          <div className="glass-card overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-14">
            <div className="reveal flex flex-col gap-7 border-b border-white/[0.08] pb-10 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionMarker index="03" label="Approach" />
                <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
                  从问题，到完成度。
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-white/38">
                每一步都保持透明。快速形成方向，认真验证细节，让最终结果经得起使用。
              </p>
            </div>

            <div className="mt-4 grid md:grid-cols-4">
              {processItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.index}
                    className="reveal process-item group relative border-b border-white/[0.08] py-10 last:border-b-0 md:border-b-0 md:border-r md:px-5 md:last:border-r-0"
                    style={{ transitionDelay: `${index * 70}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] text-white/28">
                        {item.index}
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-white/15 transition group-hover:translate-x-1 group-hover:text-mint-400"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-12 grid size-12 place-items-center rounded-2xl border border-white/[0.09] bg-white/[0.04] text-mint-400 transition group-hover:border-mint-400/25 group-hover:bg-mint-400/[0.07]">
                      <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <strong className="mt-6 block font-display text-2xl font-semibold tracking-[-0.03em] text-white">
                      {item.title}
                    </strong>
                    <small className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-white/26">
                      {item.subtitle}
                    </small>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <section
          id="contact"
          className="mx-auto w-full max-w-[1500px] px-3 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-28"
        >
          <div className="contact-panel relative overflow-hidden rounded-[30px] border border-white/[0.09] p-6 sm:rounded-[44px] sm:p-12 lg:p-16">
            <div className="contact-orbit" aria-hidden="true">
              <span>AVAILABLE FOR COLLABORATION — AVAILABLE FOR COLLABORATION — </span>
            </div>

            <div className="relative z-10">
              <SectionMarker index="04" label="Say hello" />
              <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
                <div className="reveal">
                  <p className="mb-5 flex items-center gap-2 text-xs text-mint-300/65">
                    <Sparkles size={14} aria-hidden="true" />
                    有一个有趣的想法？
                  </p>
                  <h2 className="font-display text-[clamp(4rem,10vw,9.5rem)] font-semibold leading-[0.82] tracking-[-0.085em] text-white">
                    一起把它
                    <br />
                    <em className="font-serif font-normal text-mint-400">
                      做出来。
                    </em>
                  </h2>
                </div>

                <div
                  className="reveal relative z-10 flex flex-col gap-3 sm:flex-row lg:flex-col"
                  style={{ transitionDelay: "120ms" }}
                >
                  <a
                    href="https://github.com/JohnsonBrain"
                    target="_blank"
                    rel="noreferrer"
                    className="primary-button justify-center"
                    onPointerMove={moveMagnet}
                    onPointerLeave={resetMagnet}
                  >
                    <CodeXml size={17} aria-hidden="true" />
                    前往 GitHub
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="secondary-button justify-center"
                    onPointerMove={moveMagnet}
                    onPointerLeave={resetMagnet}
                  >
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                    {copied ? "已复制" : "JohnsonBrain"}
                  </button>
                </div>
              </div>
            </div>

            <a
              href="#top"
              className="absolute bottom-6 right-6 z-20 grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white/55 transition hover:-translate-y-1 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400 sm:bottom-9 sm:right-9"
              aria-label="返回顶部"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col gap-8 px-5 pb-10 pt-12 text-xs text-white/30 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div className="flex items-center gap-4">
          <span className="grid size-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] font-display text-sm font-black tracking-[-0.08em] text-white/75">
            JB<span className="text-mint-400">.</span>
          </span>
          <p>
            以好奇心驱动，持续创造。
            <span className="mt-1 block text-white/18">
              Designed &amp; built with care.
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.15em]">
          <span>© {new Date().getFullYear()} JohnsonBrain</span>
          <span className="hidden h-3 w-px bg-white/10 sm:block" />
          <span>React + TypeScript + Vite</span>
        </div>
      </footer>
    </div>
  );
}