import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import MoveMoCaseStudy from "./pages/case-studies/move-mo";
import ResearchTreeCaseStudy from "./pages/case-studies/researchtree";
import HaciendaCaseStudy from "./pages/case-studies/hacienda";
import HeanCaseStudy from "./pages/case-studies/hean";
import ClassyVaCaseStudy from "./pages/case-studies/classy-va";
import JbcResortCaseStudy from "./pages/case-studies/jbc-resort";
import MoveMoLandingPage from "./pages/case-studies/move-mo-landingpage";
import LspuWebsite from "./pages/case-studies/lspu-website";

import IphoneWebsite from "./pages/case-studies/iphone-website";
import AyraMariano from "./pages/case-studies/ayra-mariano";
import BankWebsite from "./pages/case-studies/bank-website";
import BassWebsite from "./pages/case-studies/bass-website";
import DressWebsite from "./pages/case-studies/dress-website";
import ElectronicWebsite from "./pages/case-studies/electronic-website";
import GameWebsite from "./pages/case-studies/game-website";
import HaciendaDarasaLandingPage from "./pages/case-studies/hacienda-darasa-landingpage";
import JeremiasWebsite from "./pages/case-studies/jeremias-website";
import FoodWebsite from "./pages/case-studies/food-website";
import TravelWebsite from "./pages/case-studies/travel-website";
import ReymartWedding from "./pages/case-studies/reymart-wedding";
import JomarWedding from "./pages/case-studies/jomar-wedding";
import TwentyYearsMemories from "./pages/case-studies/20years-memories";
import FelicityBirthday from "./pages/case-studies/felicity-birthday";
import Skap from "./pages/case-studies/skap";

export default function ProjectEmpty() {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams();

  const handleBack = () => {
    const state = location.state as {
      fromSelectedWork?: boolean;
    } | null;

    if (state?.fromSelectedWork) {
      navigate(-1);
      return;
    }

    navigate("/", { replace: true });
  };

  const projectName =
    slug?.replaceAll("-", " ") ?? "Project";

  if (slug === "move-mo") {
    return <MoveMoCaseStudy onBack={handleBack} />;
  }

  if (slug === "researchtree") {
    return <ResearchTreeCaseStudy onBack={handleBack} />;
  }

  if (slug === "hacienda-darasa") {
    return <HaciendaCaseStudy onBack={handleBack} />;
  }

  if (slug === "hean") {
    return <HeanCaseStudy onBack={handleBack} />;
  }

  if (slug === "classy-va") {
    return <ClassyVaCaseStudy onBack={handleBack} />;
  }

  if (slug === "jbc-resort") {
    return <JbcResortCaseStudy onBack={handleBack} />;
  }

  if (slug === "move-mo-landingpage") {
    return <MoveMoLandingPage onBack={handleBack} />;
  }

  if (slug === "lspu-website") {
    return <LspuWebsite onBack={handleBack} />;
  }

  if (slug === "iphone-website") {
    return <IphoneWebsite onBack={handleBack} />;
  }

  if (slug === "ayra-mariano") {
    return <AyraMariano onBack={handleBack} />;
  }

  if (slug === "bank-website") {
    return <BankWebsite onBack={handleBack} />;
  }

  if (slug === "bass-website") {
    return <BassWebsite onBack={handleBack} />;
  }

  if (slug === "dress-website") {
    return <DressWebsite onBack={handleBack} />;
  }

  if (slug === "electronic-website") {
    return <ElectronicWebsite onBack={handleBack} />;
  }

  if (slug === "game-website") {
    return <GameWebsite onBack={handleBack} />;
  }

  if (slug === "hacienda-darasa-landingpage") {
    return <HaciendaDarasaLandingPage onBack={handleBack} />;
  }

  if (slug === "jeremias-website") {
    return <JeremiasWebsite onBack={handleBack} />;
  }

  if (slug === "food-website") {
    return <FoodWebsite onBack={handleBack} />;
  }

  if (slug === "travel-website") {
    return <TravelWebsite onBack={handleBack} />;
  }

  if (slug === "reymart-wedding") {
    return <ReymartWedding onBack={handleBack} />;
  }

  if (slug === "jomar-wedding") {
    return <JomarWedding onBack={handleBack} />;
  }

  if (slug === "20years-memories") {
    return <TwentyYearsMemories onBack={handleBack} />;
  }

  if (slug === "felicity-birthday") {
    return <FelicityBirthday onBack={handleBack} />;
  }

  if (slug === "skap") {
    return <Skap onBack={handleBack} />;
  }

  return (
    <main className="project-empty">
      <style>{`
        .project-empty,
        .project-empty * {
          box-sizing: border-box;
        }

        .project-empty {
          min-height: 100vh;
          padding: 32px;
          background: #0a0a0a;
          color: #fafafa;
          font-family: "Inter", sans-serif;
        }

        .project-empty-back {
          appearance: none;
          padding: 0;
          border: 0;
          background: transparent;
          color: #a1a1aa;
          font: inherit;
          font-size: 14px;
          cursor: pointer;
        }

        .project-empty-content {
          display: grid;
          min-height: calc(100vh - 100px);
          place-content: center;
          text-align: center;
        }

        .project-empty-label {
          color: #71717a;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .project-empty-title {
          margin: 16px 0 0;
          font-size: clamp(40px, 8vw, 100px);
          line-height: 0.95;
          text-transform: capitalize;
        }

        .project-empty-message {
          margin-top: 24px;
          color: #a1a1aa;
        }
      `}</style>

      <button
        type="button"
        className="project-empty-back"
        onClick={handleBack}
      >
        ← Back to Selected Work
      </button>

      <section className="project-empty-content">
        <div>
          <p className="project-empty-label">Project page</p>
          <h1 className="project-empty-title">{projectName}</h1>
          <p className="project-empty-message">
            Case study content will be added here.
          </p>
        </div>
      </section>
    </main>
  );
}
