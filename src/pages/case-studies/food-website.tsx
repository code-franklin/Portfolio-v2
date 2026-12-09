import FullPageWebDesign from "./components/full-page-web-design";

type FoodWebsiteProps = {
  onBack: () => void;
};

const FOOD_WEBPAGE =
  "/projects/food-website/media/pfood-webpage.png";

export default function FoodWebsite({ onBack }: FoodWebsiteProps) {
  return (
    <FullPageWebDesign
      image={FOOD_WEBPAGE}
      alt="Full healthy food ordering website design"
      onBack={onBack}
      accentColor="#82b440"
      backgroundColor="#ffffff"
    />
  );
}
