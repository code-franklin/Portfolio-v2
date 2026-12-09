import FullPageWebDesign from "./components/full-page-web-design";

type AyraMarianoProps = {
  onBack: () => void;
};

const AYRA_WEBPAGE =
  "/projects/ayra-mariano/media/ayra-webpage.png";

export default function AyraMariano({ onBack }: AyraMarianoProps) {
  return (
    <FullPageWebDesign
      image={AYRA_WEBPAGE}
      alt="Full Ayra Mariano music website design"
      onBack={onBack}
      accentColor="#ff174d"
    />
  );
}
