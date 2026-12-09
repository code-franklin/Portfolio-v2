import FullPageWebDesign from "./components/full-page-web-design";

type GameWebsiteProps = {
  onBack: () => void;
};

const GAME_WEBPAGE =
  "/projects/game-website/media/game-webpage.png";

export default function GameWebsite({ onBack }: GameWebsiteProps) {
  return (
    <FullPageWebDesign
      image={GAME_WEBPAGE}
      alt="Full virtual reality gaming website design"
      onBack={onBack}
      accentColor="#ff7a18"
    />
  );
}
