import FullPageWebDesign from "./components/full-page-web-design";

type BassWebsiteProps = {
  onBack: () => void;
};

const BASS_WEBPAGE =
  "/projects/bass-website/media/bass-webpage.png";

export default function BassWebsite({ onBack }: BassWebsiteProps) {
  return (
    <FullPageWebDesign
      image={BASS_WEBPAGE}
      alt="Full bass headphones website design"
      onBack={onBack}
      accentColor="#ffffff"
    />
  );
}
