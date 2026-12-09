type FelicityBirthdayProps = {
  onBack: () => void;
};

const MEDIA_PATH = "/projects/felicity-birthday/media";

const media = {
  poster1: `${MEDIA_PATH}/poster1.png`,
  poster2: `${MEDIA_PATH}/poster2.png`,
  poster3: `${MEDIA_PATH}/poster3.png`,
  poster4: `${MEDIA_PATH}/poster4.png`,
  poster5: `${MEDIA_PATH}/poster5.png`,
  poster6: `${MEDIA_PATH}/poster6.png`,
  trailer: `${MEDIA_PATH}/trailer.mp4`,
  titleVideo: `${MEDIA_PATH}/1.mp4`,
  rosesVideo: `${MEDIA_PATH}/2.mp4`,
  blueBillsVideo: `${MEDIA_PATH}/3.mp4`,
  giftsVideo: `${MEDIA_PATH}/4.mp4`,
};

export default function FelicityBirthday({
  onBack,
}: FelicityBirthdayProps) {
  return (
    <main className="felicity-birthday">
      <style>{`
        .felicity-birthday,
        .felicity-birthday * {
          box-sizing: border-box;
        }

        .felicity-birthday {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #020705;
        }

        .felicity-birthday__back {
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
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
          cursor: pointer;
          transition: transform 160ms ease, background 160ms ease;
        }

        .felicity-birthday__back:hover {
          transform: translateX(-2px);
          background: #ffffff;
        }

        .felicity-birthday__back:focus-visible {
          outline: 3px solid rgba(87, 216, 165, 0.92);
          outline-offset: 3px;
        }

        .felicity-birthday__back svg {
          width: 17px;
          height: 17px;
        }

        .felicity-birthday__media,
        .felicity-birthday__video {
          display: block;
          width: 100%;
          height: auto;
          margin: 0;
        }

        .felicity-birthday__video {
          background: #020705;
        }

        .felicity-birthday__motion-grid {
          display: grid;
          width: 100%;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0;
          overflow: hidden;
          background: #020705;
        }

        .felicity-birthday__motion-grid-main {
          grid-column: 1 / -1;
        }

        @media (max-width: 640px) {
          .felicity-birthday__back {
            width: 28px;
            height: 28px;
          }

          .felicity-birthday__back svg {
            width: 15px;
            height: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .felicity-birthday__back {
            transition: none;
          }
        }
      `}</style>

      <button
        type="button"
        className="felicity-birthday__back"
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
        className="felicity-birthday__media"
        src={media.poster1}
        alt="Felicity Mayad 18th birthday event poster"
      />

      <video
        className="felicity-birthday__video"
        src={media.trailer}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Felicity Mayad 18th birthday trailer"
      />

      <img
        className="felicity-birthday__media"
        src={media.poster2}
        alt="Felicity Mayad 18th birthday portrait poster"
        loading="lazy"
      />

      <img
        className="felicity-birthday__media"
        src={media.poster3}
        alt="Felicity Mayad birthday title poster"
        loading="lazy"
      />

      <img
        className="felicity-birthday__media"
        src={media.poster4}
        alt="Felicity Mayad 18 Roses poster"
        loading="lazy"
      />

      <img
        className="felicity-birthday__media"
        src={media.poster5}
        alt="Felicity Mayad 18 Blue Bills poster"
        loading="lazy"
      />

      <img
        className="felicity-birthday__media"
        src={media.poster6}
        alt="Felicity Mayad 18 Gifts poster"
        loading="lazy"
      />

      <section
        className="felicity-birthday__motion-grid"
        aria-label="Felicity Mayad animated birthday titles"
      >
        <video
          className="felicity-birthday__video felicity-birthday__motion-grid-main"
          src={media.titleVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Felicity Mayad animated title"
        />

        <video
          className="felicity-birthday__video"
          src={media.rosesVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Animated 18 Roses title"
        />

        <video
          className="felicity-birthday__video"
          src={media.blueBillsVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Animated 18 Blue Bills title"
        />

        <video
          className="felicity-birthday__video"
          src={media.giftsVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Animated 18 Gifts title"
        />
      </section>
    </main>
  );
}
