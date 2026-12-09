type JbcResortCaseStudyProps = {
  onBack: () => void;
};

const JBC_RESORT_PAGE = "/projects/jbc-resort/media/webpage.jpg";

export default function JbcResortCaseStudy({
  onBack,
}: JbcResortCaseStudyProps) {
  return (
    <main className="jbc-resort-page">
      <style>{`
        .jbc-resort-page,
        .jbc-resort-page * {
          box-sizing: border-box;
        }

        .jbc-resort-page {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: #000;
        }

        .jbc-resort-page-image {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
          object-fit: contain;
        }

        .jbc-resort-back {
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

        .jbc-resort-back:hover {
          background: rgba(0, 0, 0, 0.78);
        }

        .jbc-resort-back:focus-visible {
          outline: 2px solid #ec1237;
          outline-offset: 3px;
        }

        @media (max-width: 640px) {
          .jbc-resort-back {
            top: 14px;
            left: 14px;
            min-height: 38px;
            padding-inline: 14px;
          }
        }
      `}</style>

      <button className="jbc-resort-back" type="button" onClick={onBack}>
        ← Back
      </button>

      <img
        className="jbc-resort-page-image"
        src={JBC_RESORT_PAGE}
        alt="JBC Resort full website design"
      />
    </main>
  );
}
