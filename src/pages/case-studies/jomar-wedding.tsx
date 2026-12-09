type JomarWeddingProps = {
  onBack: () => void;
};

const JOMAR_ASSETS = {
  mainPoster: "/projects/jomar-wedding/media/A3.png",
  video: "/projects/jomar-wedding/media/jomar-wedding.mp4",
  videoFallback: "/projects/jomar-wedding/media/cover-fallback.png",
  weddingScreen1: "/projects/jomar-wedding/media/SCREEN-1.png",
  weddingScreen2: "/projects/jomar-wedding/media/SCREEN-2.png",
  weddingScreen3: "/projects/jomar-wedding/media/SCREEN-3.png",
  weddingScreen4: "/projects/jomar-wedding/media/SCREEN-4.png",
};

export default function JomarWedding({
  onBack,
}: JomarWeddingProps) {
  return (
    <main className="jomar-wedding-page">
      <style>{`
        .jomar-wedding-page,
        .jomar-wedding-page * {
          box-sizing: border-box;
        }

        .jomar-wedding-page {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #ffffff;
        }

        .jomar-wedding-back {
          position: fixed;
          z-index: 30;
          top: 24px;
          left: 24px;
          display: grid;
          width: 42px;
          height: 42px;
          place-items: center;
          padding: 0;
          border: 1px solid rgba(36, 86, 108, 0.14);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          box-shadow: 0 8px 24px rgba(42, 96, 120, 0.14);
          color: #1f4f64;
          font: 700 22px/1 Arial, Helvetica, sans-serif;
          cursor: pointer;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition:
            transform 180ms ease,
            background-color 180ms ease,
            box-shadow 180ms ease;
        }

        .jomar-wedding-back:hover {
          transform: translateY(-2px);
          background: #ffffff;
          box-shadow: 0 12px 30px rgba(42, 96, 120, 0.2);
        }

        .jomar-wedding-back:focus-visible {
          outline: 3px solid #69c7e6;
          outline-offset: 3px;
        }

        .jomar-wedding-main-poster {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
        }

        .jomar-wedding-video-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #ffffff;
        }

        .jomar-wedding-video {
          display: block;
          width: 100%;
          height: 100%;
          border: 0;
          background: #ffffff;
          object-fit: cover;
        }

        .jomar-wedding-screens {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: start;
          gap: 10px 8px;
          width: 100%;
          padding:
            clamp(48px, 14vw, 152px)
            clamp(8px, 2.8vw, 30px)
            clamp(36px, 8vw, 86px);
          background: #ffffff;
        }

        .jomar-wedding-screen {
          display: block;
          width: 100%;
          min-width: 0;
          height: auto;
          margin: 0;
          object-fit: contain;
        }

        @media (max-width: 640px) {
          .jomar-wedding-back {
            top: 14px;
            left: 14px;
            width: 38px;
            height: 38px;
            font-size: 20px;
          }

          .jomar-wedding-screens {
            gap: 6px 4px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .jomar-wedding-back {
            transition: none;
          }
        }
      `}</style>

      <button
        className="jomar-wedding-back"
        type="button"
        onClick={onBack}
        aria-label="Back to selected work"
      >
        ←
      </button>

      <img
        className="jomar-wedding-main-poster"
        src={JOMAR_ASSETS.mainPoster}
        alt="John Mark and Christine wedding title design"
        decoding="async"
      />

      <section
        className="jomar-wedding-video-frame"
        aria-label="John Mark and Christine wedding video"
      >
        <video
          className="jomar-wedding-video"
          src={JOMAR_ASSETS.video}
          poster={JOMAR_ASSETS.videoFallback}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          Your browser does not support the video element.
        </video>
      </section>

      <section
        className="jomar-wedding-screens"
        aria-label="Wedding photo booth screen designs"
      >
        <img
          className="jomar-wedding-screen"
          src={JOMAR_ASSETS.weddingScreen3}
          alt="Wedding screen layout three"
          loading="lazy"
          decoding="async"
        />

        <img
          className="jomar-wedding-screen"
          src={JOMAR_ASSETS.weddingScreen4}
          alt="Wedding screen layout four"
          loading="lazy"
          decoding="async"
        />

        <img
          className="jomar-wedding-screen"
          src={JOMAR_ASSETS.weddingScreen1}
          alt="Wedding screen layout one"
          loading="lazy"
          decoding="async"
        />

        <img
          className="jomar-wedding-screen"
          src={JOMAR_ASSETS.weddingScreen2}
          alt="Wedding screen layout two"
          loading="lazy"
          decoding="async"
        />
      </section>
    </main>
  );
}
