"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
} from "framer-motion";
import type {
  Transition,
  Variants,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { OriginButton } from "./components/origin-button";
import { ShinyButton } from "./components/shiny-button";

type CursorProps = {
  attachToParent?: boolean;
  children: ReactNode;
  className?: string;
  variants?: Variants;
  transition?: Transition;
};

const defaultCursorVariants: Variants = {
  initial: {
    scale: 0.3,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
  },
  exit: {
    scale: 0.3,
    opacity: 0,
  },
};

const defaultCursorTransition: Transition = {
  duration: 0.15,
  ease: "easeOut",
};

export function Cursor({
  attachToParent = false,
  children,
  className = "",
  variants = defaultCursorVariants,
  transition = defaultCursorTransition,
}: CursorProps) {
  const markerRef = useRef<HTMLSpanElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    const showCursor = () => setIsVisible(true);
    const hideCursor = () => setIsVisible(false);

    if (attachToParent) {
      const parent = markerRef.current?.parentElement;
      if (!parent) return;

      const moveCursor = (event: MouseEvent) => {
        const bounds = parent.getBoundingClientRect();
        cursorX.set(event.clientX - bounds.left);
        cursorY.set(event.clientY - bounds.top);
        setIsVisible(true);
      };

      parent.addEventListener("mousemove", moveCursor);
      parent.addEventListener("mouseenter", showCursor);
      parent.addEventListener("mouseleave", hideCursor);

      return () => {
        parent.removeEventListener("mousemove", moveCursor);
        parent.removeEventListener("mouseenter", showCursor);
        parent.removeEventListener("mouseleave", hideCursor);
      };
    }

    const moveWindowCursor = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);
    };

    window.addEventListener("mousemove", moveWindowCursor);
    window.addEventListener("blur", hideCursor);
    document.documentElement.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveWindowCursor);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
    };
  }, [attachToParent, cursorX, cursorY]);

  return (
    <>
      <span
        ref={markerRef}
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="custom-cursor"
            className={className}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
            style={{
              position: attachToParent ? "absolute" : "fixed",
              top: 0,
              left: 0,
              x: cursorX,
              y: cursorY,
              pointerEvents: "none",
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

type Particle = {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  fadeStart: number;
  fadingOut: boolean;
};

export default function MinimalHero() {

    const downloadResume = () => {
    const link = document.createElement("a");

    link.href = `${import.meta.env.BASE_URL}FranklinMayad_Resume.pdf`;
    link.download = "Franklin-Mayad-Resume.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openGmail = () => {
  const email = "frankelinmayad@gmail.com";

  const subject = encodeURIComponent(
    "Career Opportunity – UI/UX Designer / Front-End Developer"
  );

    const body = encodeURIComponent(`Hi Franklin,

  I came across your portfolio and would like to discuss a potential opportunity with you.

  Company:
  Position:
  Employment Type:
  Work Setup:
  Location:
  Preferred Time for a Call:

  Please let me know if you are interested and available for a short conversation.

  Best regards,
  [Name]
  [Position / Company]`);

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
  };



  const rootRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;

    if (!root || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let particles: Particle[] = [];
    let animationFrame = 0;
    let width = 0;
    let height = 0;

    const makeParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: Math.random() * 0.16 + 0.055,
      opacity: Math.random() * 0.34 + 0.08,
      fadeStart: performance.now() + Math.random() * 1500 + 300,
      fadingOut: false,
    });

    const resetParticle = (particle: Particle) => {
      const next = makeParticle();
      particle.x = next.x;
      particle.y = height + Math.random() * 30;
      particle.speed = next.speed;
      particle.opacity = next.opacity;
      particle.fadeStart = next.fadeStart;
      particle.fadingOut = false;
    };

    const initialiseParticles = () => {
      const particleCount = Math.min(
        190,
        Math.max(52, Math.floor((width * height) / 9800)),
      );
      particles = Array.from({ length: particleCount }, makeParticle);
    };

    const resizeCanvas = () => {
      const bounds = root.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      initialiseParticles();
    };

    const drawParticles = (time: number) => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.y -= particle.speed;

        if (!particle.fadingOut && time > particle.fadeStart) {
          particle.fadingOut = true;
        }

        if (particle.fadingOut) {
          particle.opacity -= 0.0014;
        }

        if (particle.y < -4 || particle.opacity <= 0) {
          resetParticle(particle);
        }

        context.fillStyle = `rgba(244, 244, 245, ${particle.opacity})`;
        context.fillRect(
          particle.x,
          particle.y,
          Math.random() * 0.55 + 0.35,
          Math.random() * 2.1 + 0.8,
        );
      });

      animationFrame = window.requestAnimationFrame(drawParticles);
    };

    const updatePointer = (event: PointerEvent) => {
      if (coarsePointer) return;

      const rootBounds = root.getBoundingClientRect();
      root.style.setProperty(
        "--pointer-x",
        `${event.clientX - rootBounds.left}px`,
      );
      root.style.setProperty(
        "--pointer-y",
        `${event.clientY - rootBounds.top}px`,
      );
      root.style.setProperty("--pointer-opacity", "1");

      const title = titleRef.current;
      if (!title) return;

      const titleBounds = title.getBoundingClientRect();
      root.style.setProperty(
        "--title-pointer-x",
        `${event.clientX - titleBounds.left}px`,
      );
      root.style.setProperty(
        "--title-pointer-y",
        `${event.clientY - titleBounds.top}px`,
      );
    };

    const hidePointer = () => {
      root.style.setProperty("--pointer-opacity", "0");
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(root);
    root.addEventListener("pointermove", updatePointer);
    root.addEventListener("pointerleave", hidePointer);
    resizeCanvas();

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(drawParticles);
    }

    return () => {
      resizeObserver.disconnect();
      root.removeEventListener("pointermove", updatePointer);
      root.removeEventListener("pointerleave", hidePointer);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const renderTitle = () => (
    <>
      <span>Franklin.</span>
      <span>Mayad</span>
    </>
  );

  return (
    <section ref={rootRef} className="minimal-root" aria-labelledby="hero-title">
      <style>{`
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

.minimal-root,
.minimal-root * {
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.minimal-root {
  --minimal-bg: #050505;
  --minimal-fg: #f4f4f5;
  --minimal-muted: #8d8d96;
  --minimal-line: rgba(255, 255, 255, 0.085);
  --minimal-blue: #5c74ff;
  --cursor-accent: 255, 45, 45;
  --cursor-glow-radius: 100px;
  --pointer-x: 50%;
  --pointer-y: 50%;
  --title-pointer-x: 50%;
  --title-pointer-y: 50%;
  --pointer-opacity: 0;
  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 100svh;
  overflow: hidden;
  background: var(--minimal-bg);
  color: var(--minimal-fg);
  font-family: "Inter", ui-sans-serif, system-ui, sans-serif;
}

.minimal-grid,
.minimal-grid-highlight,
.minimal-glow,
.minimal-noise,
.minimal-particle-canvas {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.minimal-grid,
.minimal-grid-highlight {
  background-image:
    linear-gradient(to right, var(--minimal-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--minimal-line) 1px, transparent 1px);
  background-size: 20% 100%, 100% 30%;
  background-position: center;
}

.minimal-grid {
  z-index: -5;
  opacity: 0.64;
}

.minimal-grid-highlight {
  z-index: -4;
  opacity: var(--pointer-opacity);
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.22) 1px, transparent 1px);
  -webkit-mask-image: radial-gradient(circle 240px at var(--pointer-x) var(--pointer-y), #000 0%, transparent 72%);
  mask-image: radial-gradient(circle 240px at var(--pointer-x) var(--pointer-y), #000 0%, transparent 72%);
  transition: opacity 240ms ease;
}

.minimal-glow {
  background: radial-gradient(
    circle var(--cursor-glow-radius) at var(--pointer-x) var(--pointer-y),
    rgba(var(--cursor-accent), 0.16),
    rgba(var(--cursor-accent), 0.055) 38%,
    transparent 72%
  );
}

.minimal-noise {
  z-index: -1;
  opacity: 0.18;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E");
  mix-blend-mode: soft-light;
}

.minimal-particle-canvas {
  z-index: -2;
  width: 100%;
  height: 100%;
  opacity: 0.52;
  mix-blend-mode: screen;
}

.minimal-custom-cursor {
  z-index: 100;
  will-change: transform;
}

.minimal-custom-cursor-ring {
  position: relative;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(var(--cursor-accent), 0.92);
  border-radius: 50%;
  background: rgba(var(--cursor-accent), 0.06);
  box-shadow:
    0 0 18px rgba(var(--cursor-accent), 0.3),
    inset 0 0 10px rgba(var(--cursor-accent), 0.1);
  backdrop-filter: blur(1px);
}

.minimal-custom-cursor-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #f4f4f5;
  box-shadow: 0 0 8px rgba(var(--cursor-accent), 0.95);
}

@media (pointer: fine) {
  .minimal-root,
  .minimal-root button,
  .minimal-root a {
    cursor: none;
  }
}

.minimal-header {
  position: absolute;
  z-index: 5;
  top: 0;
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  min-height: 86px;
  padding: 0 clamp(24px, 3.4vw, 64px);
  border-bottom: 1px solid var(--minimal-line);
}

.minimal-brand,
.minimal-nav-button,
.minimal-scroll-cue {
  appearance: none;
  border: 0;
  font: inherit;
  cursor: pointer;
}

.minimal-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  justify-self: start;
  padding: 8px 0;
  color: var(--minimal-fg);
  background: transparent;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.18em;
}

.minimal-brand-mark {
  display: block;
  width: 21px;
  height: 21px;
  flex: 0 0 21px;
  object-fit: contain;
  filter: drop-shadow(0 0 7px rgba(var(--cursor-accent), 0.38));
}

.minimal-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(22px, 3vw, 48px);
}

.minimal-nav-button {
  position: relative;
  padding: 10px 0;
  background: transparent;
  color: #9b9ba3;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  transition: color 180ms ease;
}

.minimal-nav-button::after {
  content: "";
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 3px;
  height: 1px;
  background: var(--minimal-fg);
  transition: right 180ms ease;
}

.minimal-nav-button:hover,
.minimal-nav-button:focus-visible {
  color: var(--minimal-fg);
}

.minimal-nav-button:hover::after,
.minimal-nav-button:focus-visible::after {
  right: 0;
}

.minimal-header-cta {
  justify-self: end;
}

.minimal-header-cta .minimal-origin-button {
  --origin-button-fill: #ffffff;
  appearance: none;
  height: 40px;
  min-width: 132px;
  padding: 0 22px;
  border: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 999px;
  background: transparent;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  box-shadow: 0 0 0 rgba(255, 255, 255, 0);
  transition:
    color 240ms ease,
    border-color 240ms ease,
    box-shadow 240ms ease;
}

.minimal-header-cta .minimal-origin-button[data-fill-active="true"] {
  border-color: #ffffff;
  color: #070707;
  box-shadow: 0 0 26px rgba(255, 255, 255, 0.18);
}

.minimal-header-cta .minimal-origin-button:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.7);
  outline-offset: 3px;
}

.minimal-header-cta .minimal-origin-button:disabled {
  opacity: 0.5;
}

.minimal-hero {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100svh;
  padding: 132px clamp(24px, 5vw, 96px) 118px;
  text-align: center;
}

.minimal-hero-inner {
  width: min(100%, 1740px);
}

.minimal-status {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 22px;
  color: #96969f;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.minimal-status-dot {
  background: #7185ff;
  box-shadow: 0 0 14px rgba(113, 133, 255, 0.9);
}

.minimal-status-dot::after {
  border: 1px solid rgba(113, 133, 255, 0.34);
}
.minimal-kicker {
  margin: 0 0 clamp(17px, 1.7vw, 27px);
  color: #a0a0a8;
  font-size: clamp(15px, 0.74vw, 13px);
  font-weight: 500;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.minimal-title-wrap {
  position: relative;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
}

.minimal-title {
  display: flex;
  justify-content: center;
  margin: 0;
  color: #f1f1f2;
  font-size: clamp(72px, 10.4vw, 176px);
  font-weight: 600;
  line-height: 0.84;
  letter-spacing: -0.082em;
  white-space: nowrap;
}

.minimal-title-outline {
  position: absolute;
  inset: 0;
  color: rgb(var(--cursor-accent));
  text-shadow: 0 0 28px rgba(var(--cursor-accent), 0.24);
  clip-path: circle(
    var(--cursor-glow-radius) at
      var(--title-pointer-x)
      var(--title-pointer-y)
  );
  opacity: var(--pointer-opacity);
  pointer-events: none;
  transition: opacity 220ms ease;
}

.minimal-description {
  margin: clamp(27px, 2.6vw, 43px) auto 0;
  max-width: 1120px;
  color: #92929b;
  font-size: clamp(14px, 1.04vw, 18px);
  font-weight: 400;
  line-height: 1.65;
  letter-spacing: -0.012em;
}

.minimal-description-line {
  display: block;
}

.minimal-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-top: clamp(29px, 3vw, 47px);
}

.minimal-actions .minimal-hire-action {
  min-width: 170px;
  min-height: 60px;
  padding: 0 38px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.minimal-bottom-rail {
  position: absolute;
  z-index: 5;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 70px;
  padding: 0 clamp(24px, 3.4vw, 64px);
  border-top: 1px solid var(--minimal-line);
  color: #66666e;
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.minimal-scroll-cue {
  padding: 12px 18px;
  background: transparent;
  color: #777780;
  font-size: 9px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition: color 180ms ease;
}

.minimal-scroll-cue:hover,
.minimal-scroll-cue:focus-visible {
  color: var(--minimal-fg);
}

@keyframes minimal-pulse {
  0% { transform: scale(0.7); opacity: 0.9; }
  70%, 100% { transform: scale(1.7); opacity: 0; }
}

@media (max-width: 960px) {
  .minimal-header {
    grid-template-columns: 1fr auto;
  }

  .minimal-nav {
    justify-self: end;
  }

  .minimal-header-cta {
    display: none;
  }

  .minimal-title {
    font-size: clamp(68px, 14.5vw, 132px);
  }

  .minimal-description {
    max-width: 760px;
  }
}

@media (max-width: 700px) {
  .minimal-header {
    min-height: 70px;
    padding: 0 20px;
  }

  .minimal-brand {
    gap: 8px;
    font-size: 11px;
  }

  .minimal-brand-mark {
    width: 18px;
    height: 18px;
    flex-basis: 18px;
  }

  .minimal-nav {
    gap: 0;
  }

  .minimal-nav-button:not(:first-child) {
    display: none;
  }

  .minimal-hero {
    padding: 108px 20px 98px;
  }

  .minimal-status {
    margin-bottom: 18px;
    font-size: 8px;
  }

  .minimal-kicker {
    margin-bottom: 20px;
    font-size: 9px;
    letter-spacing: 0.19em;
  }

  .minimal-title-wrap {
    width: 100%;
  }

  .minimal-title {
    flex-direction: column;
    align-items: center;
    font-size: clamp(64px, 21vw, 102px);
    line-height: 0.82;
    letter-spacing: -0.075em;
    white-space: normal;
  }

  .minimal-title-outline {
    display: none;
  }

  .minimal-description {
    max-width: 520px;
    margin-top: 30px;
    font-size: 13px;
    line-height: 1.65;
  }

  .minimal-description-line {
    display: inline;
  }

  .minimal-actions {
    flex-direction: column;
    gap: 10px;
    margin-top: 30px;
  }

  .minimal-actions .minimal-hire-action {
    width: min(100%, 250px);
  }

  .minimal-bottom-rail {
    min-height: 58px;
    padding: 0 20px;
  }

  .minimal-scroll-cue {
    display: none;
  }

}

@media (pointer: coarse) {
  .minimal-grid-highlight,
  .minimal-glow,
  .minimal-title-outline,
  .minimal-custom-cursor {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .minimal-status-dot::after {
    animation: none;
  }

  .minimal-particle-canvas {
    display: none;
  }

  .minimal-nav-button::after {
    transition: none;
  }
}
      `}</style>

      <div className="minimal-grid" aria-hidden="true" />
      <div className="minimal-grid-highlight" aria-hidden="true" />
      <div className="minimal-glow" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="minimal-particle-canvas"
        aria-hidden="true"
      />
      <div className="minimal-noise" aria-hidden="true" />

      <Cursor attachToParent className="minimal-custom-cursor">
        <span className="minimal-custom-cursor-ring" aria-hidden="true">
          <span className="minimal-custom-cursor-dot" />
        </span>
      </Cursor>

      <header className="minimal-header">
        <button
          className="minimal-brand"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <img
            className="minimal-brand-mark"
            src={`${import.meta.env.BASE_URL}icon.png`}
            alt=""
            aria-hidden="true"
          />
          FRANKLIN
        </button>

        <nav className="minimal-nav" aria-label="Main navigation">
          <button
            className="minimal-nav-button"
            type="button"
            onClick={() => scrollToSection("selected-work")}
          >
            WORK
          </button>
          <button
            className="minimal-nav-button"
            type="button"
            onClick={() => scrollToSection("about")}
          >
            ABOUT
          </button>
          <button
            className="minimal-nav-button"
            type="button"
            onClick={() => scrollToSection("contact")}
          >
            CONTACT
          </button>
        </nav>

        <div className="minimal-header-cta">
        <OriginButton
          className="minimal-origin-button"
          type="button"
          onClick={downloadResume}
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="15"
            viewBox="0 0 24 24"
            width="15"
          >
            <path
              d="M12 3v11m0 0 4-4m-4 4-4-4M5 18v1a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>

          Resume
        </OriginButton>
        </div>
      </header>

      <main className="minimal-hero">
        <div className="minimal-hero-inner">
          <p className="minimal-status">
            <span className="minimal-status-dot" aria-hidden="true" />
            Available for select projects
          </p>

          <p className="minimal-kicker">
            UI/UX Designer&nbsp; • &nbsp;Front-End Developer
          </p>

          <div className="minimal-title-wrap">
            <h1 ref={titleRef} className="minimal-title" id="hero-title">
              {renderTitle()}
            </h1>
            <div
              className="minimal-title minimal-title-outline"
              aria-hidden="true"
            >
              {renderTitle()}
            </div>
          </div>

          <p className="minimal-description">
            <span className="minimal-description-line">
              I design clear, intuitive digital products and turn validated
              ideas into working interfaces—
            </span>
            <span className="minimal-description-line">
              using AI to research, explore, and iterate faster.
            </span>
          </p>

          <div className="minimal-actions">
            <ShinyButton
              className="minimal-hire-action"
              label="Send Email"
              onClick={openGmail}
              fillColor="##151006"
              labelColor="#f5ffff"
              accentColor="#f50b0b"
              accentSoftColor="#ff0000"
              cornerRadius={999}
              sweepDuration={5}
            />
          </div>
        </div>
      </main>

      <footer className="minimal-bottom-rail">
        <button
          className="minimal-scroll-cue"
          type="button"
          onClick={() => scrollToSection("selected-work")}
        >
          Scroll to explore&nbsp; ↓
        </button>
      </footer>
    </section>
  );
}
