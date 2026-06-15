import AboutBanner from "@/components/sections/about/AboutBanner";
import FaqSection from "@/components/sections/about/FaqSection";
import OurTeam from "@/components/sections/about/OurTeam";
import StayInformed from "@/components/sections/about/StayInformed";
import BetterData from "@/components/sections/about/BetterData";
import WhatIsCrypto from "@/components/sections/about/WhatIsCrypto";
import Cryptocurrencies from "@/components/sections/about/Cryptocurrencies";
import MarketTrend from "@/components/sections/about/MarketTrend";

const AboutPage = () => {
  return (
    <div className="flex flex-col w-full max-w-screen overflow-hidden">
      <AboutBanner />
      <WhatIsCrypto />
      <Cryptocurrencies />
      <MarketTrend />
      <BetterData />
      <OurTeam />
      <FaqSection />
      <StayInformed />
    </div>
  );
};

export default AboutPage;
