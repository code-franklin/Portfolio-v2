type HaciendaCaseStudyProps = {
  onBack: () => void;
};

const HACIENDA_ASSETS = {
  hero: "/projects/hacienda-darasa/media/hero.png",
  metaContainer: "/projects/hacienda-darasa/media/container.png",
  researchOne: "/projects/hacienda-darasa/media/img-1.png",
  researchTwo: "/projects/hacienda-darasa/media/img-2.jpg",
  researchThree: "/projects/hacienda-darasa/media/img-3.png",
  sketches: "/projects/hacienda-darasa/media/img-4.png",
  lowFidelity: "/projects/hacienda-darasa/media/img-5.png",
  logo: "/projects/hacienda-darasa/media/img-6.png",
  login: "/projects/hacienda-darasa/media/img-7.png",
  finalScreens: "/projects/hacienda-darasa/media/img-8.png",
  prototype: "/projects/hacienda-darasa/media/img-9.png",
  blue: "/projects/hacienda-darasa/media/blue.png",
  green: "/projects/hacienda-darasa/media/green.png",
  white: "/projects/hacienda-darasa/media/white.png",
};

const users = [
  {
    role: "Parking staff",
    need: "Record vehicle entries, parking details, and payments quickly.",
  },
  {
    role: "Café barista",
    need: "Create orders, update items, and complete customer payments.",
  },
  {
    role: "Resort front desk",
    need: "Manage reservations, guest details, check-ins, and billing.",
  },
  {
    role: "Hotel front desk",
    need: "Monitor room availability, bookings, guest stays, and charges.",
  },
  {
    role: "Owner",
    need: "Review income, transactions, availability, and overall activity.",
  },
];

const priorities = [
  "Make frequent transactions fast and easy to complete.",
  "Show each staff member only the tools relevant to their role.",
  "Give the owner a consolidated view of income and business activity.",
  "Protect company information through private access and clear permissions.",
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="hacienda-section-label">
      <span>{number}</span> {children}
    </p>
  );
}

function FullImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`hacienda-image-frame ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export default function HaciendaCaseStudy({ onBack }: HaciendaCaseStudyProps) {
  return (
    <main className="hacienda-case-study">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        .hacienda-case-study {
          --hacienda-bg: #202522;
          --hacienda-bg-deep: #18201d;
          --hacienda-text: #f8faf9;
          --hacienda-muted: #c7ceca;
          --hacienda-line: rgba(222, 232, 227, 0.34);
          --hacienda-green: #23d4b7;
          --hacienda-blue: #3290ef;
          min-height: 100vh;
          overflow-x: clip;
          color: var(--hacienda-text);
          background:
            radial-gradient(circle at 6% 4%, rgba(35, 212, 183, 0.08), transparent 22rem),
            radial-gradient(circle at 96% 88%, rgba(50, 144, 239, 0.07), transparent 26rem),
            var(--hacienda-bg);
          font-family: Inter, Arial, sans-serif;
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        .hacienda-case-study *,
        .hacienda-case-study *::before,
        .hacienda-case-study *::after {
          box-sizing: border-box;
        }

        .hacienda-case-study h1,
        .hacienda-case-study h2,
        .hacienda-case-study h3,
        .hacienda-case-study p,
        .hacienda-case-study figure,
        .hacienda-case-study ul {
          margin: 0;
        }

        .hacienda-back {
          position: fixed;
          z-index: 20;
          top: 26px;
          left: 28px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          min-height: 44px;
          padding: 0 18px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          color: #ffffff;
          background: rgba(19, 26, 23, 0.72);
          backdrop-filter: blur(14px);
          font: 600 0.95rem/1 Inter, Arial, sans-serif;
          cursor: pointer;
          transition: border-color 160ms ease, background 160ms ease, transform 160ms ease;
        }

        .hacienda-back:hover {
          border-color: rgba(35, 212, 183, 0.72);
          background: rgba(22, 34, 29, 0.92);
          transform: translateY(-1px);
        }

        .hacienda-back:focus-visible {
          outline: 3px solid rgba(35, 212, 183, 0.55);
          outline-offset: 3px;
        }

        .hacienda-back-icon {
          font-size: 1.15rem;
          line-height: 1;
        }

        .hacienda-hero-media {
          width: 100%;
          height: min(64vw, 760px);
          min-height: 520px;
          overflow: hidden;
          background: #155e58;
        }

        .hacienda-hero-media img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .hacienda-container {
          width: min(1180px, calc(100% - 104px));
          margin-inline: auto;
        }

        .hacienda-intro {
          padding: clamp(72px, 8vw, 126px) 0 clamp(118px, 13vw, 186px);
          text-align: center;
        }

        .hacienda-title {
          max-width: 1060px;
          margin-inline: auto !important;
          font-family: "SF Pro Display", Inter, Arial, sans-serif;
          font-size: clamp(3rem, 5.6vw, 5.6rem);
          font-weight: 700;
          letter-spacing: -0.052em;
          line-height: 0.98;
        }

        .hacienda-title-accent {
          color: var(--hacienda-green);
        }

        .hacienda-summary {
          max-width: 780px;
          margin: 34px auto 0 !important;
          color: var(--hacienda-muted);
          font-size: clamp(1.08rem, 1.35vw, 1.3rem);
          line-height: 1.7;
        }

        .hacienda-meta {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(48px, 7vw, 110px);
          width: 100%;
          max-width: 1180px;
          min-height: 280px;
          margin: clamp(68px, 8vw, 108px) auto 0;
          padding: 62px clamp(68px, 8vw, 118px) 54px;
          background-image: url("${HACIENDA_ASSETS.metaContainer}");
          background-position: center;
          background-repeat: no-repeat;
          background-size: 100% 100%;
          text-align: left;
        }

        .hacienda-meta > div {
          min-width: 0;
        }

        .hacienda-meta dt {
          margin-bottom: 14px;
          color: var(--hacienda-green);
          font-size: 30px;
          font-weight: 700;
          line-height: 1.15;
        }

        .hacienda-meta dd {
          margin: 0;
          color: #ffffff;
          font-size: 25px;
          line-height: 1.5;
        }

        .hacienda-meta-list {
          margin: 0 !important;
          padding-left: 1.15em;
          color: #ffffff;
          font-size: 25px;
          line-height: 1.5;
        }

        .hacienda-section {
          padding: clamp(90px, 10vw, 154px) 0;
        }

        .hacienda-section + .hacienda-section {
          border-top: 1px solid rgba(220, 231, 225, 0.1);
        }

        .hacienda-section-label {
          margin-bottom: 18px !important;
          color: var(--hacienda-green);
          font-size: 0.91rem;
          font-weight: 700;
          letter-spacing: 0.075em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .hacienda-section-label span {
          color: #8ff4e2;
        }

        .hacienda-heading {
          max-width: 980px;
          font-family: "SF Pro Display", Inter, Arial, sans-serif;
          font-size: clamp(2.65rem, 5vw, 5.15rem);
          font-weight: 700;
          letter-spacing: -0.052em;
          line-height: 1.02;
        }

        .hacienda-heading-medium {
          max-width: 920px;
          font-size: clamp(2.45rem, 4.5vw, 4.65rem);
        }

        .hacienda-lead,
        .hacienda-copy p,
        .hacienda-priority-list,
        .hacienda-note {
          color: var(--hacienda-muted);
          font-size: clamp(1.05rem, 1.35vw, 1.22rem);
          line-height: 1.78;
        }

        .hacienda-lead {
          max-width: 920px;
          margin-top: 35px !important;
        }

        .hacienda-copy {
          display: grid;
          gap: 24px;
          max-width: 960px;
          margin-top: 34px;
        }

        .hacienda-priority-title {
          margin-top: 34px !important;
          color: #ffffff;
          font-size: 1.16rem;
          font-weight: 700;
        }

        .hacienda-priority-list {
          display: grid;
          gap: 13px;
          max-width: 920px;
          margin-top: 18px !important;
          padding-left: 1.35rem;
        }

        .hacienda-priority-list li::marker {
          color: var(--hacienda-green);
        }

        .hacienda-image-frame {
          overflow: hidden;
          border: 1px solid rgba(222, 232, 227, 0.22);
          border-radius: 3px;
          background: #101512;
          box-shadow: 0 24px 70px rgba(3, 9, 7, 0.24);
        }

        .hacienda-image-frame img {
          display: block;
          width: 100%;
          height: auto;
        }

        .hacienda-research-gallery {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-top: clamp(52px, 7vw, 86px);
        }

        .hacienda-research-main {
          grid-column: 1 / -1;
        }

        .hacienda-research-gallery .hacienda-image-frame:not(.hacienda-research-main) img {
          aspect-ratio: 16 / 10;
          height: 100%;
          object-fit: cover;
        }

        .hacienda-users-title,
        .hacienda-final-title {
          margin-top: clamp(84px, 10vw, 140px) !important;
          text-align: center;
          font-family: "SF Pro Display", Inter, Arial, sans-serif;
          font-size: clamp(2.55rem, 4.5vw, 4.25rem);
          font-weight: 700;
          letter-spacing: -0.045em;
          line-height: 1.05;
        }

        .hacienda-users-table-wrap {
          margin-top: 50px;
          border: 1px solid rgba(225, 235, 230, 0.42);
          overflow: hidden;
        }

        .hacienda-users-table {
          width: 100%;
          border-collapse: collapse;
          color: #ffffff;
          font-size: clamp(1rem, 1.28vw, 1.15rem);
          line-height: 1.6;
        }

        .hacienda-users-table th,
        .hacienda-users-table td {
          padding: 24px 28px;
          border-bottom: 1px solid rgba(225, 235, 230, 0.25);
          text-align: left;
          vertical-align: top;
        }

        .hacienda-users-table th {
          color: var(--hacienda-green);
          font-weight: 700;
        }

        .hacienda-users-table th:first-child,
        .hacienda-users-table td:first-child {
          width: 32%;
          font-weight: 600;
        }

        .hacienda-users-table td:last-child {
          color: var(--hacienda-muted);
        }

        .hacienda-users-table tr:last-child td {
          border-bottom: 0;
        }

        .hacienda-process-stack {
          display: grid;
          gap: 30px;
          margin-top: clamp(55px, 7vw, 90px);
        }

        .hacienda-process-caption {
          margin: -4px 0 7px !important;
          color: #ffffff;
          font-size: clamp(1.5rem, 2.2vw, 2rem);
          font-weight: 700;
          text-align: center;
        }

        .hacienda-final-section {
          padding-top: clamp(110px, 13vw, 190px);
          background: linear-gradient(180deg, rgba(13, 20, 17, 0), rgba(13, 20, 17, 0.28));
        }

        .hacienda-final-title {
          margin-top: 0 !important;
          font-size: clamp(3rem, 5vw, 5.25rem);
        }

        .hacienda-design-foundation {
          display: grid;
          grid-template-columns: minmax(280px, 0.82fr) minmax(380px, 1.18fr);
          gap: clamp(42px, 7vw, 100px);
          align-items: center;
          margin-top: clamp(80px, 10vw, 138px);
        }

        .hacienda-foundation-label {
          margin-bottom: 20px !important;
          color: var(--hacienda-muted);
          font-size: 0.95rem;
          font-weight: 600;
        }

        .hacienda-logo-image {
          display: block;
          width: 100%;
          min-height: 250px;
          object-fit: contain;
          background: #ffffff;
        }

        .hacienda-type-sample {
          display: flex;
          align-items: center;
          gap: clamp(28px, 4vw, 58px);
          min-height: 250px;
          padding: clamp(30px, 4vw, 56px);
          border: 1px solid rgba(222, 232, 227, 0.2);
          background: rgba(255, 255, 255, 0.025);
        }

        .hacienda-type-aa {
          font-family: "SF Pro Display", Inter, Arial, sans-serif;
          font-size: clamp(6rem, 11vw, 10rem);
          font-weight: 700;
          letter-spacing: -0.08em;
          line-height: 0.75;
        }

        .hacienda-type-details strong {
          display: block;
          margin-bottom: 12px;
          font-family: "SF Pro Display", Inter, Arial, sans-serif;
          font-size: clamp(1.65rem, 2.5vw, 2.4rem);
        }

        .hacienda-type-details p {
          color: var(--hacienda-muted);
          font-size: 1rem;
          line-height: 1.7;
        }

        .hacienda-colors {
          margin-top: 62px;
        }

        .hacienda-color-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .hacienda-color-card {
          position: relative;
          min-height: 230px;
          overflow: hidden;
          border: 1px solid rgba(222, 232, 227, 0.2);
        }

        .hacienda-color-card img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 230px;
          object-fit: cover;
        }

        .hacienda-color-code {
          position: absolute;
          left: 22px;
          bottom: 20px;
          padding: 7px 10px;
          border-radius: 999px;
          color: #0c1512;
          background: rgba(255, 255, 255, 0.88);
          font-size: 0.9rem;
          font-weight: 700;
        }

        .hacienda-final-media {
          display: grid;
          gap: 28px;
          margin-top: clamp(80px, 10vw, 140px);
        }

        .hacienda-final-media .hacienda-image-frame {
          border-radius: 4px;
        }

        @media (max-width: 900px) {
          .hacienda-container {
            width: min(100% - 48px, 720px);
          }

          .hacienda-hero-media {
            height: 68vw;
            min-height: 420px;
          }

          .hacienda-meta {
            gap: 36px;
            min-height: 240px;
            padding: 52px 60px 46px;
          }

          .hacienda-meta dt {
            font-size: 26px;
          }

          .hacienda-meta dd,
          .hacienda-meta-list {
            font-size: 21px;
          }

          .hacienda-design-foundation {
            grid-template-columns: 1fr;
          }

          .hacienda-logo-image,
          .hacienda-type-sample {
            min-height: 220px;
          }
        }

        @media (max-width: 680px) {
          .hacienda-back {
            top: 18px;
            left: 18px;
          }

          .hacienda-container {
            width: min(100% - 34px, 560px);
          }

          .hacienda-hero-media {
            height: 76vw;
            min-height: 340px;
          }

          .hacienda-intro {
            padding-top: 64px;
          }

          .hacienda-title {
            font-size: clamp(2.55rem, 12vw, 4.2rem);
          }

          .hacienda-meta {
            grid-template-columns: 1fr;
            gap: 26px;
            min-height: 500px;
            padding: 64px 56px;
          }

          .hacienda-meta dt {
            margin-bottom: 8px;
            font-size: 23px;
          }

          .hacienda-meta dd,
          .hacienda-meta-list {
            font-size: 18px;
          }

          .hacienda-heading,
          .hacienda-heading-medium {
            font-size: clamp(2.25rem, 10.8vw, 3.5rem);
          }

          .hacienda-research-gallery {
            grid-template-columns: 1fr;
          }

          .hacienda-research-main {
            grid-column: auto;
          }

          .hacienda-users-table-wrap {
            overflow-x: auto;
          }

          .hacienda-users-table {
            min-width: 620px;
          }

          .hacienda-users-table th,
          .hacienda-users-table td {
            padding: 20px;
          }

          .hacienda-type-sample {
            align-items: flex-start;
            flex-direction: column;
          }

          .hacienda-type-aa {
            font-size: 7rem;
          }

          .hacienda-color-grid {
            grid-template-columns: 1fr;
          }

          .hacienda-color-card,
          .hacienda-color-card img {
            min-height: 190px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hacienda-back {
            transition: none;
          }
        }
      `}</style>

      <button className="hacienda-back" type="button" onClick={onBack}>
        <span className="hacienda-back-icon" aria-hidden="true">‹</span>
        Back
      </button>

      <header>
        <div className="hacienda-hero-media">
          <img
            src={HACIENDA_ASSETS.hero}
            alt="Hacienda Darasa tablet POS interface surrounded by concrete blocks"
          />
        </div>

        <div className="hacienda-container hacienda-intro">
          <h1 className="hacienda-title">
            Design a <span className="hacienda-title-accent">Tablet-Based SaaS POS System</span>
            <br /> for a Multi-Business Owner
          </h1>

          <p className="hacienda-summary">
            A connected tablet experience for managing resort and hotel bookings, café
            transactions, parking payments, and business monitoring in one private platform.
          </p>

          <dl className="hacienda-meta">
            <div>
              <dt>My Role</dt>
              <dd>Lead UI/UX Designer<br />Design QA</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>5 months</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>
                <ul className="hacienda-meta-list">
                  <li>Figma</li>
                  <li>FigJam</li>
                  <li>ChatGPT</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="hacienda-section">
        <div className="hacienda-container">
          <SectionLabel number="01" children="Project Context" />
          <h2 className="hacienda-heading">
            One property, several operations, no connected view
          </h2>

          <div className="hacienda-copy">
            <p>
              Hacienda Darasa handles different types of transactions across its resort,
              hotel, café, and parking services. Each area has its own daily responsibilities,
              but the information eventually needs to reach the same owner.
            </p>
            <p>
              The existing process relied heavily on manual work and disconnected records.
              Staff needed more time to complete transactions and coordinate information,
              while the owner had no clear way to monitor income and activity across the
              businesses.
            </p>
            <p>
              They had also used a third-party application, but its creator continued to have
              access. This raised concerns about privacy, data ownership, and long-term control.
              The goal was to create a private system that Hacienda could own, understand, and
              use across its daily operations.
            </p>
          </div>
        </div>
      </section>

      <section className="hacienda-section">
        <div className="hacienda-container">
          <SectionLabel number="02" children="The Challenge" />
          <h2 className="hacienda-heading hacienda-heading-medium">
            How might we connect multiple business operations without making the system
            difficult for staff to use?
          </h2>

          <p className="hacienda-lead">
            The system needed to support users with different responsibilities and levels of
            technical experience. At the same time, the owner needed one reliable view of the
            entire operation.
          </p>

          <p className="hacienda-priority-title">I defined four design priorities:</p>
          <ul className="hacienda-priority-list">
            {priorities.map((priority) => <li key={priority}>{priority}</li>)}
          </ul>
        </div>
      </section>

      <section className="hacienda-section">
        <div className="hacienda-container">
          <SectionLabel number="03" children="Understanding the Business" />
          <h2 className="hacienda-heading hacienda-heading-medium">
            Meeting the owner and observing the actual work
          </h2>

          <div className="hacienda-copy">
            <p>
              Before designing the interface, I met with the owner and worked with the
              development team to understand how each part of the business operated. We
              discussed the existing process, the information staff recorded, the problems
              they encountered, and what the owner needed to monitor.
            </p>
            <p>
              The on-site discussions showed that the product was not one generic POS used in
              the same way by everyone. It was a shared system containing several role-specific
              workflows.
            </p>
          </div>

          <div className="hacienda-research-gallery">
            <FullImage
              className="hacienda-research-main"
              src={HACIENDA_ASSETS.researchOne}
              alt="On-site discussion with the Hacienda Darasa team"
            />
            <FullImage
              src={HACIENDA_ASSETS.researchTwo}
              alt="Owner and project team discussing business requirements"
            />
            <FullImage
              src={HACIENDA_ASSETS.researchThree}
              alt="Hacienda Darasa staff members"
            />
          </div>

          <h3 className="hacienda-users-title">The people using the system</h3>
          <div className="hacienda-users-table-wrap">
            <table className="hacienda-users-table">
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Primary need</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.role}>
                    <td>{user.role}</td>
                    <td>{user.need}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="hacienda-section">
        <div className="hacienda-container">
          <SectionLabel number="04" children="Structuring the Experience" />
          <h2 className="hacienda-heading hacienda-heading-medium">
            Turning operational requirements into clear workflows
          </h2>

          <div className="hacienda-copy">
            <p>
              I mapped the key workflows for reservations, check-ins, orders, payments,
              parking records, and owner monitoring. I started with paper sketches so I could
              explore layouts quickly and discuss the logic before spending time on detailed
              screens.
            </p>
            <p>
              The sketches were translated into low-fidelity wireframes. I focused on the
              order of actions, the information required at each step, and how users could
              recover from incomplete or incorrect entries.
            </p>
            <p>
              Tables, status labels, search, filters, forms, and confirmation messages followed
              a consistent logic across the modules. This reduced the amount of relearning when
              users moved between parts of the system.
            </p>
          </div>

          <div className="hacienda-process-stack">
            <FullImage
              src={HACIENDA_ASSETS.sketches}
              alt="Paper workflow sketches for the Hacienda Darasa system"
            />
            <p className="hacienda-process-caption">Low-Fidelity</p>
            <FullImage
              src={HACIENDA_ASSETS.lowFidelity}
              alt="Low-fidelity wireframes for the tablet POS system"
            />
          </div>
        </div>
      </section>

      <section className="hacienda-section hacienda-final-section">
        <div className="hacienda-container">
          <h2 className="hacienda-final-title">Final Design</h2>

          <div className="hacienda-design-foundation">
            <div>
              <p className="hacienda-foundation-label">Logo</p>
              <img
                className="hacienda-logo-image"
                src={HACIENDA_ASSETS.logo}
                alt="Hacienda Darasa logo"
                loading="lazy"
              />
            </div>

            <div>
              <p className="hacienda-foundation-label">Typography</p>
              <div className="hacienda-type-sample">
                <span className="hacienda-type-aa">Aa</span>
                <div className="hacienda-type-details">
                  <strong>SF PRO</strong>
                  <p>Light · Regular · Medium · Semibold · Bold · Extra Bold</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hacienda-colors">
            <p className="hacienda-foundation-label">Colors</p>
            <div className="hacienda-color-grid">
              <div className="hacienda-color-card">
                <img src={HACIENDA_ASSETS.blue} alt="Primary blue color" loading="lazy" />
                <span className="hacienda-color-code">#3290EF</span>
              </div>
              <div className="hacienda-color-card">
                <img src={HACIENDA_ASSETS.green} alt="Primary green color" loading="lazy" />
                <span className="hacienda-color-code">#23D4B7</span>
              </div>
              <div className="hacienda-color-card">
                <img src={HACIENDA_ASSETS.white} alt="White interface color" loading="lazy" />
                <span className="hacienda-color-code">#FFFFFF</span>
              </div>
            </div>
          </div>

          <div className="hacienda-final-media">
            <FullImage
              src={HACIENDA_ASSETS.login}
              alt="Hacienda Darasa login interface"
            />
            <FullImage
              src={HACIENDA_ASSETS.finalScreens}
              alt="Final Hacienda Darasa POS screens"
            />
            <FullImage
              src={HACIENDA_ASSETS.prototype}
              alt="Connected Hacienda Darasa prototype in Figma"
            />
          </div>
        </div>
      </section>

    </main>
  );
}
