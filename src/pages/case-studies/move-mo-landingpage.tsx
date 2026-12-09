type MoveMoLandingPageProps = {
  onBack: () => void;
};

const MOVE_MO_LANDING_PAGE =
  "/projects/move-mo-landingpage/media/Web.png";

const MOVE_MO_LANDING_PAGE_FALLBACK =
  "/projects/move-mo-landingpage/media/Web.jpg";

export default function MoveMoLandingPage({
  onBack,
}: MoveMoLandingPageProps) {
  return (
    <main className="move-mo-landingpage-page">
      <style>{`
        .move-mo-landingpage-page,
        .move-mo-landingpage-page * {
          box-sizing: border-box;
        }

        .move-mo-landingpage-page {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #000;
        }

        .move-mo-landingpage-image {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
          object-fit: contain;
        }

        .move-mo-landingpage-back {
          position: fixed;
          z-index: 10;
          top: 24px;
          left: 24px;
          display: inline-flex;
          min-height: 42px;
          align-items: center;
          padding: 0 16px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 999px;
          background: rgba(0, 0, 0, 0.58);
          color: #fff;
          font: 600 14px/1 Arial, Helvetica, sans-serif;
          cursor: pointer;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .move-mo-landingpage-back:hover {
          background: rgba(0, 0, 0, 0.78);
        }

        .move-mo-landingpage-back:focus-visible {
          outline: 2px solid #13f60b;
          outline-offset: 3px;
        }

        @media (max-width: 640px) {
          .move-mo-landingpage-back {
            top: 14px;
            left: 14px;
            min-height: 38px;
            padding-inline: 14px;
          }
        }
      `}</style>

      <button
        className="move-mo-landingpage-back"
        type="button"
        onClick={onBack}
      >
        ← Back
      </button>

      <img
        className="move-mo-landingpage-image"
        src={MOVE_MO_LANDING_PAGE}
        alt="Move Mo full landing page design"
        onError={(event) => {
          const image = event.currentTarget;

          if (!image.src.endsWith("/Web.jpg")) {
            image.src = MOVE_MO_LANDING_PAGE_FALLBACK;
          }
        }}
      />
    </main>
  );
}
