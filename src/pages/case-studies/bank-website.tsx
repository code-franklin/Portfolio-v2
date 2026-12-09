import FullPageWebDesign from "./components/full-page-web-design";

type BankWebsiteProps = {
  onBack: () => void;
};

const BANK_WEBPAGE =
  "/projects/bank-website/media/bank-webpage.png";

export default function BankWebsite({ onBack }: BankWebsiteProps) {
  return (
    <FullPageWebDesign
      image={BANK_WEBPAGE}
      alt="Full digital banking website design"
      onBack={onBack}
      accentColor="#ff4b22"
    />
  );
}
