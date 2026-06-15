"use client";

import { motion } from "framer-motion";
import TextAnimation from "@/components/ui/scroll-text";
import { leftVariant, rightVariants } from "@/lib/animation-variants";

const BetterData = () => {
  return (
    <div
      className="relative bg-white text-black flex w-full items-center justify-center"
      id="about-cdl"
    >
      <div className="flex w-full max-w-7xl py-10 flex-col border-y border-black/30">
        <div className="static z-10 grid w-full gap-10 px-5 py-10 md:grid-cols-2">
          <div className="flex flex-col gap-3 md:gap-10">
            <motion.h2
              initial="hide"
              whileInView="show"
              exit="show"
              variants={leftVariant(0)}
              className="font-neue uppercase tracking-[5px] text-primary md:text-[19px] md:leading-[24px]"
            >
              ABOUT CDL token
            </motion.h2>
            <TextAnimation
              text="Better data for a brighter future"
              variants={{
                hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
                visible: {
                  filter: "blur(0px)",
                  opacity: 1,
                  y: 0,
                  transition: { ease: "linear" },
                },
              }}
              classname="font-neue text-2xl font-bold uppercase md:leading-[42px] md:text-[38px]"
            />
            <motion.span
              initial="hide"
              whileInView="show"
              exit="show"
              variants={leftVariant(0.1)}
              className="max-w-[534px] font-apfel leading-[24px] text-[#898990]"
            >
              Bridging real-world analytics with decentralized apps, CDL is
              creating a new form of oracle that is scalable, secure and
              precise.
            </motion.span>
          </div>
          <div className="grid grid-cols-2">
            <motion.div
              initial="hide"
              whileInView="show"
              exit="show"
              variants={rightVariants(0)}
              className="flex items-center justify-end gap-2 border-y border-black/10 py-10 sm:gap-3"
            >
              <span className="text-xs sm:text-base">Real-Time Analytics</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 sm:h-9 sm:w-9">
                {arrow}
              </div>
            </motion.div>
            <motion.div
              initial="hide"
              whileInView="show"
              exit="show"
              variants={rightVariants(0.1)}
              className="flex items-center justify-end gap-2 border-y border-black/10 py-10 sm:gap-3"
            >
              <span className="text-xs sm:text-base">Advanced Security</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 sm:h-9 sm:w-9">
                {arrow}
              </div>
            </motion.div>
            <motion.div
              initial="hide"
              whileInView="show"
              exit="show"
              variants={rightVariants(0.2)}
              className="flex items-center justify-end gap-2 border-b border-black/10 py-10 sm:gap-3"
            >
              <span className="text-xs sm:text-base">Scalable Solutions</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 sm:h-9 sm:w-9">
                {arrow}
              </div>
            </motion.div>
            <motion.div
              initial="hide"
              whileInView="show"
              exit="show"
              variants={rightVariants(0.3)}
              className="flex items-center justify-end gap-2 border-b border-black/10 py-10 sm:gap-3"
            >
              <span className="text-xs sm:text-base">User Education</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 sm:h-9 sm:w-9">
                {arrow}
              </div>
            </motion.div>
          </div>
        </div>
        <div className="grid gap-10 px-5 py-10 lg:grid-cols-3">
          <motion.div
            initial="hide"
            whileInView="show"
            exit="show"
            variants={rightVariants(0)}
            className="flex flex-col gap-3 md:gap-10"
          >
            <h1 className="font-neue text-lg font-bold uppercase leading-[24px] md:text-[21px]">
              OUR VISION
            </h1>
            <span className="text-[#898990]">
              To become the leading crypto data platform, creating a fully
              decentralized ecosystem that fosters transparency and growth while
              fusing DeFi with TradFi so users benefit from the best of both
              worlds.
            </span>
          </motion.div>
          <motion.div
            initial="hide"
            whileInView="show"
            exit="show"
            variants={rightVariants(0.1)}
            className="flex flex-col gap-3 md:gap-10"
          >
            <h1 className="font-neue text-lg font-bold uppercase leading-[24px] md:text-[21px]">
              OUR MISSION
            </h1>
            <span className="text-[#898990]">
              To empower the next generation of blockchain builders and crypto
              data services by providing seamless integration, robust security
              and innovative solutions that drive value for businesses and
              brands globally.
            </span>
          </motion.div>
          <motion.div
            initial="hide"
            whileInView="show"
            exit="show"
            variants={rightVariants(0.2)}
            className="flex flex-col gap-3 md:gap-10"
          >
            <h1 className="font-neue text-lg font-bold uppercase leading-[24px] md:text-[21px]">
              CORE VALUE
            </h1>
            <span className="text-[#898990]">
              We ensure open access to high-quality data, user asset protection
              and intuitive oracle technology. Through frequent evaluation we
              continually evolve to provide market-leading services and
              solutions.
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const arrow = (
  <svg
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_3321_3904)">
      <path
        d="M8.00001 12.9362L12.6667 8.26957L8.00001 3.60291M12.6667 8.26957L3.33334 8.26957"
        stroke="black"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_3321_3904">
        <rect
          width="16"
          height="16"
          fill="white"
          transform="translate(0 0.269531)"
        />
      </clipPath>
    </defs>
  </svg>
);

const gradientSvg = (
  <svg
    width="1728"
    height="1737"
    className="lg:w-screen"
    viewBox="0 0 1728 1737"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#filter0_f_3301_3859)">
      <path
        d="M614.538 1147.9C425.046 1378.34 -574.033 1250.95 -667.924 1208.52C-819.369 1104.26 102.374 1024.38 144.039 755.045C177.37 539.58 836.691 719.924 1150.48 623.183C1687.92 457.493 2216.26 392.818 2281.73 528.584C2363.58 698.29 1324.35 819.636 1132.93 817.584C941.513 815.531 851.402 859.847 614.538 1147.9Z"
        fill="url(#paint0_linear_3301_3859)"
      />
    </g>
    <defs>
      <filter
        id="filter0_f_3301_3859"
        x="-1139.14"
        y="0.738068"
        width="3879.88"
        height="1735.66"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          stdDeviation="227.213"
          result="effect1_foregroundBlur_3301_3859"
        />
      </filter>
      <linearGradient
        id="paint0_linear_3301_3859"
        x1="2305.77"
        y1="289.773"
        x2="2096.62"
        y2="1429.77"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#D08BFE" />
        <stop offset="1" stopColor="#3104C2" stopOpacity="0.55" />
      </linearGradient>
    </defs>
  </svg>
);

export default BetterData;
