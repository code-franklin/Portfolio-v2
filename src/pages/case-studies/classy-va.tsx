type ClassyVaCaseStudyProps = {
  onBack: () => void;
};

const CLASSY_VA_ASSETS = {
  logo: "/projects/classy-va/media/logo.png",
  oldWebsite: "/projects/classy-va/media/old-website.png",
  wireframes: "/projects/classy-va/media/wireframes.png",
  landingPage: "/projects/classy-va/media/landing-page.png",
};

export default function ClassyVaCaseStudy({ onBack }: ClassyVaCaseStudyProps) {
  return (
    <main className="classy-va-page">
      <style>{`
        .classy-va-page,
        .classy-va-page * {
          box-sizing: border-box;
        }

        .classy-va-page {
          --classy-gold: #b8a25d;
          --classy-text: #202020;
          min-height: 100vh;
          overflow-x: hidden;
          background: #ffffff;
          color: var(--classy-text);
          font-family: Arial, Helvetica, sans-serif;
        }

        .classy-va-page img {
          display: block;
          max-width: 100%;
        }

        .classy-va-back {
          position: fixed;
          z-index: 20;
          top: 24px;
          left: 28px;
          border: 0;
          background: transparent;
          color: #171717;
          font: 600 15px/1 Arial, Helvetica, sans-serif;
          cursor: pointer;
        }

        .classy-va-shell {
          width: min(calc(100% - 64px), 1180px);
          margin-inline: auto;
        }

        .classy-va-hero {
          padding: clamp(90px, 10vw, 150px) 0 clamp(110px, 13vw, 190px);
          text-align: center;
        }

        .classy-va-logo {
          width: min(72vw, 430px);
          margin: 0 auto;
          object-fit: contain;
        }

        .classy-va-brief {
          max-width: 720px;
          margin: clamp(80px, 10vw, 135px) auto 0;
          font-size: clamp(1.05rem, 1.7vw, 1.4rem);
          font-style: italic;
          font-weight: 600;
          line-height: 1.35;
        }

        .classy-va-section {
          padding: 0 0 clamp(105px, 13vw, 185px);
        }

        .classy-va-label {
          margin: 0 0 clamp(42px, 5vw, 70px);
          color: var(--classy-gold);
          font-size: clamp(1rem, 1.5vw, 1.25rem);
          font-weight: 600;
          line-height: 1.3;
          text-align: center;
        }

        .classy-va-image {
          width: 100%;
          margin-inline: auto;
          object-fit: contain;
        }

        .classy-va-old-website {
          width: min(100%, 1120px);
        }

        .classy-va-wireframes {
          width: min(100%, 1120px);
        }

        .classy-va-final {
          padding-bottom: 0;
        }

        .classy-va-final .classy-va-shell {
          width: 100%;
          max-width: none;
        }

        .classy-va-landing-page {
          width: 100%;
          max-width: none;
        }

        @media (max-width: 640px) {
          .classy-va-back {
            top: 17px;
            left: 17px;
          }

          .classy-va-shell {
            width: min(calc(100% - 28px), 540px);
          }

          .classy-va-hero {
            padding-top: 82px;
          }

          .classy-va-logo {
            width: min(82vw, 330px);
          }

          .classy-va-brief {
            margin-top: 72px;
          }

          .classy-va-final .classy-va-shell {
            width: 100%;
          }
        }
      `}</style>

      <button className="classy-va-back" type="button" onClick={onBack}>
        ← Back
      </button>

      <header className="classy-va-hero">
        <div className="classy-va-shell">
          <img
            className="classy-va-logo"
            src={CLASSY_VA_ASSETS.logo}
            alt="ClassyVA logo"
          />

          <p className="classy-va-brief">
            “My client is an owner of VA Agency”<br />
            He is busy and no have time to redesign his website
          </p>
        </div>
      </header>

      <section className="classy-va-section">
        <div className="classy-va-shell">
          <h2 className="classy-va-label">Old Website</h2>
          <img
            className="classy-va-image classy-va-old-website"
            src={CLASSY_VA_ASSETS.oldWebsite}
            alt="ClassyVA old website screens"
            loading="lazy"
          />
        </div>
      </section>

      <section className="classy-va-section">
        <div className="classy-va-shell">
          <h2 className="classy-va-label">Planning / Wireframing / User Journey</h2>
          <img
            className="classy-va-image classy-va-wireframes"
            src={CLASSY_VA_ASSETS.wireframes}
            alt="ClassyVA planning, wireframes, user journey, and UX findings"
            loading="lazy"
          />
        </div>
      </section>

      <section className="classy-va-section classy-va-final">
        <div className="classy-va-shell">
          <h2 className="classy-va-label">Final Design</h2>
          <img
            className="classy-va-image classy-va-landing-page"
            src={CLASSY_VA_ASSETS.landingPage}
            alt="ClassyVA final landing page design"
            loading="lazy"
          />
        </div>
      </section>
    </main>
  );
}
