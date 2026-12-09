import type { SVGProps } from "react";
import { Cursor } from "./components/cursor";
import {
  Link,
  useLocation,
} from "react-router-dom";


const cursorThemes = {
  caseStudy: {
    label: "UX Case Study",
    color: "#13F60B",
    textColor: "#071006",
    outlineColor: "#FFFFFF",
  },

  featuredDesign: {
    label: "Featured Design",
    color: "#274FD6",
    textColor: "#FFFFFF",
    outlineColor: "#FFFFFF",
  },

  graphicDesign: {
    label: "Graphic Design",
    color: "#FF4D8D",
    textColor: "#FFFFFF",
    outlineColor: "#FFFFFF",
  },
} as const;

type WorkType = keyof typeof cursorThemes;

type WorkItem = {
  title: string;
  image: string;
  type: WorkType;
  slug?: string;
  logo?: string;
};

type MouseIconProps =
  SVGProps<SVGSVGElement> & {
    color?: string;
    outlineColor?: string;
  };

const MouseIcon = ({
  color = "#13F60B",
  outlineColor = "#FFFFFF",
  ...props
}: MouseIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={26}
      height={31}
      viewBox="0 0 26 31"
      fill="none"
      {...props}
    >
      <path
        fill={color}
        fillRule="evenodd"
        stroke={outlineColor}
        strokeLinecap="square"
        strokeWidth={2}
        d="M21.993 14.425 2.549 2.935l4.444 23.108 4.653-10.002z"
        clipRule="evenodd"
      />
    </svg>
  );
};

const caseStudies: WorkItem[] = [
  {
    title: "Move Mo UX Case Study",
    slug: "move-mo",
    image: "/projects/move-mo/cover-motion.gif",
    logo: "/projects/move-mo/logo.png",
    type: "caseStudy",
  },
  {
    title: "Hacienda Darasa POS System",
    slug: "hacienda-darasa",
    image: "/projects/hacienda-darasa/cover.png",
    logo: "/projects/hacienda-darasa/logo.png",
    type: "caseStudy",
  },
  {
    title: "ResearchTree Research Portal",
    slug: "researchtree",
    image: "/projects/researchtree/cover.png",
    logo: "/projects/researchtree/logo.png",
    type: "caseStudy",
  },

  {
    title: "Hean Mobile App",
    slug: "hean",
    image: "/projects/hean/cover.png",
    logo: "/projects/hean/logo.png",
    type: "caseStudy",
  },
  {
    title: "classy-va",
    slug: "classy-va",
    logo: "/projects/classy-va/logo.png",
    image: "/projects/classy-va/cover.png",
    type: "caseStudy",
  },
    {
    title: "Jbc Resort",
    slug: "jbc-resort",
    image: "/projects/jbc-resort/cover.png",
    logo: "/projects/jbc-resort/logo.png",
    type: "featuredDesign",
  },

  {
    title: "move-mo-landingpage",
    slug: "move-mo-landingpage",
    image: "/projects/move-mo-landingpage/move-mo.png",
    logo: "/projects/move-mo/logo.png",
    type: "featuredDesign",
  },

  {
    title: "Lspu-website",
    slug: "lspu-website",
    image: "/projects/lspu-website/cover.png",
    logo: "/projects/lspu-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "Jeremias Website",
    slug: "jeremias-website",
    image: "/projects/jeremias-website/cover.png",
    logo: "/projects/jeremias-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "Game-Website",
    slug: "game-website",
    image: "/projects/game-website/cover.png",
    logo: "/projects/game-website/logo.png",
    type: "featuredDesign",
  },

  {
    title: "ayra-mariano",
    slug: "ayra-mariano",
    image: "/projects/ayra-mariano/cover.png",
    logo: "/projects/ayra-mariano/logo.png",
    type: "featuredDesign",
  },
  {
    title: "bass-website",
    slug: "bass-website",
    image: "/projects/bass-website/cover.png",
    logo: "/projects/bass-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "Iphone-Website",
    slug: "iphone-website",
    image: "/projects/iphone-website/cover.png",
    logo: "/projects/iphone-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "hacienda-darasa-landingpage",
    slug: "hacienda-darasa-landingpage",
    image: "/projects/hacienda-darasa-landingpage/cover.png",
    logo: "/projects/hacienda-darasa-landingpage/logo.png",
    type: "featuredDesign",
  },
  {
    title: "travel-website",
    slug: "travel-website",
    image: "/projects/travel-website/cover.png",
    logo: "/projects/travel-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "electronic-website",
    slug: "electronic-website",
    image: "/projects/electronic-website/cover.png",
    logo: "/projects/electronic-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "bank-website",
    slug: "bank-website",
    image: "/projects/bank-website/cover.png",
    logo: "/projects/bank-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "food-website",
    slug: "food-website",
    image: "/projects/food-website/cover.png",
    logo: "/projects/food-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "dress-website",
    slug: "dress-website",
    image: "/projects/dress-website/cover.png",
    logo: "/projects/dress-website/logo.png",
    type: "featuredDesign",
  },
  {
    title: "Reymart-wedding",
    slug: "reymart-wedding",
    image: "/projects/reymart-wedding/cover.gif",
    logo: "/projects/reymart-wedding/logo.png",
    type: "graphicDesign",
  },
  {
    title: "Jomar-wedding",
    slug: "jomar-wedding",
    image: "/projects/jomar-wedding/cover.gif",
    logo: "/projects/jomar-wedding/logo.png",
    type: "graphicDesign",
  },
  {
    title: "20years-memories",
    slug: "20years-memories",
    image: "/projects/20years-memories/cover.gif",
    logo: "/projects/20years-memories/logo.png",
    type: "graphicDesign",
  },
  {
    title: "Felicity-birthday",
    slug: "felicity-birthday",
    image: "/projects/felicity-birthday/cover.png",
    logo: "/projects/felicity-birthday/logo.png",
    type: "graphicDesign",
  },
  {
    title: "SKAP",
    slug: "skap",
    image: "/projects/skap/cover.gif",
    logo: "/projects/skap/logo.png",
    type: "graphicDesign",
  },

];

const createSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function CaseStudies() {
    const location = useLocation();
  return (
    <section
      id="selected-work"
      className="case-studies"
      aria-labelledby="case-studies-title"
    >

    <style>{`
    /* ========================================
        EDITABLE COLORS
    ======================================== */

    .case-studies {
        --case-background: #0a0a0a;
        --case-foreground: #fafafa;
        --case-grid-line: #27272a;
        --case-overlay: rgba(0, 0, 0, 0.8);
        --case-focus: #ffffff;
    }


    /* ========================================
        BASE
    ======================================== */

    .case-studies,
    .case-studies * {
        box-sizing: border-box;
    }

    .case-studies {
        position: relative;

        width: 100%;
        margin: 0;
        padding: 0 16px 120px;

        background: var(--case-background);
        color: var(--case-foreground);

        font-family:
        "Inter",
        ui-sans-serif,
        system-ui,
        sans-serif;
    }


    /* ========================================
        PROJECT GRID
    ======================================== */

    .case-studies-grid {
        position: relative;

        display: grid;
        grid-template-columns:
        repeat(3, minmax(0, 1fr));

        width: 100%;

        border-top:
        1px solid var(--case-grid-line);

        border-left:
        1px solid var(--case-grid-line);
    }


    /* ========================================
        PROJECT CARD
    ======================================== */

    .case-study-card {
        position: relative;

        display: grid;

        width: 100%;
        min-width: 0;
        aspect-ratio: 3 / 2;

        overflow: hidden;

        background: var(--case-background);
        color: var(--case-foreground);

        border-right:
        1px solid var(--case-grid-line);

        border-bottom:
        1px solid var(--case-grid-line);

        text-decoration: none;
        cursor: none;
    }


    /* ========================================
        COVER IMAGE
    ======================================== */

      .case-study-cover {
        position: absolute;

        /* Centered spacing */
        top: 6%;
        left: 8%;

        z-index: 1;
        display: block;

        /* Exact inner size */
        width: 84%;
        height: 88%;

        object-fit: contain;

        transform: scale(1);
        transform-origin: center;

        transition:
            transform 260ms
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        .case-study-cover {
        position: absolute;

        top: 6%;
        left: 8%;

        z-index: 1;
        display: block;

        width: 84%;
        height: 88%;

        object-fit: contain;

        transform: scale(1);
        transform-origin: center;

        transition:
          transform 260ms
          cubic-bezier(0.22, 1, 0.36, 1);
      }

      /* Idagdag dito */
      .case-study-cover--full {
        top: 0;
        left: 0;

        width: 100%;
        height: 100%;

        object-fit: cover;
      }


    /* ========================================
        DARK HOVER OVERLAY
    ======================================== */

    .case-study-dark-overlay {
        position: absolute;
        inset: 0;
        z-index: 2;

        background: var(--case-overlay);
        opacity: 0;

        pointer-events: none;

        transition:
        opacity 240ms ease-out;
    }


    /* ========================================
        PROJECT LOGO
    ======================================== */

        .case-study-logo-layer {
        position: absolute;
        inset: 0;
        z-index: 3;

        width: 100%;
        height: 100%;

        opacity: 0;
        pointer-events: none;

        transform: scale(0.98);

        transition:
            opacity 240ms ease-out,
            transform 260ms
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        .case-study-logo-image {
        display: block;

        width: 100%;
        height: 100%;

        object-fit: contain;
        background: transparent;
        }

    /* ========================================
        CARD HOVER AND KEYBOARD FOCUS
    ======================================== */

    .case-study-card:hover .case-study-cover,
    .case-study-card:focus-visible
        .case-study-cover {
        transform: scale(1.03);
    }

    .case-study-card:hover
        .case-study-dark-overlay,
    .case-study-card:focus-visible
        .case-study-dark-overlay {
        opacity: 1;
    }

    .case-study-card:hover
    .case-study-logo-layer,
    .case-study-card:focus-visible
    .case-study-logo-layer {
    opacity: 1;
    transform: scale(1);
    }

    .case-study-card:focus-visible {
        outline:
        2px solid var(--case-focus);

        outline-offset: -4px;
    }


    /* ========================================
        CUSTOM CURSOR
    ======================================== */

    .case-study-custom-cursor {
        z-index: 50;
        pointer-events: none;
    }

    .case-study-cursor-content {
        position: relative;

        width: max-content;
        height: max-content;

        filter:
        drop-shadow(
            0 8px 16px
            rgba(0, 0, 0, 0.28)
        );
    }

    .case-study-cursor-icon {
        display: block;

        width: 26px;
        height: 31px;
    }

    .case-study-cursor-label {
        position: absolute;
        top: 24px;
        left: 19px;

        width: max-content;
        padding: 5px 10px;

        color: inherit;
        background: transparent;

        border:
        1px solid rgba(255, 255, 255, 0.35);

        border-radius: 5px;

        font-family:
        "Inter",
        ui-sans-serif,
        system-ui,
        sans-serif;

        font-size: 12px;
        font-weight: 600;
        line-height: 18px;
        letter-spacing: -0.1px;
        white-space: nowrap;

        transition:
        background-color 160ms ease,
        color 160ms ease;
    }


    /* ========================================
        ACCESSIBILITY
    ======================================== */

    .sr-only {
        position: absolute;

        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;

        overflow: hidden;

        clip: rect(0, 0, 0, 0);
        white-space: nowrap;

        border: 0;
    }


    /* ========================================
        TABLET
    ======================================== */

    @media (max-width: 900px) {
        .case-studies-grid {
        grid-template-columns:
            repeat(2, minmax(0, 1fr));
        }
    }


    /* ========================================
        MOBILE
    ======================================== */

    @media (max-width: 600px) {
        .case-studies {
        padding-inline: 12px;
        padding-bottom: 80px;
        }

        .case-studies-grid {
        grid-template-columns: 1fr;
        }

        .case-study-card {
        aspect-ratio: 4 / 3;
        padding: 20px;
        }
    }


    /* ========================================
        TOUCH DEVICES
    ======================================== */

    @media (hover: none), (pointer: coarse) {
        .case-study-card {
        cursor: auto;
        }

        .case-study-custom-cursor {
        display: none !important;
        }

        .case-study-dark-overlay {
        opacity: 0.18;
        }

        .case-study-logo-layer {
        width: min(24%, 110px);
        opacity: 0.85;

        transform:
            translate(-50%, -50%)
            scale(0.8);
        }
    }


    /* ========================================
        REDUCED MOTION
    ======================================== */

    @media (prefers-reduced-motion: reduce) {
        .case-study-cover,
        .case-study-dark-overlay,
        .case-study-logo-layer {
        transition: none;
        }
    }
    `}</style>

      <h2
        id="case-studies-title"
        className="sr-only"
      >
        Selected UX Case Studies
      </h2>

<div className="case-studies-grid">
  {caseStudies.map((project) => {
    const cursorTheme = cursorThemes[project.type];
    const projectSlug =
      project.slug ?? createSlug(project.title);

    return (
      <Link
        to={`/work/${projectSlug}`}
        className="case-study-card"
        state={{ fromSelectedWork: true }}
        onClick={() => {
            sessionStorage.setItem(
            `portfolio-scroll:${location.key}`,
            String(window.scrollY)
            );
        }}
        aria-label={`View ${project.title}`}
      >
        <Cursor
          attachToParent
          variants={{
            initial: {
              scale: 0.35,
              opacity: 0,
            },
            animate: {
              scale: 1,
              opacity: 1,
            },
            exit: {
              scale: 0.35,
              opacity: 0,
            },
          }}
          transition={{
            ease: "easeOut",
            duration: 0.14,
          }}
          className="case-study-custom-cursor"
        >
          <div className="case-study-cursor-content">
            <MouseIcon
              className="case-study-cursor-icon"
              color={cursorTheme.color}
              outlineColor={cursorTheme.outlineColor}
            />

            <span
              className="case-study-cursor-label"
              style={{
                backgroundColor: cursorTheme.color,
                color: cursorTheme.textColor,
              }}
            >
              {cursorTheme.label}
            </span>
          </div>
        </Cursor>


        <img
          className={`case-study-cover ${
          project.type === "graphicDesign"
            ? "case-study-cover--full"
            : ""
        }`}
        
          src={project.image}
          alt={`${project.title} cover`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <span
          className="case-study-dark-overlay"
          aria-hidden="true"
        />

       {project.logo && (
        <span
            className="case-study-logo-layer"
            aria-hidden="true"
        >
            <img
            className="case-study-logo-image"
            src={project.logo}
            alt=""
            onError={(event) => {
                event.currentTarget.style.display = "none";
            }}
            />
        </span>
        )}
      </Link>
    );
  })}
</div>
    </section>
  );
}