"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { bottomVariants, leftVariant } from "@/lib/animation-variants";
import BuiltSlider from "./BuiltSlider";

// const CompaniesSlider = dynamic(() => import("./CompaniesSlider"), {
//   ssr: false,
// });
const Marquee = dynamic(() => import("react-fast-marquee"), {
  ssr: false,
});

const TopCompaniesStrip = () => {
  return (
    <section className="relative flex w-full flex-col items-center pb-20 justify-center">
      <motion.div
        initial="hide"
        whileInView="show"
        exit="show"
        variants={bottomVariants(0.2)}
        className="w-full max-w-7xl py-5"
      >
        <Marquee>
          {/* <CompaniesSlider /> */}
          <BuiltSlider />
        </Marquee>
      </motion.div>
    </section>
  );
};

export default TopCompaniesStrip;
