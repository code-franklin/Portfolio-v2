type TwentyYearsMemoriesProps = {
  onBack: () => void;
};

const MEDIA_PATH = "/projects/20years-memories/media";

const media = {
  mainSection: `${MEDIA_PATH}/main-section.png`,
  video: `${MEDIA_PATH}/20years-memories.mp4`,
  collage: `${MEDIA_PATH}/collage-image.png`,
  styleGuide: `${MEDIA_PATH}/style-guide.png`,
  screens: `${MEDIA_PATH}/screens.png`,
};

export default function TwentyYearsMemories({
  onBack,
}: TwentyYearsMemoriesProps) {
  return (
    <main className="twenty-years-memories">
      <style>{`
        .twenty-years-memories,
        .twenty-years-memories * {
          box-sizing: border-box;
        }

        .twenty-years-memories {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #111111;
        }

        .twenty-years-memories__back {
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
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
          cursor: pointer;
          transition: transform 160ms ease, background 160ms ease;
        }

        .twenty-years-memories__back:hover {
          transform: translateX(-2px);
          background: #ffffff;
        }

        .twenty-years-memories__back:focus-visible {
          outline: 3px solid rgba(255, 215, 105, 0.9);
          outline-offset: 3px;
        }

        .twenty-years-memories__back svg {
          width: 17px;
          height: 17px;
        }

        .twenty-years-memories__media {
          display: block;
          width: 100%;
          height: auto;
          margin: 0;
        }

        .twenty-years-memories__video {
          display: block;
          width: 100%;
          height: auto;
          margin: 0;
          background: #111111;
        }

        @media (max-width: 640px) {
          .twenty-years-memories__back {
            width: 28px;
            height: 28px;
          }

          .twenty-years-memories__back svg {
            width: 15px;
            height: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .twenty-years-memories__back {
            transition: none;
          }
        }
      `}</style>

      <button
        type="button"
        className="twenty-years-memories__back"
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
        className="twenty-years-memories__media"
        src={media.mainSection}
        alt="20 Years of Memories main presentation"
      />

      <video
        className="twenty-years-memories__video"
        src={media.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="20 Years of Memories motion presentation"
      />

      <img
        className="twenty-years-memories__media"
        src={media.collage}
        alt="20 Years of Memories event collage"
        loading="lazy"
      />

      <img
        className="twenty-years-memories__media"
        src={media.styleGuide}
        alt="20 Years of Memories style guide"
        loading="lazy"
      />

      <img
        className="twenty-years-memories__media"
        src={media.screens}
        alt="20 Years of Memories screen layouts"
        loading="lazy"
      />
    </main>
  );
}
