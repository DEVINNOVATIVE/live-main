import BringPrecision from "@/components/sections/home/BringPrecision";
// import CommunityBuilding from "@/components/sections/home/CommunityBuilding";
import MainBanner from "@/components/sections/home/MainBanner";
import MakeQuick from "@/components/sections/home/MakeQuick";
import SimpleScalable from "@/components/sections/home/SimpleScalable";
import ThreeCards from "@/components/sections/home/ThreeCards";
import TopCompaniesStrip from "@/components/sections/home/TopCompaniesStrip";
import WhatsNewSection from "@/components/sections/home/WhatsNewSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full max-w-screen overflow-hidden">
      <MainBanner />
      <TopCompaniesStrip />
      <WhatsNewSection />
      <ThreeCards />
      <BringPrecision />
      <SimpleScalable />
      {/* <CommunityBuilding /> */}
      <MakeQuick />
    </div>
  );
}
