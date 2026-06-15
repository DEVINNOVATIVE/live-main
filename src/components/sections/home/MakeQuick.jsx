import SecondaryButton from "@/components/buttons/SecondaryButton";
import Image from "next/image";
import Link from "next/link";

const MakeQuick = () => {
  return (
    <div className="flex w-full items-center bg-[#7100BD] max-h-[400px] justify-center">
      <div className="flex flex-col gap-3 w-full max-w-7xl py-20 px-5 relative">
        <h1 className="md:text-[44px] text-lg md:leading-[48px] max-w-[750px] font-bold font-neue uppercase">
          Make quick and calculated moves on-chain with Crypto Data Live
        </h1>
        <Link href="/contact">
          <SecondaryButton title="Talk to an expert" className="w-fit" />
        </Link>
        <div className="absolute hidden md:block right-0 top-0">
          <Image
            src="/static/bg/home/make-quick-bg.svg"
            width={700}
            height={400}
            alt="Rectangles"
            loading="lazy"
          />
        </div>
        <div className="absolute md:hidden right-0 top-0">
          <Image
            src="/static/bg/home/make-quick-bg.svg"
            width={300}
            height={150}
            alt="Rectangles"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default MakeQuick;
