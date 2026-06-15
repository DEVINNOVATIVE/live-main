"use client";

import { motion } from "framer-motion";
import { leftVariant } from "@/lib/animation-variants";
import Image from "next/image";

const WhatIsCrypto = () => {
  const features = [
    {
      icon: "/static/about/what-is/icon-1.svg",
      width: 56,
      height: 56,
      title: "AI-Powered Analytics",
      description:
        "Our AI Agents and algorithms provide lightning-fast intel on market trends and movements. Crypto moves quickly, that's why our AI is agile and forward-thinking",
      delay: 0,
    },
    {
      icon: "/static/about/what-is/icon-2.svg",
      width: 62,
      height: 50,
      title: "Comprehensive Market Coverage",
      description:
        "We aggregate data across multiple exchanges and sources, including pricing, volume and market sentiment, so you get powerful insights that make a real impact.",
      delay: 0.1,
    },
    {
      icon: "/static/about/what-is/icon-3.svg",
      width: 56,
      height: 56,
      title: "Secure and Decentralized",
      description:
        "Our global network of contributors combined with blockchain fundamentals ensures data integrity, the safeguarding of user information and secure transactions.",
      delay: 0.2,
    },
    {
      icon: "/static/about/what-is/icon-4.svg",
      width: 48,
      height: 62,
      title: "Developer-Driven",
      description:
        "Created for devs, by devs, CDL is the ecosystem for engineers, builders, institutional founders, individual traders and everyone who wants to stay ahead of the game on-chain.",
      delay: 0.3,
    },
  ];

  return (
    <div className="flex items-center justify-center flex-col w-full">
      <div className="grid md:grid-cols-2 w-full max-w-7xl px-5 gap-5 border-t border-white/20 py-10">
        <div className="flex flex-col justify-center gap-5 w-full">
          <h2 className="md:text-2xl uppercase font-neue font-bold text-primary tracking-[0.3em]">
            WHAT IS Crypto date Live ?
          </h2>
          <h1 className="text-3xl md:text-5xl font-bold font-neue">
            Accurate analytics for actionable insights
          </h1>
          <span>
            Cleaner data means deeper insights and smarter decisions. We’ve
            built a platform that delivers just that, empowering crypto traders
            and builders via real-time, razor-sharp analytics
          </span>
        </div>
        <Image
          src="/static/about/robot.png"
          width={716}
          height={491}
          alt="robot"
          loading="lazy"
          quality={100}
        />
      </div>
      <div className="grid sm:grid-cols-2 max-w-7xl gap-5 md:grid-cols-4 w-full px-5 pb-20 place-items-center border-b border-white/20">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial="hide"
            whileInView="show"
            exit="show"
            variants={leftVariant(feature.delay)}
            className="flex max-w-[269px] flex-col items-center gap-2"
          >
            <Image
              src={feature.icon}
              width={feature.width}
              height={feature.height}
              alt={`Icon ${index + 1}`}
            />
            <h1 className="text-center font-neue font-bold uppercase">
              {feature.title}
            </h1>
            <span className="text-center font-apfel text-white/75">
              {feature.description}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WhatIsCrypto;
