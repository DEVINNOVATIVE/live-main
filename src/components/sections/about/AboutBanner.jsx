import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { BorderBeam } from "@/components/ui/border-beam";
import { FlipWords } from "@/components/ui/flip-words";
import Image from "next/image";
import Link from "next/link";

const AboutBanner = () => {
  const words = ["New", "Modern", "Emerging"];
  return (
    <div className="flex flex-col items-center justify-center w-full relative h-full">
      <div className="absolute top-0 left-0 -z-10">
        <Image
          src="/static/bg/home/main-gradient.svg"
          width={585}
          height={878}
          alt="Gradient"
          loading="eager"
        />
      </div>
      <div className="absolute -z-10">
        <Image
          src="/static/bg/home/main-bg.svg"
          width={1440}
          height={900}
          loading="lazy"
          alt="Gradient"
        />
      </div>
      <div className="grid lg:grid-cols-2 w-full gap-5 max-w-7xl pb-16 pt-32 px-5 h-full">
        <div className="flex flex-col justify-center w-full gap-10 lg:gap-20 items-center">
          <div className="flex flex-col w-full gap-3">
            <h1 className="text-4xl lg:text-[50px] lg:leading-[60px] font-bold font-neue max-w-[681px]">
              <FlipWords className="text-primary" words={words} />
              {"  "}
              <span className="text-primary">Age of</span>
              <br /> Financial Data
            </h1>
            <span className="lg:text-[20px] max-w-[630px] text-custom-gray">
              Our data doesn’t compromise. Our data disrupts. The global CDL
              network is building a new wave of oracles and feeds that reinvent
              how DeFi and TradFi data moves online and on-chain.
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-5 w-full">
            <Link href="/contact" className="w-full sm:w-fit">
              <SecondaryButton
                title="Talk to an Expert"
                className="w-full sm:w-fit"
              />
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center w-full h-full relative rounded-xl">
          <Image
            src="/static/about/about-bg.png"
            width={986}
            height={693}
            alt="map"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutBanner;
