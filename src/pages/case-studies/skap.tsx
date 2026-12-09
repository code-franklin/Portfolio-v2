type SkapProps = {
  onBack: () => void;
};

const MEDIA_PATH = "/projects/skap/media";

const media = {
  mainSection: `${MEDIA_PATH}/main-section.png`,
  video: `${MEDIA_PATH}/skap.mp4`,
};

export default function Skap({ onBack }: SkapProps) {
  return (
    <main className="skap-case-study">
      <style>{`
        .skap-case-study,
        .skap-case-study * {
          box-sizing: border-box;
        }

        .skap-case-study {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #03050c;
        }

        .skap-case-study__back {
          position: fixed;
          z-index: 10;
          top: clamp(16px, 2.4vw, 32px);
          left: clamp(16px, 2.4vw, 32px);
          display: grid;
          width: 32px;
          height: 32px;
          padding: 0;
          place-items: center;
          border: 0;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.94);
          color: #18181b;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22);
          cursor: pointer;
          transition: transform 160ms ease, background 160ms ease;
        }

        .skap-case-study__back:hover {
          transform: translateX(-2px);
          background: #ffffff;
        }

        .skap-case-study__back:focus-visible {
          outline: 3px solid rgba(46, 183, 255, 0.92);
          outline-offset: 3px;
        }

        .skap-case-study__back svg {
          width: 17px;
          height: 17px;
        }

        .skap-case-study__media,
        .skap-case-study__video {
          display: block;
          width: 100%;
          height: auto;
          margin: 0;
        }

        .skap-case-study__video {
          background: #07172a;
        }

        @media (max-width: 640px) {
          .skap-case-study__back {
            width: 28px;
            height: 28px;
          }

          .skap-case-study__back svg {
            width: 15px;
            height: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skap-case-study__back {
            transition: none;
          }
        }
      `}</style>

      <button
        type="button"
        className="skap-case-study__back"
        onClick={onBack}
        aria-label="Back to selected work"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <img
        className="skap-case-study__media"
        src={media.mainSection}
        alt="Serbisyong Kabataan Ang Pagsasanay main presentation"
      />

      <video
        className="skap-case-study__video"
        src={media.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Serbisyong Kabataan Ang Pagsasanay motion presentation"
      />
    </main>
  );
}
