import FullPageWebDesign from "./components/full-page-web-design";

type IphoneWebsiteProps = {
  onBack: () => void;
};

const IPHONE_WEBPAGE =
  "/projects/iphone-website/media/apple-webpage.png";

export default function IphoneWebsite({ onBack }: IphoneWebsiteProps) {
  return (
    <FullPageWebDesign
      image={IPHONE_WEBPAGE}
      alt="Full Apple and iPhone website design"
      onBack={onBack}
      accentColor="#a78bfa"
    />
  );
}
