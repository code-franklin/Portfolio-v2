type HeanCaseStudyProps = {
  onBack: () => void;
};

const HEAN_ASSETS = {
  logo: "/projects/hean/media/logo.png",
  heroMockup: "/projects/hean/media/laptop-mobile-mockup.png",
  container: "/projects/hean/media/container.png",
  background: "/projects/hean/media/img-1.png",
  brainstorming: "/projects/hean/media/img-2.png",
  wireframing: "/projects/hean/media/img-3.png",
  discover: "/projects/hean/media/discover.png",
  define: "/projects/hean/media/define.png",
  ideate: "/projects/hean/media/ideate.png",
  design: "/projects/hean/media/design.png",
  laptop: "/projects/hean/media/laptop view.png",
  mobileOne: "/projects/hean/media/mobile-mockup-1.png",
  mobileTwo: "/projects/hean/media/mobile-mockup-2.png",
  mobileThree: "/projects/hean/media/mobile-mockup-3.png",
  uiOne: "/projects/hean/media/ui-1.png",
  uiLogin: "/projects/hean/media/ui-1-1.png",
  uiThree: "/projects/hean/media/ui-3.png",
  uiFour: "/projects/hean/media/ui-4.png",
  uiFive: "/projects/hean/media/ui-5.png",
  uiSix: "/projects/hean/media/ui-6.png",
  uiSeven: "/projects/hean/media/ui-7.png",
  blue: "/projects/hean/media/blue.png",
  black: "/projects/hean/media/black.png",
  white: "/projects/hean/media/white.png",
};

export default function HeanCaseStudy({ onBack }: HeanCaseStudyProps) {
  return (
    <main className="hean-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        .hean-page,
        .hean-page * {
          box-sizing: border-box;
        }

        .hean-page {
          --bg: #222524;
          --blue: #238cf3;
          --cyan: #13d5ff;
          --text: #f7f8f8;
          --muted: #c8cccd;
          min-height: 100vh;
          overflow-x: hidden;
          background: var(--bg);
          color: var(--text);
          font-family: "Poppins", Arial, sans-serif;
        }

        .hean-page img {
          display: block;
          max-width: 100%;
        }

        .hean-back {
          position: fixed;
          z-index: 20;
          top: 28px;
          left: 28px;
          display: inline-flex;
          min-height: 46px;
          align-items: center;
          gap: 9px;
          padding: 0 18px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 999px;
          background: rgba(24,27,26,.82);
          color: #fff;
          font: 600 15px/1 "Poppins", sans-serif;
          cursor: pointer;
          backdrop-filter: blur(12px);
        }

        .hean-wrap {
          width: min(calc(100% - 120px), 1180px);
          margin-inline: auto;
        }

        .hean-hero {
          padding: clamp(88px, 8vw, 130px) 0 clamp(100px, 10vw, 155px);
          text-align: center;
        }

        .hean-hero .hean-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hean-hero-mockup {
          width: min(100%, 900px);
          margin: -180px auto 62px; /* mas mababa */
          object-fit: contain;
          object-position: center;
        }

        .hean-title {
          max-width: 930px;
          margin: -90px auto 0;
          font-size: clamp(2.7rem, 5vw, 4.8rem);
          font-weight: 700;
          letter-spacing: -0.045em;
          line-height: 1.04;
        }

        .hean-title span {
          display: block;
          color: var(--blue);
        }

        .hean-meta {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          align-items: center;
          gap: clamp(42px, 7vw, 92px);
          width: min(100%, 1040px);
          min-height: 242px;
          margin: 54px auto 0;
          padding: 46px clamp(54px, 8vw, 112px) 52px;
          background-image: url("${HEAN_ASSETS.container}");
          background-position: center;
          background-repeat: no-repeat;
          background-size: 100% 100%;
          text-align: left;
        }

        .hean-meta dt {
          margin-bottom: 10px;
          color: var(--blue);
          font-size: clamp(1.12rem, 1.65vw, 1.4rem);
          font-weight: 600;
        }

        .hean-meta dd {
          margin: 0;
          color: var(--muted);
          font-size: clamp(1rem, 1.35vw, 1.18rem);
          line-height: 1.55;
        }

        .hean-meta ul {
          margin: 0;
          padding-left: 1.15em;
        }

        .hean-section {
          padding: clamp(90px, 10vw, 150px) 0;
        }

        .hean-blue-title {
          margin: 0;
          color: var(--blue);
          font-size: clamp(2rem, 3.2vw, 3rem);
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1.15;
          text-align: center;
        }

        .hean-background-row {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: clamp(42px, 7vw, 92px);
          align-items: center;
          margin-top: 58px;
        }

        .hean-background-row img {
          width: 100%;
          border-radius: 3px;
          object-fit: contain;
        }

        .hean-body-copy {
          margin: 0;
          color: var(--muted);
          font-size: clamp(1rem, 1.35vw, 1.18rem);
          line-height: 1.75;
        }

        .hean-body-copy + .hean-body-copy {
          margin-top: 22px;
        }

        .hean-problem-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(56px, 10vw, 140px);
          margin-top: clamp(95px, 11vw, 150px);
        }

        .hean-problem-grid h3 {
          margin: 0 0 18px;
          color: var(--blue);
          font-size: clamp(1.7rem, 2.8vw, 2.45rem);
          font-weight: 600;
        }

        .hean-process {
          margin-top: clamp(110px, 13vw, 180px);
        }

        .hean-process-list {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          max-width: 820px;
          margin: 50px auto 0;
        }

        .hean-process-item {
          display: grid;
          gap: 16px;
          justify-items: center;
          color: #fff;
          font-size: 16px;
          font-weight: 500;
        }

        .hean-process-item img {
          width: clamp(92px, 9vw, 112px);
          height: clamp(92px, 9vw, 112px);
          object-fit: contain;
        }

        .hean-brainstorming-image {
          width: min(100%, 1000px);
          margin: 58px auto 0;
          border-radius: 3px;
          object-fit: contain;
        }

        .hean-generate-label {
          display: table;
          margin: 0 auto 56px;
          padding: 10px 24px;
          background: var(--blue);
          color: #07131f;
          font-size: 18px;
          font-weight: 600;
          line-height: 1;
        }

        .hean-wireframing-image {
          width: 100%;
          margin-inline: auto;
          object-fit: contain;
        }

        .hean-final-heading {
          padding: clamp(150px, 17vw, 240px) 0 80px;
          text-align: center;
        }

        .hean-final-heading h2 {
          margin: 0;
          font-size: clamp(3.1rem, 6.4vw, 6.5rem);
          font-weight: 700;
          letter-spacing: -0.05em;
          line-height: 1;
        }

        .hean-final-heading p {
          margin: 18px 0 0;
          color: #fff;
          font-size: 15px;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .hean-brand-system {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: clamp(52px, 8vw, 120px);
          align-items: center;
        }

        .hean-logo-block {
          text-align: center;
        }

        .hean-small-label {
          margin: 0 0 26px;
          color: #fff;
          font-size: 16px;
          font-weight: 500;
        }

        .hean-logo-block img {
          width: min(100%, 560px);
          margin-inline: auto;
          object-fit: contain;
        }

        .hean-brand-side {
          display: grid;
          gap: 68px;
        }

        .hean-colors {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .hean-color img {
          width: 100%;
          aspect-ratio: 1;
          border: 1px solid rgba(255,255,255,.13);
          object-fit: cover;
        }

        .hean-color span {
          display: block;
          margin-top: 10px;
          color: #fff;
          font-size: 13px;
          text-align: center;
        }

        .hean-typography {
          display: flex;
          align-items: flex-end;
          gap: 26px;
        }

        .hean-aa {
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Arial, sans-serif;
          font-size: clamp(5rem, 8vw, 8rem);
          font-weight: 700;
          letter-spacing: -.08em;
          line-height: .78;
        }

        .hean-type-copy strong,
        .hean-type-copy span {
          display: block;
        }

        .hean-type-copy strong {
          margin-bottom: 9px;
          font-size: 24px;
        }

        .hean-type-copy span {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.7;
        }

        .hean-mobile-showcase {
          display: grid;
          gap: clamp(78px, 9vw, 130px);
          padding-top: clamp(130px, 15vw, 210px);
        }

        .hean-mobile-showcase img {
          width: min(100%, 1040px);
          margin-inline: auto;
          object-fit: contain;
        }

        .hean-laptop-section {
          padding: clamp(125px, 15vw, 215px) 0 80px;
        }

        .hean-laptop-section img {
          width: min(100%, 1160px);
          margin-inline: auto;
          object-fit: contain;
        }

        .hean-web-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          width: min(100%, 1050px);
          margin: 80px auto 0;
        }

        .hean-web-grid figure {
          display: flex;
          min-height: 250px;
          margin: 0;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #171a19;
        }

        .hean-web-grid figure:first-child {
          grid-column: 1 / -1;
          min-height: 440px;
        }

        .hean-web-grid img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        @media (max-width: 900px) {
          .hean-wrap {
            width: min(calc(100% - 56px), 760px);
          }

          .hean-background-row,
          .hean-brand-system {
            grid-template-columns: 1fr;
          }

          .hean-background-row img {
            width: min(100%, 620px);
            margin-inline: auto;
          }

          .hean-brand-side {
            grid-template-columns: 1fr 1fr;
          }

          .hean-web-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .hean-web-grid figure:first-child {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 640px) {
          .hean-back {
            top: 17px;
            left: 17px;
          }

          .hean-wrap {
            width: min(calc(100% - 34px), 540px);
          }

          .hean-hero {
            padding-top: 92px;
          }

          .hean-hero-mockup {
            margin: -72px auto 46px;
          }

          .hean-title {
            font-size: clamp(2.35rem, 11.4vw, 3.5rem);
          }

          .hean-meta,
          .hean-problem-grid,
          .hean-brand-side,
          .hean-web-grid {
            grid-template-columns: 1fr;
          }

          .hean-meta {
            gap: 26px;
            min-height: 430px;
            padding: 54px 48px;
          }

          .hean-process-list {
            grid-template-columns: repeat(2, 1fr);
            gap: 38px 22px;
          }

          .hean-colors {
            max-width: 390px;
          }

          .hean-web-grid figure,
          .hean-web-grid figure:first-child {
            grid-column: auto;
            min-height: 220px;
          }
        }
      `}</style>

      <button className="hean-back" type="button" onClick={onBack}>‹ Back</button>

      <header className="hean-hero">
        <div className="hean-wrap">
          <img
            className="hean-hero-mockup"
            src={HEAN_ASSETS.heroMockup}
            alt="HEAN mobile and laptop mockup"
          />

          <h1 className="hean-title">
            HEAN: Health Electronic Alert Network<br />Emergency Routing Hospital
            <span>Web and Mobile System</span>
          </h1>

          <dl className="hean-meta">
            <div>
              <dt>My Role</dt>
              <dd>Lead UI/UX Designer<br />Front-End Developer<br />Graphics Designer</dd>
            </div>
            <div><dt>Duration</dt><dd>4 Months</dd></div>
            <div>
              <dt>Tools</dt>
              <dd>
                <ul>
                  <li>Figma</li>
                  <li>React.js</li>
                  <li>ChatGPT</li>
                  <li>Photoshop</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="hean-section">
        <div className="hean-wrap">
          <h2 className="hean-blue-title">Background</h2>
          <div className="hean-background-row">
            <img
              src={HEAN_ASSETS.background}
              alt="Modern hospital room for the HEAN project background"
              loading="lazy"
            />
            <div>
              <p className="hean-body-copy">
                HEAN is a web and mobile emergency routing system designed to help users communicate
                an emergency, share their location, and connect with the appropriate hospital.
              </p>
              <p className="hean-body-copy">
                The experience connects patients, hospital personnel, and emergency information in
                one focused system for faster and clearer coordination.
              </p>
            </div>
          </div>

          <div className="hean-problem-grid">
            <div>
              <h3>The Problem</h3>
              <p className="hean-body-copy">
                Emergency information is often fragmented. Users may struggle to explain their
                condition, identify a hospital, or provide an accurate location during a critical moment.
              </p>
            </div>
            <div>
              <h3>Goals</h3>
              <p className="hean-body-copy">
                Create a clear emergency flow that helps users request assistance while giving hospital
                teams the information they need to understand and respond to an incoming alert.
              </p>
            </div>
          </div>

          <div className="hean-process">
            <h2 className="hean-blue-title">My Process</h2>
            <div className="hean-process-list">
              <div className="hean-process-item">
                <img src={HEAN_ASSETS.discover} alt="Discover process icon" loading="lazy" />
                <span>Discover</span>
              </div>
              <div className="hean-process-item">
                <img src={HEAN_ASSETS.define} alt="Define process icon" loading="lazy" />
                <span>Define</span>
              </div>
              <div className="hean-process-item">
                <img src={HEAN_ASSETS.ideate} alt="Ideate process icon" loading="lazy" />
                <span>Ideate</span>
              </div>
              <div className="hean-process-item">
                <img src={HEAN_ASSETS.design} alt="Design process icon" loading="lazy" />
                <span>Design</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hean-section">
        <div className="hean-wrap">
          <h2 className="hean-blue-title">Brainstorming</h2>
          <img
            className="hean-brainstorming-image"
            src={HEAN_ASSETS.brainstorming}
            alt="HEAN brainstorming session"
            loading="lazy"
          />
        </div>
      </section>

      <section className="hean-section">
        <div className="hean-wrap">
          <p className="hean-generate-label">Generate Ideas / Wireframing</p>
          <img
            className="hean-wireframing-image"
            src={HEAN_ASSETS.wireframing}
            alt="HEAN generated ideas and early wireframes"
            loading="lazy"
          />
        </div>
      </section>

      <section className="hean-final-heading">
        <div className="hean-wrap">
          <h2>FINAL DESIGN</h2>
          <p>Web, Mobile, and Visual System</p>
        </div>
      </section>

      <section className="hean-section">
        <div className="hean-wrap hean-brand-system">
          <div className="hean-logo-block">
            <img src={HEAN_ASSETS.logo} alt="HEAN logo" loading="lazy" />
          </div>

          <div className="hean-brand-side">
            <div>
              <p className="hean-small-label">Color</p>
              <div className="hean-colors">
                <div className="hean-color"><img src={HEAN_ASSETS.blue} alt="Blue" /><span>Blue</span></div>
                <div className="hean-color"><img src={HEAN_ASSETS.white} alt="White" /><span>White</span></div>
                <div className="hean-color"><img src={HEAN_ASSETS.black} alt="Black" /><span>Black</span></div>
              </div>
            </div>

            <div>
              <p className="hean-small-label">Typography</p>
              <div className="hean-typography">
                <span className="hean-aa">Aa</span>
                <div className="hean-type-copy">
                  <strong>SF PRO</strong>
                  <span>Light · Regular · Medium</span>
                  <span>Semibold · Bold</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hean-wrap hean-mobile-showcase">
          <img src={HEAN_ASSETS.mobileOne} alt="HEAN mobile screens set one" loading="lazy" />
          <img src={HEAN_ASSETS.mobileTwo} alt="HEAN mobile screens set two" loading="lazy" />
          <img src={HEAN_ASSETS.mobileThree} alt="HEAN mobile screens set three" loading="lazy" />
        </div>
      </section>

      <section className="hean-laptop-section">
        <div className="hean-wrap">
          <img src={HEAN_ASSETS.laptop} alt="HEAN laptop presentation" loading="lazy" />

          <div className="hean-web-grid">
            <figure><img src={HEAN_ASSETS.uiLogin} alt="HEAN web login" loading="lazy" /></figure>
            <figure><img src={HEAN_ASSETS.uiOne} alt="HEAN emergency dashboard" loading="lazy" /></figure>
            <figure><img src={HEAN_ASSETS.uiThree} alt="HEAN alert form" loading="lazy" /></figure>
            <figure><img src={HEAN_ASSETS.uiFour} alt="HEAN hospital records" loading="lazy" /></figure>
            <figure><img src={HEAN_ASSETS.uiFive} alt="HEAN notification" loading="lazy" /></figure>
            <figure><img src={HEAN_ASSETS.uiSix} alt="HEAN emergency categories" loading="lazy" /></figure>
            <figure><img src={HEAN_ASSETS.uiSeven} alt="HEAN emergency alert modal" loading="lazy" /></figure>
          </div>
        </div>
      </section>

    </main>
  );
}
