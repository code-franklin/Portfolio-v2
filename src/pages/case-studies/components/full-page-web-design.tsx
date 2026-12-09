import type { CSSProperties } from "react";

type FullPageWebDesignProps = {
  image: string;
  alt: string;
  onBack: () => void;
  accentColor?: string;
  backgroundColor?: string;
};

export default function FullPageWebDesign({
  image,
  alt,
  onBack,
  accentColor = "#ffffff",
  backgroundColor = "#000000",
}: FullPageWebDesignProps) {
  return (
    <main
      className="full-page-web-design"
      style={{
        "--web-design-accent": accentColor,
        "--web-design-background": backgroundColor,
      } as CSSProperties}
    >
      <style>{`
        .full-page-web-design,
        .full-page-web-design * {
          box-sizing: border-box;
        }

        .full-page-web-design {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          overflow-x: hidden;
          background: var(--web-design-background);
        }

        .full-page-web-design__image {
          display: block;
          width: 100%;
          max-width: none;
          height: auto;
          margin: 0;
          object-fit: contain;
        }

        .full-page-web-design__back {
          position: fixed;
          z-index: 20;
          top: 24px;
          left: 24px;
          display: inline-flex;
          min-height: 42px;
          align-items: center;
          justify-content: center;
          padding: 0 16px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 999px;
          background: rgba(0, 0, 0, 0.58);
          color: #ffffff;
          font: 600 14px/1 Arial, Helvetica, sans-serif;
          cursor: pointer;
          opacity: 0.78;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition:
            opacity 160ms ease,
            background-color 160ms ease,
            transform 160ms ease;
        }

        .full-page-web-design__back:hover {
          background: rgba(0, 0, 0, 0.82);
          opacity: 1;
          transform: translateY(-1px);
        }

        .full-page-web-design__back:focus-visible {
          outline: 2px solid var(--web-design-accent);
          outline-offset: 3px;
          opacity: 1;
        }

        @media (max-width: 640px) {
          .full-page-web-design__back {
            top: 14px;
            left: 14px;
            min-height: 38px;
            padding-inline: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .full-page-web-design__back {
            transition: none;
          }
        }
      `}</style>

      <button
        className="full-page-web-design__back"
        type="button"
        onClick={onBack}
        aria-label="Back to selected work"
      >
        ← Back
      </button>

      <img
        className="full-page-web-design__image"
        src={image}
        alt={alt}
        decoding="async"
      />
    </main>
  );
}
