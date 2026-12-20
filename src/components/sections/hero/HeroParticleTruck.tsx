import ScreenWellHero from "@/components/showcase/ScreenWellHero";

type Button = { text: string; href: string };

type HeroParticleTruckProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  layout?: "split" | "stacked";
  ariaLabel?: string;
  className?: string;
  screens?: string[];
};

const DEFAULT_TRADING_SCREENS = [
  "https://img.b2bpic.net/free-photo/forex-trader-analyzing-market-growth_482257-121086.jpg",
  "https://img.b2bpic.net/free-photo/graphic-investment-stock-market-data-analysis-business_53876-167115.jpg",
  "https://img.b2bpic.net/free-photo/digital-devices-displaying-company-data_482257-119238.jpg",
  "https://img.b2bpic.net/free-photo/close-up-laptop-running-data-insights-empty-dark-office-late-night_482257-130090.jpg",
  "photo://financial trading chart monitor dashboard live candlestick graph",
  "photo://stock market crypto trading multi monitor workstation",
  "photo://forex trading screen technical analysis candlestick chart",
  "photo://financial stock index performance analytics dashboard"
];

const HeroParticleTruck = ({
  label = "GOLDENFELLER",
  title = "Professional Profit Sharing",
  description = "Partner with a professional trader. Keep 56% of net trading profits monthly with transparent direct or API options.",
  primaryButton = { text: "Explore Options", href: "#platform" },
  secondaryButton = { text: "Contact Trader", href: "#contact" },
  screens = DEFAULT_TRADING_SCREENS,
  ariaLabel,
  className,
}: HeroParticleTruckProps) => {
  return (
    <ScreenWellHero
      label={label}
      title={title}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      screens={screens}
      ariaLabel={ariaLabel}
      className={className}
      length={2.5}
    />
  );
};

export default HeroParticleTruck;
