import FullPageWebDesign from "./components/full-page-web-design";

type HaciendaDarasaLandingPageProps = {
  onBack: () => void;
};

const HACIENDA_WEBPAGE =
  "/projects/hacienda-darasa-landingpage/media/hacienda-webpage.png";

export default function HaciendaDarasaLandingPage({
  onBack,
}: HaciendaDarasaLandingPageProps) {
  return (
    <FullPageWebDesign
      image={HACIENDA_WEBPAGE}
      alt="Full Hacienda Darasa website design"
      onBack={onBack}
      accentColor="#69b96b"
      backgroundColor="#ffffff"
    />
  );
}
