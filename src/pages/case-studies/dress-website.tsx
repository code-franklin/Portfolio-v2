import FullPageWebDesign from "./components/full-page-web-design";

type DressWebsiteProps = {
  onBack: () => void;
};

const DRESS_WEBPAGE =
  "/projects/dress-website/media/dress-webpage.png";

export default function DressWebsite({ onBack }: DressWebsiteProps) {
  return (
    <FullPageWebDesign
      image={DRESS_WEBPAGE}
      alt="Full fashion and dress ecommerce website design"
      onBack={onBack}
      accentColor="#ff2f92"
    />
  );
}
