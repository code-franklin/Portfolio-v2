type LspuWebsiteProps = {
  onBack: () => void;
};

const LSPU_ASSETS = {
  background: "/projects/lspu-website/media/bg-lspu-stars.gif",
  backgroundFallback: "/projects/lspu-website/media/bg-lspu-stars(1).gif",
  laptop: "/projects/lspu-website/media/laptop-mockup.png",
  tiktok: "/projects/lspu-website/media/tiktok-logo.png",
  tiktokButtonIcon: "/projects/lspu-website/media/TT-logo.png",
  hearts: "/projects/lspu-website/media/hearts.png",
  webpage: "/projects/lspu-website/media/lspu-webpage.jpg",
  webpageFallback: "/projects/lspu-website/media/lspu-webpage.webp",
  video: "/projects/lspu-website/media/lspu-video.mp4",
};

// Palitan ito ng mismong TikTok profile link mo.
const TIKTOK_PROFILE_URL = "https://www.tiktok.com/@franklin.mayad";

export default function LspuWebsite({ onBack }: LspuWebsiteProps) {
  return (
    <main className="lspu-showcase">
      <style>{`
        .lspu-showcase,
        .lspu-showcase * {
          box-sizing: border-box;
        }

        .lspu-showcase {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #020508;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
        }

        .lspu-hero {
          position: relative;
          isolation: isolate;
          width: 100%;
          height: 100svh;
          min-height: 620px;
          overflow: hidden;
        }

        .lspu-background {
          position: absolute;
          z-index: -3;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          filter: brightness(0.78) saturate(1.08);
        }

        .lspu-hero {
          position: relative;
          isolation: isolate;
          z-index: 1;
          width: 100%;
          height: 100svh;
          min-height: 620px;
          overflow: visible; /* ito ang importante */
        }

        .lspu-laptop {
          position: absolute;
          z-index: 3;
          bottom: -100px; /* manatili */
          left: 50%;
          display: block;
          width: min(81vw, 1553px);
          max-width: none;
          height: auto;
          transform: translateX(-49%);
          filter: drop-shadow(0 28px 40px rgba(0, 0, 0, 0.32));
          user-select: none;
        }

        .lspu-webpage-section {
          position: relative;
          z-index: 0;
          width: 100%;
          margin: 0;
          padding-top: 100px; /* space para sa lumampas na laptop */
          overflow: hidden;
          background: #000;
        }

        .lspu-view-count {
          position: absolute;
          z-index: 1;
          top: 35px;
          left: 50%;
          width: 100%;
          margin: 0;
          transform: translateX(-50%);
          background: linear-gradient(180deg, #2d9cff 2%, #0876de 92%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          font-size: clamp(96px, 10.75vw, 208px);
          font-weight: 900;
          letter-spacing: -0.067em;
          line-height: 0.84;
          text-align: center;
          white-space: nowrap;
          -webkit-text-fill-color: transparent;
        }

        .lspu-laptop {
          position: absolute;
          z-index: 3;
          bottom: -100px; /* para hindi maputol */
          left: 50%;
          display: block;
          width: min(81vw, 1553px);
          max-width: none;
          height: auto;
          transform: translateX(-49%);
          filter: drop-shadow(0 28px 40px rgba(0, 0, 0, 0.32));
          user-select: none;
        }

        .lspu-social-proof {
          position: absolute;
          z-index: 4;
          top: 24.8%;
          right: 2vw;
          display: flex;
          width: min(25.7vw, 493px);
          align-items: center;
          flex-direction: column;
          pointer-events: none;
        }

        .lspu-tiktok {
          display: block;
          width: min(17.1vw, 328px);
          max-width: none;
          height: auto;
        }

        .lspu-hearts {
          display: block;
          width: min(25.7vw, 493px);
          max-width: none;
          height: auto;
          margin-top: -85px;
          filter: drop-shadow(0 0 18px rgba(255, 37, 60, 0.4));
        }

        .lspu-likes {
          margin: -64px 0 0;
          color: #fff;
          font-size: clamp(28px, 2.3vw, 46px);
          font-weight: 900;
          letter-spacing: -0.035em;
          line-height: 1;
          text-align: center;
          text-shadow: 0 5px 18px rgba(0, 0, 0, 0.7);
          white-space: nowrap;
        }

        .lspu-tiktok-profile-link {
          position: relative;
          display: inline-flex;
          min-height: 58px;
          width: min(22vw, 360px);
          align-items: center;
          justify-content: center;
          gap: 13px;
          margin-top: 30px;
          padding: 0 22px;
          border: 2px solid transparent;
          border-radius: 999px;
          background:
            linear-gradient(rgba(4, 7, 12, 0.92), rgba(4, 7, 12, 0.92)) padding-box,
            linear-gradient(100deg, #25f4ee 5%, #25f4ee 25%, #fe2c55 78%, #ff3d79 100%) border-box;
          box-shadow:
            -10px 0 24px rgba(37, 244, 238, 0.18),
            10px 0 24px rgba(254, 44, 85, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
          color: #fff;
          font-size: clamp(15px, 1.05vw, 20px);
          font-weight: 800;
          line-height: 1;
          text-decoration: none;
          white-space: nowrap;
          pointer-events: auto;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition:
            transform 180ms ease,
            box-shadow 180ms ease,
            background 180ms ease;
        }

        .lspu-tiktok-profile-link:hover {
          transform: translateY(-3px) scale(1.015);
          box-shadow:
            -12px 0 32px rgba(37, 244, 238, 0.32),
            12px 0 32px rgba(254, 44, 85, 0.34),
            inset 0 1px 0 rgba(255, 255, 255, 0.14);
        }

        .lspu-tiktok-profile-link:focus-visible {
          outline: 3px solid #fff;
          outline-offset: 4px;
        }

        .lspu-tiktok-link-icon {
          display: block;
          width: 32px;
          height: 32px;
          flex: 0 0 32px;
          border-radius: 50%;
          object-fit: cover;
          filter: drop-shadow(0 0 8px rgba(37, 244, 238, 0.22));
        }

        .lspu-external-link-icon {
          width: 20px;
          height: 20px;
          flex: 0 0 auto;
        }

        .lspu-back {
          position: fixed;
          z-index: 20;
          top: 22px;
          left: 22px;
          display: inline-flex;
          min-height: 42px;
          align-items: center;
          padding: 0 16px;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 999px;
          background: rgba(0, 0, 0, 0.48);
          color: #fff;
          font: 600 14px/1 Arial, Helvetica, sans-serif;
          cursor: pointer;
          opacity: 0.76;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: opacity 160ms ease, background 160ms ease;
        }

        .lspu-back:hover,
        .lspu-back:focus-visible {
          background: rgba(0, 0, 0, 0.76);
          opacity: 1;
        }

        .lspu-back:focus-visible {
          outline: 2px solid #198fff;
          outline-offset: 3px;
        }

        .lspu-webpage-section {
          width: 100%;
          margin: 0;
          padding-top: 80px; /* dagdagan para mas bumaba */
          overflow: hidden;
          background: #000000;
        }

        .lspu-webpage {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
          object-fit: contain;
        }

        .lspu-video {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
          border: 0;
          background: #000000;
          object-fit: contain;
        }

        @media (max-width: 1050px) {
          .lspu-view-count {
            top: 13%;
            font-size: 11.5vw;
          }

          .lspu-laptop {
          bottom: 0;
          width: 88vw;
          transform: translateX(-50%);
          }

          .lspu-social-proof {
            top: 30%;
            right: 1vw;
          }
        }

        @media (max-width: 720px) {
          .lspu-hero {
            min-height: 720px;
          }

          .lspu-view-count {
            top: 16%;
            font-size: 14.8vw;
          }

          .lspu-laptop {
            bottom: 11%;
            width: 118vw;
          }

          .lspu-social-proof {
            top: auto;
            right: 0;
            bottom: 1.5%;
            width: 100%;
            flex-direction: row;
            justify-content: center;
          }

          .lspu-tiktok {
            width: 132px;
          }

          .lspu-hearts {
            width: 200px;
            margin: 0 -38px 0 -30px;
          }

          .lspu-likes {
            margin: 0;
            font-size: 25px;
          }

          .lspu-social-proof {
            flex-wrap: wrap;
            row-gap: 8px;
          }

          .lspu-tiktok-profile-link {
            min-height: 48px;
            width: min(78vw, 310px);
            margin-top: 6px;
            padding-inline: 18px;
            font-size: 15px;
          }

          .lspu-tiktok-link-icon {
            width: 27px;
            height: 27px;
            flex-basis: 27px;
          }

          .lspu-back {
            top: 14px;
            left: 14px;
            min-height: 38px;
            padding-inline: 14px;
          }
        }
      `}</style>

      <button className="lspu-back" type="button" onClick={onBack}>
        ← Back
      </button>

      <section className="lspu-hero" aria-label="LSPU website showcase">
        <img
          className="lspu-background"
          src={LSPU_ASSETS.background}
          alt=""
          aria-hidden="true"
          onError={(event) => {
            const image = event.currentTarget;

            if (!image.src.endsWith("/bg-lspu-stars(1).gif")) {
              image.src = LSPU_ASSETS.backgroundFallback;
            }
          }}
        />

        <h1 className="lspu-view-count">425.2k Views</h1>

        <img
          className="lspu-laptop"
          src={LSPU_ASSETS.laptop}
          alt="Laguna State Polytechnic University website displayed on a laptop"
        />

        <aside className="lspu-social-proof" aria-label="TikTok engagement">
          <img
            className="lspu-tiktok"
            src={LSPU_ASSETS.tiktok}
            alt="TikTok"
          />
          <img
            className="lspu-hearts"
            src={LSPU_ASSETS.hearts}
            alt=""
            aria-hidden="true"
          />
          <p className="lspu-likes">60.7K Likes</p>

          <a
            className="lspu-tiktok-profile-link"
            href={TIKTOK_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View my TikTok profile in a new tab"
          >
            <img
              className="lspu-tiktok-link-icon"
              src={LSPU_ASSETS.tiktokButtonIcon}
              alt=""
              aria-hidden="true"
            />
            <span>View TikTok Profile</span>
            
          </a>
        </aside>
      </section>

      <section className="lspu-webpage-section" aria-label="LSPU full website design">
        <img
          className="lspu-webpage"
          src={LSPU_ASSETS.webpage}
          alt="Full Laguna State Polytechnic University website design"
          loading="lazy"
          onError={(event) => {
            const image = event.currentTarget;

            if (!image.src.endsWith("/lspu-webpage.webp")) {
              image.src = LSPU_ASSETS.webpageFallback;
            }
          }}
        />

        <video
          className="lspu-video"
          src={LSPU_ASSETS.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Laguna State Polytechnic University website video showcase"
        >
          Your browser does not support the video element.
        </video>
      </section>
    </main>
  );
}
