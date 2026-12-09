type MoveMoCaseStudyProps = {
  onBack: () => void;
};

const MOVE_MO_ASSETS = {
  backgroundPrimary: "/projects/move-mo/media/bg-1.png",
  backgroundStars: "/projects/move-mo/media/bg-2.png",
  logo: "/projects/move-mo/media/logo-move-mo.png",
  metaContainer: "/projects/move-mo/media/container.png",
  challengeOverview: "/projects/move-mo/media/img-a1.png",
  challengeFlows: "/projects/move-mo/media/img-a2.png",
  productAudit: "/projects/move-mo/media/img-a3.png",
  screenReview: "/projects/move-mo/media/img-a4.png",
  whiteboardFlow: "/projects/move-mo/media/img-a5.png",
  explorationBoard: "/projects/move-mo/media/img-b1.png",
  referenceStudy: "/projects/move-mo/media/img-b2.png",
  problemStudy: "/projects/move-mo/media/img-b3.png",
  oldMobileUi: "/projects/move-mo/media/old-mobile-ui.png",
  bluePalette: "/projects/move-mo/media/blue.png",
  greenPalette: "/projects/move-mo/media/green.png",
  whitePalette: "/projects/move-mo/media/white.png",
  darkBluePalette: "/projects/move-mo/media/dark-blue.png",
  logoPreview: "/projects/move-mo/media/logo-preview.png",
  mobileScreens: Array.from(
    { length: 12 },
    (_, index) => `/projects/move-mo/media/mobile-${index + 1}.png`,
  ),
  webDesign: "/projects/move-mo/media/web.jpg",
  prototypingOverview: "/projects/move-mo/media/prototyping-1.png",
  prototypingFlows: "/projects/move-mo/media/prototyping-2.png",
  componentLibrary: "/projects/move-mo/media/img-c1.png",
  componentStructure: "/projects/move-mo/media/img-c2.png",
  componentVariants: "/projects/move-mo/media/img-c3.png",
  aiPromptReview: "/projects/move-mo/media/img-c4.png",
  aiInterfaceExploration: "/projects/move-mo/media/img-c5.png",
  developerReview: "/projects/move-mo/media/img-c6.png",
  websiteReview: "/projects/move-mo/media/img-c7.png",
  implementationReview: "/projects/move-mo/media/img-c8.png",
} as const;

const MOVE_MO_COLORS = [
  {
    name: "Blue",
    hex: "#274FD6",
    image: MOVE_MO_ASSETS.bluePalette,
    labelPosition: "top",
  },
  {
    name: "Green",
    hex: "#7BFF3A",
    image: MOVE_MO_ASSETS.greenPalette,
    labelPosition: "bottom-dark",
  },
  {
    name: "White",
    hex: "#FFFFFF",
    image: MOVE_MO_ASSETS.whitePalette,
    labelPosition: "top-dark",
  },
  {
    name: "Dark blue",
    hex: "#14245A",
    image: MOVE_MO_ASSETS.darkBluePalette,
    labelPosition: "bottom",
  },
] as const;

export default function MoveMoCaseStudy({ onBack }: MoveMoCaseStudyProps) {
  return (
    <main className="move-mo-case-study">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,600;0,700;1,700;1,800&family=Poppins:ital,wght@0,900;1,900&display=swap");

        .move-mo-case-study,
        .move-mo-case-study * {
          box-sizing: border-box;
        }

        .move-mo-case-study {
          --move-bg: #00142f;
          --move-text: #f7f9ff;
          --move-muted: #d2daea;
          --move-green: #67ee47;
          --move-blue-line: rgba(63, 141, 226, 0.78);
          min-height: 100vh;
          overflow: hidden;
          color: var(--move-text);
          background-color: var(--move-bg);
          background-image: url("${MOVE_MO_ASSETS.backgroundPrimary}");
          background-repeat: no-repeat;
          background-position: center top;
          background-size: 100% auto;
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-synthesis: none;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        .move-mo-back {
          position: fixed;
          z-index: 20;
          top: 22px;
          left: 22px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 38px;
          padding: 0 13px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 999px;
          background: rgba(0, 13, 35, 0.58);
          color: rgba(255, 255, 255, 0.78);
          font: inherit;
          font-size: 13px;
          cursor: pointer;
          backdrop-filter: blur(12px);
          transition: color 160ms ease, border-color 160ms ease,
            background-color 160ms ease;
        }

        .move-mo-back:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.32);
          background: rgba(4, 29, 67, 0.84);
        }

        .move-mo-back:focus-visible {
          outline: 2px solid var(--move-green);
          outline-offset: 4px;
        }

        .move-mo-shell {
          width: min(1200px, calc(100% - 80px));
          margin-inline: auto;
        }

        .move-mo-hero {
          min-height: 790px;
          padding: 84px 0 64px;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          text-align: center;
        }

        .move-mo-hero-inner {
          width: 100%;
        }

        .move-mo-logo {
          width: clamp(700px, 82vw, 860px);
          max-width: none;
          height: auto;
          display: block;
          margin: -260px auto -350px;
          object-fit: contain;
        }

        .move-mo-wordmark {
          margin: 0;
          color: #ffffff;
          font-family: "Poppins", "Poppins Black", "Arial Black", Arial, sans-serif;
          font-size: clamp(48px, 6.6vw, 72px);
          font-weight: 900 !important;
          font-style: italic !important;
          line-height: 0.96;
          letter-spacing: -0.045em;
          text-transform: uppercase;
        }

        .move-mo-hero-copy {
          max-width: 660px;
          margin: 16px auto 0;
          color: rgba(247, 249, 255, 0.88);
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-size: 19px;
          font-weight: 400;
          line-height: 1.4;
        }

        .move-mo-meta-wrap {
          width: min(1060px, 100%);
          aspect-ratio: 1615 / 379;
          margin: 48px auto 0;
          padding: 40px 132px 32px;
          display: grid;
          align-items: center;
          background-image: url("${MOVE_MO_ASSETS.metaContainer}");
          background-repeat: no-repeat;
          background-position: center;
          background-size: 100% 100%;
        }

        .move-mo-meta {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 44px;
          margin: 0;
          text-align: left;
        }

        .move-mo-meta-group {
          min-width: 0;
        }

        .move-mo-meta dt {
          margin: 0 0 8px;
          color: var(--move-green);
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-size: 18px;
          font-weight: 800;
          font-style: italic;
          line-height: 1.15;
        }

        .move-mo-meta dd {
          margin: 0;
          color: var(--move-text);
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.45;
        }

        .move-mo-tools {
          margin: 0;
          padding-left: 18px;
        }

        .move-mo-section {
          padding-top: 92px;
        }

        .move-mo-section + .move-mo-section {
          padding-top: 108px;
        }

        .move-mo-eyebrow {
          margin: 0 0 8px;
          color: var(--move-green);
          font-size: 14px;
          font-weight: 800;
          font-style: italic;
          line-height: 1;
          letter-spacing: -0.01em;
          text-transform: uppercase;
        }

        .move-mo-heading {
          max-width: 1100px;
          margin: 0;
          color: #ffffff;
          font-family: "SF Pro Display", "SF Pro Text", -apple-system,
            BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
          font-size: clamp(36px, 4.35vw, 48px);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.035em;
        }

        .move-mo-copy {
          margin-top: 30px;
          color: rgba(247, 249, 255, 0.93);
        }

        .move-mo-copy p {
          margin: 0;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.34;
          letter-spacing: -0.006em;
        }

        .move-mo-copy p + p {
          margin-top: 20px;
        }

        .move-mo-media-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin-top: 40px;
        }

        .move-mo-media {
          width: 100%;
          height: auto;
          display: block;
          border: 1px solid rgba(119, 159, 222, 0.28);
          object-fit: cover;
        }

        .move-mo-media-wide {
          margin-top: 34px;
        }

        .move-mo-subheading {
          margin: 40px 0 0;
          color: var(--move-green);
          font-size: 22px;
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .move-mo-issues {
          margin: 26px 0 0;
          padding-left: 26px;
          color: rgba(247, 249, 255, 0.94);
        }

        .move-mo-issues li {
          padding-left: 4px;
          font-size: 16px;
          line-height: 1.34;
        }

        .move-mo-issues li + li {
          margin-top: 7px;
        }

        .move-mo-issues li::marker {
          color: var(--move-green);
        }

        .move-mo-issues strong {
          color: var(--move-green);
          font-weight: 700;
        }

        .move-mo-centered-copy {
          max-width: 1000px;
          margin: 28px auto 0;
          text-align: center;
        }

        .move-mo-centered-copy p {
          font-size: 16px;
          line-height: 1.35;
        }

        .move-mo-caption {
          max-width: 960px;
          margin: 28px auto 0;
          color: rgba(247, 249, 255, 0.94);
          font-size: 16px;
          line-height: 1.35;
          text-align: center;
        }

        .move-mo-decision-table {
          width: 100%;
          margin-top: 38px;
          border-collapse: collapse;
          table-layout: fixed;
          color: #f7f9ff;
          background: rgba(0, 13, 35, 0.34);
        }

        .move-mo-decision-table th,
        .move-mo-decision-table td {
          border: 1px solid rgba(91, 137, 211, 0.78);
          text-align: left;
          vertical-align: top;
        }

        .move-mo-decision-table th {
          padding: 18px 28px;
          font-size: 23px;
          font-weight: 700;
          line-height: 1.1;
        }

        .move-mo-decision-table td {
          padding: 18px 28px;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.28;
        }

        .move-mo-showcase-heading {
          margin: 86px 0 0;
          color: #ffffff;
          font-family: "SF Pro Display", "SF Pro Text", -apple-system,
            BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
          font-size: clamp(30px, 3.7vw, 40px);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.035em;
          text-align: center;
        }

        .move-mo-showcase-image {
          width: 100%;
          height: auto;
          display: block;
          margin: 52px auto 0;
          object-fit: contain;
        }

        /* old-mobile-ui.png has empty space on both sides inside the PNG */
        .move-mo-old-ui-preview {
          width: calc(100% + 180px);
          max-width: none;
          margin-left: -90px;
          margin-right: -90px;
        }

        .move-mo-updated-heading {
          width: 100%;
          margin: 260px auto 0;
          font-size: clamp(46px, 5.4vw, 60px);
          text-align: center;
        }

        .move-mo-palette-grid {
          width: min(960px, 100%);
          margin: 54px auto 0;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .move-mo-color-card {
          position: relative;
          min-width: 0;
        }

        .move-mo-color-card img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 18px;
          object-fit: contain;
        }

        .move-mo-color-code {
          position: absolute;
          z-index: 1;
          left: 50%;
          top: 24px;
          transform: translateX(-50%);
          color: #ffffff;
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-size: 18px;
          font-weight: 700;
          line-height: 1;
          white-space: nowrap;
        }

        .move-mo-color-code.is-bottom {
          top: auto;
          bottom: 24px;
        }

        .move-mo-color-code.is-dark {
          color: #14245a;
        }

        .move-mo-design-label {
          width: max-content;
          margin: 156px auto 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.88);
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1;
        }

        .move-mo-design-label::before,
        .move-mo-design-label::after {
          content: "";
          width: 15px;
          height: 28px;
          border-top: 1px solid rgba(119, 159, 222, 0.62);
          border-bottom: 1px solid rgba(119, 159, 222, 0.62);
        }

        .move-mo-design-label::before {
          border-left: 1px solid rgba(119, 159, 222, 0.62);
          border-radius: 999px 0 0 999px;
        }

        .move-mo-design-label::after {
          border-right: 1px solid rgba(119, 159, 222, 0.62);
          border-radius: 0 999px 999px 0;
        }

        .move-mo-colors-label {
          margin-top: 220px;
        }

        .move-mo-logo-preview {
          width: min(960px, 100%);
          margin-top: 54px;
        }

        .move-mo-type-preview {
          margin: 64px 0 0;
          color: #ffffff;
          font-family: "Poppins", sans-serif;
          font-size: clamp(86px, 9.5vw, 124px);
          font-weight: 900 !important;
          font-style: normal !important;
          font-synthesis: none;
          line-height: 0.94;
          letter-spacing: -0.04em;
          text-align: center;
          text-transform: uppercase;
        }

        .move-mo-mobile-grid {
          width: min(1120px, 100%);
          margin: 78px auto 0;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: 68px;
          row-gap: 76px;
          align-items: start;
        }

        .move-mo-mobile-grid img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }

        .move-mo-web-preview {
          width: 100%;
          height: auto;
          display: block;
          margin: 174px auto 0;
          object-fit: contain;
        }

        .move-mo-final-section {
          padding-bottom: 76px;
        }

        /* One continuous bg-2 layer from Design Phase through Key Learnings. */
        .move-mo-stars-background {
          background-color: #020617;
          background-image: url("${MOVE_MO_ASSETS.backgroundStars}");
          background-repeat: repeat-y;
          background-position: center top;
          background-size: 100% auto;
        }

        /* Continuation of the case study, after the mobile and web UI showcase. */
        .move-mo-process {
          background: transparent;
          padding: 28px 0 0;
        }

        .move-mo-prototype {
          padding-top: 32px;
        }

        .move-mo-prototype .move-mo-design-label {
          margin-top: 0;
        }

        .move-mo-evidence-image {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .move-mo-prototype-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: start;
          gap: 32px;
          margin-top: 76px;
        }

        .move-mo-components {
          padding-top: 140px;
        }

        .move-mo-process-heading {
          margin: 0;
          color: #ffffff;
          font-family: "Inter", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Arial, sans-serif;
          font-size: clamp(32px, 3.65vw, 48px);
          font-weight: 700;
          line-height: 1.16;
          letter-spacing: -0.035em;
          text-wrap: balance;
        }

        .move-mo-process-copy {
          margin-top: 30px;
          color: rgba(247, 249, 255, 0.9);
          font-size: 20px;
          line-height: 1.5;
          letter-spacing: -0.012em;
        }

        .move-mo-process-copy p {
          margin: 0;
        }

        .move-mo-process-copy p + p {
          margin-top: 24px;
        }

        .move-mo-evidence-stack {
          display: grid;
          gap: 20px;
          margin-top: 64px;
        }

        .move-mo-evidence-pair {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: start;
          gap: 18px;
        }

        .move-mo-process-section {
          padding-top: 220px;
        }

        .move-mo-process-eyebrow {
          margin: 0 0 12px;
          color: #63e747;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.35;
          text-transform: uppercase;
        }

        .move-mo-process-subheading {
          margin: 26px 0 0;
          color: #63e747;
          font-size: 25px;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.025em;
        }

        .move-mo-process-list {
          margin: 26px 0 0;
          padding-left: 28px;
          color: rgba(247, 249, 255, 0.9);
          font-size: 18px;
          line-height: 1.5;
          letter-spacing: -0.01em;
        }

        .move-mo-process-list li {
          padding-left: 2px;
        }

        .move-mo-process-list li + li {
          margin-top: 3px;
        }

        .move-mo-ai-evidence {
          margin-top: 36px;
        }

        .move-mo-collaboration-evidence {
          margin-top: 48px;
        }

        .move-mo-learnings {
          padding: 310px 0 190px;
        }

        .move-mo-learnings-heading {
          position: relative;
          isolation: isolate;
          width: fit-content;
          margin: 0 auto;
          color: #ffffff;
          font-size: clamp(42px, 5vw, 68px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.045em;
          text-align: center;
        }

        .move-mo-learnings-heading::before {
          position: absolute;
          z-index: -1;
          inset: -46px -80px;
          content: "";
          background: radial-gradient(ellipse, rgba(151, 182, 188, 0.22),
            rgba(91, 133, 149, 0.07) 48%, transparent 72%);
          filter: blur(18px);
          pointer-events: none;
        }

        .move-mo-learning-list {
          max-width: 1000px;
          margin: 116px auto 0;
          padding-left: 26px;
          color: #63e747;
          font-size: 20px;
          line-height: 1.4;
          font-weight: 600;
          letter-spacing: -0.018em;
        }

        .move-mo-learning-list > li + li {
          margin-top: 30px;
        }

        .move-mo-learning-list h3 {
          margin: 0;
          font-size: inherit;
          line-height: inherit;
          font-weight: inherit;
        }

        .move-mo-learning-detail {
          margin: 5px 0 0;
          padding-left: 22px;
          color: rgba(247, 249, 255, 0.9);
          font-size: 18px;
          font-weight: 400;
          line-height: 1.45;
          letter-spacing: -0.01em;
        }

        @media (max-width: 760px) {
          .move-mo-process {
            padding-top: 12px;
          }

          .move-mo-prototype-grid {
            grid-template-columns: 1fr;
            gap: 18px;
            margin-top: 44px;
          }

          .move-mo-components {
            padding-top: 80px;
          }

          .move-mo-process-section {
            padding-top: 112px;
          }

          .move-mo-process-copy {
            margin-top: 24px;
            font-size: 16px;
            line-height: 1.55;
          }

          .move-mo-process-eyebrow {
            font-size: 12px;
          }

          .move-mo-process-subheading {
            font-size: 21px;
          }

          .move-mo-process-list {
            padding-left: 22px;
            font-size: 15px;
            line-height: 1.55;
          }

          .move-mo-evidence-stack {
            gap: 12px;
            margin-top: 36px;
          }

          .move-mo-evidence-pair {
            gap: 12px;
          }

          .move-mo-learnings {
            padding: 156px 0 96px;
          }

          .move-mo-learning-list {
            margin-top: 68px;
            padding-left: 22px;
            font-size: 17px;
          }

          .move-mo-learning-detail {
            padding-left: 18px;
            font-size: 15px;
          }
        }

        @media (max-width: 480px) {
          .move-mo-evidence-pair {
            grid-template-columns: 1fr;
          }

          .move-mo-process-heading {
            font-size: 30px;
          }
        }

        @media (max-width: 760px) {
          .move-mo-shell {
            width: min(932px, calc(100% - 36px));
          }

          .move-mo-hero {
            min-height: auto;
            padding: 76px 0 44px;
          }

          .move-mo-logo {
            width: clamp(560px, 150vw, 700px);
            margin-top: -190px;
            margin-bottom: -285px;
          }

          .move-mo-wordmark {
            font-size: clamp(45px, 13vw, 62px);
          }

          .move-mo-hero-copy {
            font-size: 17px;
          }

          .move-mo-meta dt {
            font-size: 17px;
          }

          .move-mo-meta dd {
            font-size: 16px;
          }

          .move-mo-meta-wrap {
            margin-top: 48px;
            min-height: 360px;
            padding: 48px 36px 42px;
            aspect-ratio: auto;
          }

          .move-mo-meta {
            grid-template-columns: 1fr;
            gap: 24px;
            text-align: center;
          }

          .move-mo-tools {
            display: inline-block;
            text-align: left;
          }

          .move-mo-section,
          .move-mo-section + .move-mo-section {
            padding-top: 78px;
          }

          .move-mo-heading {
            font-size: clamp(31px, 9vw, 42px);
          }

          .move-mo-copy p {
            font-size: 16px;
          }

          .move-mo-media-grid {
            grid-template-columns: 1fr;
          }

          .move-mo-decision-table th {
            padding: 14px;
            font-size: 17px;
          }

          .move-mo-decision-table td {
            padding: 14px;
            font-size: 13px;
          }

          .move-mo-showcase-heading {
            margin-top: 68px;
          }

          .move-mo-old-ui-preview {
            width: 100%;
            margin-left: auto;
            margin-right: auto;
          }

          .move-mo-updated-heading {
            margin-top: 156px;
            font-size: clamp(40px, 12vw, 52px);
          }

          .move-mo-palette-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
            margin-top: 44px;
          }

          .move-mo-design-label {
            margin-top: 108px;
          }

          .move-mo-colors-label {
            margin-top: 140px;
          }

          .move-mo-logo-preview {
            margin-top: 44px;
          }

          .move-mo-type-preview {
            margin-top: 52px;
            font-size: clamp(62px, 19vw, 92px);
          }

          .move-mo-mobile-grid {
            margin-top: 58px;
          }

          .move-mo-web-preview {
            margin-top: 92px;
          }

          .move-mo-color-code {
            top: 18px;
            font-size: 15px;
          }

          .move-mo-color-code.is-bottom {
            top: auto;
            bottom: 18px;
          }

          .move-mo-mobile-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 44px 24px;
          }
        }

        @media (max-width: 480px) {
          .move-mo-back {
            top: 14px;
            left: 14px;
          }

          .move-mo-hero-copy,
          .move-mo-copy p,
          .move-mo-centered-copy p,
          .move-mo-caption,
          .move-mo-issues li {
            font-size: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .move-mo-back {
            transition: none;
          }
        }
      `}</style>

      <button className="move-mo-back" type="button" onClick={onBack}>
        <span aria-hidden="true">←</span>
        Back
      </button>

      <article>
        <header className="move-mo-hero">
          <div className="move-mo-shell move-mo-hero-inner">
            <img
              className="move-mo-logo"
              src={MOVE_MO_ASSETS.logo}
              alt="Move Mo sports app logo"
            />

            <h1 className="move-mo-wordmark">MOVE MO</h1>
            <p className="move-mo-hero-copy">
              A sports app connecting coaches and athletes through
              <br />
              training, progress tracking, and challenges.
            </p>

            <div className="move-mo-meta-wrap">
              <dl className="move-mo-meta">
                <div className="move-mo-meta-group">
                  <dt>My Role</dt>
                  <dd>
                    UI/UX Designer
                    <br />
                    Product QA
                  </dd>
                </div>

                <div className="move-mo-meta-group">
                  <dt>Duration</dt>
                  <dd>a year and 2 months</dd>
                </div>

                <div className="move-mo-meta-group">
                  <dt>Tools</dt>
                  <dd>
                    <ul className="move-mo-tools">
                      <li>Figma</li>
                      <li>FigJam</li>
                      <li>ChatGPT</li>
                      <li>Purple AI Family</li>
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div className="move-mo-shell">
          <section className="move-mo-section" aria-labelledby="move-mo-context">
            <p className="move-mo-eyebrow">00&nbsp;&nbsp; PROJECT CONTEXT</p>
            <h2 className="move-mo-heading" id="move-mo-context">
              Redesigning an existing sports and
              <br />
              coaching product from fragmented UI to a
              <br />
              more consistent experience
            </h2>

            <div className="move-mo-copy">
              <p>
                Move Mo is an existing sports and coaching application with working functionality already in development. I took ownership of its UI/UX redesign, modernizing the interface while restructuring unclear flows, improving consistency, and designing new states and experiences as the product evolved.
              </p>
              <p>
                My role covered the redesign from exploration to developer review: understanding existing behavior, mapping flows, defining interaction patterns, creating reusable components, prototyping, refining UX copy, and supporting design QA.
              </p>
            </div>
          </section>

          <section className="move-mo-section" aria-labelledby="move-mo-challenge">
            <p className="move-mo-eyebrow">01&nbsp;&nbsp; THE CHALLENGE</p>
            <h2 className="move-mo-heading" id="move-mo-challenge">
              I inherited a working product, but the
              <br />
              experience lacked consistency
            </h2>

            <div className="move-mo-copy">
              <p>
                Move Mo already had screens, user flows, and functionality being implemented by developers. The challenge was not to start from zero, but to understand what already worked, identify what created friction, and redesign the product without losing important behavior.
              </p>
            </div>

            <div className="move-mo-media-grid">
              <img
                className="move-mo-media"
                src={MOVE_MO_ASSETS.challengeOverview}
                alt="Move Mo existing interface screens in Figma"
                loading="lazy"
              />
              <img
                className="move-mo-media"
                src={MOVE_MO_ASSETS.challengeFlows}
                alt="Move Mo existing product flows in Figma"
                loading="lazy"
              />
            </div>

            <h3 className="move-mo-subheading">
              Three issues appeared repeatedly across the product:
            </h3>
            <ul className="move-mo-issues">
              <li>
                <strong>Inconsistent interface patterns</strong> — related screens did not always look or behave the same way.
              </li>
              <li>
                <strong>Unclear or redundant flows</strong> — some journeys contained repeated actions, unnecessary steps, or weak transitions between screens.
              </li>
              <li>
                <strong>Growing design complexity</strong> — new requirements, states, and variations made the design harder to organize and maintain consistently.
              </li>
            </ul>
          </section>

          <section className="move-mo-section" aria-labelledby="move-mo-discovery">
            <p className="move-mo-eyebrow">02&nbsp;&nbsp; DISCOVERY &amp; PRODUCT AUDIT</p>
            <h2 className="move-mo-heading" id="move-mo-discovery">
              Before redesigning screens, I needed to
              <br />
              understand how the product already worked
            </h2>

            <img
              className="move-mo-media move-mo-media-wide"
              src={MOVE_MO_ASSETS.productAudit}
              alt="Move Mo product audit and existing screen review"
              loading="lazy"
            />

            <div className="move-mo-copy move-mo-centered-copy">
              <p>
                I reviewed the existing screens and user flows, using stakeholder discussions and supplied documentation to clarify the product&apos;s behavior. I focused on each screen&apos;s purpose, the actions available to users, and how those actions connected to the next step.
              </p>
              <p>
                This review helped me identify which behavior to preserve, which steps to simplify, and where additional context or states were needed.
              </p>
            </div>

            <div className="move-mo-media-grid">
              <img
                className="move-mo-media"
                src={MOVE_MO_ASSETS.screenReview}
                alt="Move Mo existing screens under review"
                loading="lazy"
              />
              <img
                className="move-mo-media"
                src={MOVE_MO_ASSETS.whiteboardFlow}
                alt="Move Mo early user flow discussion"
                loading="lazy"
              />
            </div>

            <p className="move-mo-caption">
              Instead of treating every old screen as something to replace, I separated the work into four design decisions:
            </p>

            <table className="move-mo-decision-table">
              <thead>
                <tr>
                  <th scope="col">Existing condition</th>
                  <th scope="col">Design decision</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Working functionality with an outdated interface</td>
                  <td>Redesign the interface while retaining the underlying behavior that remained appropriate.</td>
                </tr>
                <tr>
                  <td>Unclear or redundant steps</td>
                  <td>Restructure confusing flows, remove unnecessary steps, and explain the changes in developer discussions.</td>
                </tr>
                <tr>
                  <td>Missing context or necessary states</td>
                  <td>Add the information or screens needed to explain what happens and what the user can do next.</td>
                </tr>
                <tr>
                  <td>New product requirements</td>
                  <td>Explore how the proposed experience would connect with the existing product.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section
            className="move-mo-section move-mo-final-section"
            aria-labelledby="move-mo-exploration"
          >
            <p className="move-mo-eyebrow">03&nbsp;&nbsp; EXPLORATION &amp; FLOW DESIGN</p>
            <h2 className="move-mo-heading" id="move-mo-exploration">
              Adapting design references to
              <br />
              Move Mo&apos;s existing experience
            </h2>

            <div className="move-mo-copy">
              <p>
                Building on the discovery priorities, I used Pinterest, Behance, and Mobbin as design references. I examined each reference&apos;s visual hierarchy and interaction flow, then adapted patterns that fit Move Mo&apos;s tasks and product requirements.
              </p>
              <p>
                My first priority was to improve the existing interface and user flows while preserving functionality that had already been developed and coded. In FigJam, I explored how screens and interactions could become clearer within those constraints before considering missing or additional features.
              </p>
              <p>
                I also brainstormed with my boss, a coach and instructor who would use the app. These discussions helped clarify coaching needs, resolve questions, and move design decisions forward before I developed the detailed UI in Figma.
              </p>
            </div>

            <img
              className="move-mo-media move-mo-media-wide"
              src={MOVE_MO_ASSETS.explorationBoard}
              alt="Move Mo brainstorming and flow design workshop"
              loading="lazy"
            />

            <div className="move-mo-media-grid">
              <img
                className="move-mo-media"
                src={MOVE_MO_ASSETS.referenceStudy}
                alt="Move Mo design reference exploration"
                loading="lazy"
              />
              <img
                className="move-mo-media"
                src={MOVE_MO_ASSETS.problemStudy}
                alt="Move Mo flow design feedback and suggestions"
                loading="lazy"
              />
            </div>
          </section>

        </div>

        <div className="move-mo-stars-background">
          <div className="move-mo-shell">
          <section
            className="move-mo-section move-mo-final-section"
            aria-labelledby="move-mo-design-phase"
          >
            <p className="move-mo-eyebrow">04&nbsp;&nbsp; DESIGN PHASE</p>
            <h2 className="move-mo-heading" id="move-mo-design-phase">
              Turning flow decisions into detailed screens
              <br />
              and interactive prototypes
            </h2>

            <div className="move-mo-copy">
              <p>
                With the core flows clarified, I translated the approved decisions into detailed interface screens and interactive prototypes. I began by reviewing the old mobile UI to identify which patterns needed to be retained, simplified, or rebuilt.
              </p>
              <p>
                I established an updated visual direction using a focused blue, green, white, and dark-blue palette. I also refined the Move Mo logo presentation and used Poppins throughout the interface to create a clearer and more energetic sports identity.
              </p>
              <p>
                From there, I designed the key mobile screens and connected them in prototypes for review. The same visual system was then carried into the public website so the product felt consistent across mobile and web.
              </p>
            </div>

            <h3 className="move-mo-showcase-heading">Old UI</h3>
            <img
              className="move-mo-showcase-image move-mo-old-ui-preview"
              src={MOVE_MO_ASSETS.oldMobileUi}
              alt="Move Mo old mobile interface screens"
              loading="lazy"
            />

            <h3 className="move-mo-showcase-heading move-mo-updated-heading">
              Updated UI
            </h3>

            <div className="move-mo-design-label move-mo-colors-label">
              Colors
            </div>

            <div className="move-mo-palette-grid" aria-label="Move Mo color palette">
              {MOVE_MO_COLORS.map((color) => {
                const isBottom = color.labelPosition.startsWith("bottom");
                const isDark = color.labelPosition.endsWith("dark");

                return (
                  <div className="move-mo-color-card" key={color.name}>
                    <img
                      src={color.image}
                      alt={`Move Mo ${color.name.toLowerCase()} color`}
                      loading="lazy"
                    />
                    <span
                      className={`move-mo-color-code${isBottom ? " is-bottom" : ""}${isDark ? " is-dark" : ""}`}
                    >
                      {color.hex}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="move-mo-design-label">Logo</div>

            <img
              className="move-mo-showcase-image move-mo-logo-preview"
              src={MOVE_MO_ASSETS.logoPreview}
              alt="Move Mo updated app icon preview"
              loading="lazy"
            />

            <div className="move-mo-design-label">Typography</div>

            <div className="move-mo-type-preview" aria-label="Poppins typography">
              Poppins
            </div>

            <div className="move-mo-design-label">UI Screens</div>

            <div className="move-mo-mobile-grid">
              {MOVE_MO_ASSETS.mobileScreens.map((screen, index) => (
                <img
                  key={screen}
                  src={screen}
                  alt={`Move Mo updated mobile screen ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>

            <img
              className="move-mo-web-preview"
              src={MOVE_MO_ASSETS.webDesign}
              alt="Move Mo responsive marketing website"
              loading="lazy"
            />
          </section>
        </div>

        <div className="move-mo-process">
          <div className="move-mo-shell">
            <section className="move-mo-prototype" aria-labelledby="move-mo-prototyping">
              <h3 className="move-mo-design-label" id="move-mo-prototyping">
                Prototyping
              </h3>
              <div className="move-mo-prototype-grid">
                <img
                  className="move-mo-evidence-image"
                  src={MOVE_MO_ASSETS.prototypingOverview}
                  alt="Move Mo screen journeys connected as interactive Figma prototypes"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  className="move-mo-evidence-image"
                  src={MOVE_MO_ASSETS.prototypingFlows}
                  alt="Move Mo detailed interaction flows and prototype connections in Figma"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </section>

            <section className="move-mo-components" aria-labelledby="move-mo-components-heading">
              <h3 className="move-mo-process-heading" id="move-mo-components-heading">
                Reusable components
              </h3>
              <div className="move-mo-process-copy">
                <p>
                  I created reusable components for recurring interface elements and their states.
                  I refined them alongside the screens, adding variations when product requirements
                  called for them.
                </p>
              </div>
              <div className="move-mo-evidence-stack">
                <img
                  className="move-mo-evidence-image"
                  src={MOVE_MO_ASSETS.componentLibrary}
                  alt="Reusable Move Mo cards, dialogs, controls, and achievement components with their variations"
                  loading="lazy"
                  decoding="async"
                />
                <div className="move-mo-evidence-pair">
                  <img
                    className="move-mo-evidence-image"
                    src={MOVE_MO_ASSETS.componentStructure}
                    alt="Move Mo component structure and properties organized in Figma"
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    className="move-mo-evidence-image"
                    src={MOVE_MO_ASSETS.componentVariants}
                    alt="Move Mo component variants for sports and interface states"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </section>

            <section className="move-mo-process-section" aria-labelledby="move-mo-ai-heading">
              <p className="move-mo-process-eyebrow">05&nbsp;&nbsp; AI-ASSISTED DESIGN WORKFLOW</p>
              <h2 className="move-mo-process-heading" id="move-mo-ai-heading">
                I used AI to accelerate repetitive production — not to replace design decisions
              </h2>
              <div className="move-mo-process-copy">
                <p>
                  ChatGPT and Figma AI became supporting tools in my workflow, especially when
                  I needed to explore a direction, structure detailed instructions, or reduce
                  repetitive setup in Figma.
                </p>
              </div>
              <h3 className="move-mo-process-subheading">A typical workflow looked like this:</h3>
              <ul className="move-mo-process-list">
                <li>Choose a relevant reference for the screen or interaction I was exploring.</li>
                <li>
                  Define the product context — the target users, intended behavior, constraints,
                  and required content.
                </li>
                <li>
                  Use ChatGPT to structure a detailed prompt for Figma AI, including layout,
                  components, Auto Layout, typography, spacing, realistic text, and other
                  requirements.
                </li>
                <li>Generate an initial screen starting point in Figma AI.</li>
                <li>
                  Review the result against the actual product needs and refine hierarchy,
                  spacing, content, consistency, and behavior.
                </li>
                <li>
                  Correct the direction when necessary if the generated output introduced
                  unnecessary screens, misunderstood a flow, or followed the reference too literally.
                </li>
              </ul>
              <div className="move-mo-process-copy">
                <p>
                  The value of AI in this project was speed during exploration and production.
                  The final decisions still depended on product context, surrounding flows,
                  implementation constraints, and my review of the generated result.
                </p>
                <p>
                  I also used AI as a second pair of eyes when checking interface copy, sample data,
                  and flow logic. When an output or assumption did not have a clear basis,
                  I challenged it rather than accepting it automatically.
                </p>
              </div>
              <div className="move-mo-evidence-stack move-mo-ai-evidence">
                <img
                  className="move-mo-evidence-image"
                  src={MOVE_MO_ASSETS.aiPromptReview}
                  alt="ChatGPT discussions used to clarify interface requirements and structure a detailed Figma prompt"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  className="move-mo-evidence-image"
                  src={MOVE_MO_ASSETS.aiInterfaceExploration}
                  alt="AI-assisted exploration of compact map preview card component variations in Figma"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </section>

            <section className="move-mo-process-section" aria-labelledby="move-mo-collaboration-heading">
              <p className="move-mo-process-eyebrow">06&nbsp;&nbsp; COLLABORATION, ITERATION &amp; DESIGN QA</p>
              <h2 className="move-mo-process-heading" id="move-mo-collaboration-heading">
                The redesign had to work with an existing implementation, not only inside Figma
              </h2>
              <div className="move-mo-process-copy">
                <p>
                  Because parts of Move Mo were already implemented, collaboration with developers
                  was an important part of the redesign.
                </p>
                <p>
                  I used redesigned screens and flow maps to communicate the intended experience,
                  discuss implementation constraints, and clarify how a proposed change should
                  behave before it moved further into development.
                </p>
              </div>
              <h3 className="move-mo-process-subheading">
                As new requirements were introduced, I revisited earlier decisions when necessary.
                During reviews, I checked whether:
              </h3>
              <ul className="move-mo-process-list">
                <li>the next screen matched the user&apos;s action;</li>
                <li>selections carried correctly into later states;</li>
                <li>related screens communicated the same rules;</li>
                <li>names, dates, amounts, and counts stayed consistent;</li>
                <li>added states gave users enough context; and</li>
                <li>editing previous choices supported the next requirement without creating unnecessary variation.</li>
              </ul>
              <div className="move-mo-process-copy">
                <p>
                  Realistic sample content was especially useful during QA because it exposed
                  inconsistencies that generic placeholders could hide.
                </p>
                <p>
                  I also compared implemented interfaces with the intended design and discussed
                  differences with developers as part of design QA.
                </p>
              </div>
              <div className="move-mo-evidence-stack move-mo-collaboration-evidence">
                <div className="move-mo-evidence-pair">
                  <img
                    className="move-mo-evidence-image"
                    src={MOVE_MO_ASSETS.developerReview}
                    alt="Move Mo mobile interface and interaction review with developers during a team call"
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    className="move-mo-evidence-image"
                    src={MOVE_MO_ASSETS.websiteReview}
                    alt="Move Mo public website designs discussed during a team review"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="move-mo-evidence-image"
                  src={MOVE_MO_ASSETS.implementationReview}
                  alt="Design QA call comparing an implemented Move Mo screen with the intended interface"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </section>

            <section className="move-mo-learnings" aria-labelledby="move-mo-learnings-heading">
              <h2 className="move-mo-learnings-heading" id="move-mo-learnings-heading">
                Key Learnings
              </h2>
              <ol className="move-mo-learning-list">
                <li>
                  <h3>Redesigning an existing product requires understanding what should stay as much as what should change</h3>
                  <ul className="move-mo-learning-detail">
                    <li>
                      Working functionality, implementation constraints, and surrounding flows all
                      influenced the redesign. A better interface was not simply a visual replacement
                      of the old one.
                    </li>
                  </ul>
                </li>
                <li>
                  <h3>Consistency is a product-level decision</h3>
                  <ul className="move-mo-learning-detail">
                    <li>
                      Reusable components helped, but consistency also depended on how screens
                      communicated rules, states, content, and next actions across the entire experience.
                    </li>
                  </ul>
                </li>
                <li>
                  <h3>AI is most useful when the designer provides strong context and judgment</h3>
                  <ul className="move-mo-learning-detail">
                    <li>
                      Clear requirements improved the quality of generated starting points, but every
                      output still needed to be evaluated against the product rather than accepted at face value.
                    </li>
                  </ul>
                </li>
              </ol>
            </section>
          </div>
        </div>
        </div>
      </article>
    </main>
  );
}
