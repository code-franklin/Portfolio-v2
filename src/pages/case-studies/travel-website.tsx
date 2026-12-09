import FullPageWebDesign from "./components/full-page-web-design";

type TravelWebsiteProps = {
  onBack: () => void;
};

const TRAVEL_WEBPAGE =
  "/projects/travel-website/media/travel-webpage.png";

export default function TravelWebsite({ onBack }: TravelWebsiteProps) {
  return (
    <FullPageWebDesign
      image={TRAVEL_WEBPAGE}
      alt="Full travel booking website design"
      onBack={onBack}
      accentColor="#ff4a16"
    />
  );
}
