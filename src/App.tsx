import {
  useLayoutEffect,
  useRef,
} from "react";

import MinimalHero from "./hero";
import CaseStudies from "./cover-images";

import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import ProjectEmpty from "./case-study-contents";

function PortfolioHome() {
  const showcaseRef = useRef<HTMLElement | null>(null);

  const location = useLocation();

  useLayoutEffect(() => {
    const storageKey =
      `portfolio-scroll:${location.key}`;

    const savedPosition =
      sessionStorage.getItem(storageKey);

    if (savedPosition === null) return;

    const scrollY = Number(savedPosition);

    if (!Number.isFinite(scrollY)) return;

    // Restore before the browser paints the homepage.
    window.scrollTo({
      top: scrollY,
      left: 0,
      behavior: "auto",
    });
  }, [location.key]);

useLayoutEffect(() => {
  const showcase = showcaseRef.current;

  if (!showcase) return;

  let animationFrame = 0;

  const clamp = (
    value: number,
    min: number,
    max: number
  ) => Math.min(Math.max(value, min), max);

  const updateScrollAnimation = () => {
    animationFrame = 0;

    const heroLayer =
      showcase.querySelector<HTMLElement>(
        ".portfolio-hero-layer"
      );

    if (!heroLayer) return;

    const heroHeight = Math.max(
      heroLayer.offsetHeight,
      1
    );

    const scrolledDistance = Math.max(
      -showcase.getBoundingClientRect().top,
      0
    );

    /*
     * Normal muna ang scroll.
     * Kapag 50% na ang hero, saka magsisimula
     * ang fade.
     */
const fadeStart = heroHeight * 0.5;
const fadeEnd = heroHeight * 0.9;

    const rawProgress = clamp(
      (scrolledDistance - fadeStart) /
        (fadeEnd - fadeStart),
      0,
      1
    );

    const progress =
      rawProgress *
      rawProgress *
      (3 - 2 * rawProgress);

    showcase.style.setProperty(
      "--hero-opacity",
      `${1 - progress}`
    );

    heroLayer.style.pointerEvents =
      progress > 0.98 ? "none" : "auto";
  };

  const requestScrollUpdate = () => {
    if (animationFrame) return;

    animationFrame =
      window.requestAnimationFrame(
        updateScrollAnimation
      );
  };

  updateScrollAnimation();

  window.addEventListener(
    "scroll",
    requestScrollUpdate,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    requestScrollUpdate
  );

  return () => {
    window.removeEventListener(
      "scroll",
      requestScrollUpdate
    );

    window.removeEventListener(
      "resize",
      requestScrollUpdate
    );

    if (animationFrame) {
      window.cancelAnimationFrame(
        animationFrame
      );
    }
  };
}, []);



  return (
    <main className="portfolio-page">
      <style>{`
        .portfolio-page {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          background: #0a0a0a;
        }

        .portfolio-showcase {
          --hero-opacity: 1;


          position: relative;
          width: 100%;

          background: #0a0a0a;
        }

        .portfolio-hero-layer {
          /*
          * Relative na, hindi sticky.
          * Kaya normal itong sasabay sa scroll.
          */
          position: relative;
          z-index: 1;

          width: 100%;
          height: 100vh;
          height: 100svh;
          min-height: 720px;

          margin-bottom: 0;

          overflow: hidden;
          opacity: var(--hero-opacity);

          will-change: opacity;
        }


        .portfolio-hero-layer .minimal-root {
          position: relative !important;
          inset: auto !important;

          width: 100% !important;
          height: 100% !important;
          min-height: 100% !important;
        }

        .portfolio-cases-layer {
          position: relative;
          z-index: 2;

          margin-top: 0;

          background: #0a0a0a;

          opacity: 1;
          filter: none;
        }

        @media (max-width: 768px) {
          .portfolio-hero-layer {
            min-height: 640px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-hero-layer {
            position: relative;
            top: auto;

            margin-bottom: 0;

            opacity: 1 !important;
            will-change: auto;
          }
}

      `}</style>

      <section
        ref={showcaseRef}
        className="portfolio-showcase"
      >
        <div className="portfolio-hero-layer">
          <MinimalHero />
        </div>

        <div className="portfolio-cases-layer">
          <CaseStudies />
        </div>
      </section>
    </main>
    
  );
  
}
function App() {
  return (
    <BrowserRouter>
      <PortfolioRoutes />
    </BrowserRouter>
  );
}

function PortfolioRoutes() {
  const location = useLocation();

  const isCaseStudy =
    location.pathname.startsWith("/work/");

  return (
    <>
      {/*
       * Keep the homepage mounted behind the case study.
       * Its exact scroll position therefore never gets lost.
       */}
      <div
        className="portfolio-home-route"
        aria-hidden={isCaseStudy}
      >
        <PortfolioHome />
      </div>

      {isCaseStudy && (
        <div
          key={location.pathname}
          className="portfolio-case-study-route"
        >
          <Routes location={location}>
            <Route
              path="/work/:slug"
              element={<ProjectEmpty />}
            />
          </Routes>
        </div>
      )}

      <style>{`
        .portfolio-home-route {
          width: 100%;
          min-height: 100vh;
        }

        .portfolio-case-study-route {
          position: fixed;
          inset: 0;
          z-index: 9999;

          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-gutter: stable;

          background: #0a0a0a;
        }
      `}</style>
    </>
  );
}

export default App;
