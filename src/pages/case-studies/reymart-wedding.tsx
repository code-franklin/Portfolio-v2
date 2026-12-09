type ReymartWeddingProps = {
  onBack: () => void;
};

const REYMART_ASSETS = {
  mainPoster: "/projects/reymart-wedding/media/main-poster.png",
  video: "/projects/reymart-wedding/media/reymart-blocker.mp4",
  videoFallback: "/projects/reymart-wedding/media/cover-fallback.png",
  couplePoster: "/projects/reymart-wedding/media/poster1.png",
  colorPalette: "/projects/reymart-wedding/media/color-palette.png",
  weddingScreen1: "/projects/reymart-wedding/media/wedding-screen-1.png",
  weddingScreen2: "/projects/reymart-wedding/media/wedding-screen-2.png",
  weddingScreen3: "/projects/reymart-wedding/media/wedding-screen-3.png",
  weddingScreen4: "/projects/reymart-wedding/media/wedding-screen-4.png",
};

export default function ReymartWedding({
  onBack,
}: ReymartWeddingProps) {
  return (
    <main className="reymart-wedding-page">
      <style>{`
        .reymart-wedding-page,
        .reymart-wedding-page * {
          box-sizing: border-box;
        }

        .reymart-wedding-page {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #ffffff;
        }

        .reymart-wedding-back {
          position: fixed;
          z-index: 30;
          top: 24px;
          left: 24px;
          display: grid;
          width: 42px;
          height: 42px;
          place-items: center;
          padding: 0;
          border: 1px solid rgba(73, 50, 40, 0.15);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          box-shadow: 0 8px 24px rgba(80, 47, 35, 0.14);
          color: #4b3a33;
          font: 700 22px/1 Arial, Helvetica, sans-serif;
          cursor: pointer;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition:
            transform 180ms ease,
            background-color 180ms ease,
            box-shadow 180ms ease;
        }

        .reymart-wedding-back:hover {
          transform: translateY(-2px);
          background: #ffffff;
          box-shadow: 0 12px 30px rgba(80, 47, 35, 0.2);
        }

        .reymart-wedding-back:focus-visible {
          outline: 3px solid #eb7e51;
          outline-offset: 3px;
        }

        .reymart-wedding-full-image {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
        }

        .reymart-wedding-video-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #ffffff;
        }

        .reymart-wedding-video {
          display: block;
          width: 100%;
          height: 100%;
          border: 0;
          background: #ffffff;
          object-fit: cover;
        }

        .reymart-wedding-palette {
          display: block;
          width: calc(100% - 32px);
          max-width: none;
          height: auto;
          margin: 22px 16px 24px;
          object-fit: contain;
        }

        .reymart-wedding-screens {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: start;
          gap: 12px 8px;
          width: 100%;
          padding: 0 10px 30px;
          background: #ffffff;
        }

        .reymart-wedding-screen {
          display: block;
          width: 100%;
          min-width: 0;
          height: auto;
          margin: 0;
          object-fit: contain;
        }

        @media (max-width: 640px) {
          .reymart-wedding-back {
            top: 14px;
            left: 14px;
            width: 38px;
            height: 38px;
            font-size: 20px;
          }

          .reymart-wedding-palette {
            width: calc(100% - 20px);
            margin: 14px 10px 16px;
          }

          .reymart-wedding-screens {
            gap: 8px 4px;
            padding: 0 5px 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reymart-wedding-back {
            transition: none;
          }
        }
      `}</style>

      <button
        className="reymart-wedding-back"
        type="button"
        onClick={onBack}
        aria-label="Back to selected work"
      >
        ←
      </button>

      <img
        className="reymart-wedding-full-image"
        src={REYMART_ASSETS.mainPoster}
        alt="Reymart and Jay Anne wedding title design"
        decoding="async"
      />

      <section
        className="reymart-wedding-video-frame"
        aria-label="Reymart and Jay Anne wedding video"
      >
        <video
          className="reymart-wedding-video"
          src={REYMART_ASSETS.video}
          poster={REYMART_ASSETS.videoFallback}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          Your browser does not support the video element.
        </video>
      </section>

      <img
        className="reymart-wedding-full-image"
        src={REYMART_ASSETS.couplePoster}
        alt="Reymart and Jay Anne wedding couple poster"
        loading="lazy"
        decoding="async"
      />

      <img
        className="reymart-wedding-palette"
        src={REYMART_ASSETS.colorPalette}
        alt="Wedding design color palette"
        loading="lazy"
        decoding="async"
      />

      <section
        className="reymart-wedding-screens"
        aria-label="Wedding photo booth screen designs"
      >
        <img
          className="reymart-wedding-screen"
          src={REYMART_ASSETS.weddingScreen2}
          alt="Wedding screen layout two"
          loading="lazy"
          decoding="async"
        />

        <img
          className="reymart-wedding-screen"
          src={REYMART_ASSETS.weddingScreen3}
          alt="Wedding screen layout three"
          loading="lazy"
          decoding="async"
        />

        <img
          className="reymart-wedding-screen"
          src={REYMART_ASSETS.weddingScreen1}
          alt="Wedding screen layout one"
          loading="lazy"
          decoding="async"
        />

        <img
          className="reymart-wedding-screen"
          src={REYMART_ASSETS.weddingScreen4}
          alt="Wedding screen layout four"
          loading="lazy"
          decoding="async"
        />
      </section>
    </main>
  );
}
