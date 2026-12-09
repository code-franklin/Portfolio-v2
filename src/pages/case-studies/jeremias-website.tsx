import FullPageWebDesign from "./components/full-page-web-design";

type JeremiasWebsiteProps = {
  onBack: () => void;
};

const JEREMIAS_WEBPAGE =
  "/projects/jeremias-website/media/jeremias-webpage.png";

export default function JeremiasWebsite({ onBack }: JeremiasWebsiteProps) {
  return (
    <FullPageWebDesign
      image={JEREMIAS_WEBPAGE}
      alt="Full Jeremias resort website design"
      onBack={onBack}
      accentColor="#ef4444"
      backgroundColor="#ffffff"
    />
  );
}
