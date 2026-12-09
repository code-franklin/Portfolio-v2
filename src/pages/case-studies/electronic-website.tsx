import FullPageWebDesign from "./components/full-page-web-design";

type ElectronicWebsiteProps = {
  onBack: () => void;
};

const ELECTRONICS_WEBPAGE =
  "/projects/electronic-website/media/etronics-webpage.png";

export default function ElectronicWebsite({
  onBack,
}: ElectronicWebsiteProps) {
  return (
    <FullPageWebDesign
      image={ELECTRONICS_WEBPAGE}
      alt="Full electronics ecommerce website design"
      onBack={onBack}
      accentColor="#ff2fb2"
      backgroundColor="#f7f7f7"
    />
  );
}
