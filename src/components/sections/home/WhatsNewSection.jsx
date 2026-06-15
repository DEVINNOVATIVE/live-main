"use client";

import { leftVariant } from "@/lib/animation-variants";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";

const WhatsNewSection = () => {
  const whatsNewData = [
    {
      imageText: "Greater depth to our raw data",
      imgUrl: "/static/whats-new/1.png",
      title: "Price Slippage Curves",
      desc: "Get more accurate pricing based on the specific volume you want to buy",
    },
    {
      imageText: "Never miss a move with our auto-alerts",
      imgUrl: "/static/whats-new/2.png",
      title: "Alerts System Upgrades",
      desc: "Receive timely alerts by Slack, WhatsApp, SMS, or push-based API",
    },
    {
      imageText: "Fine tune your analytics with our custom builder",
      imgUrl: "/static/whats-new/3.png",
      title: "Custom Analytics Builder",
      desc: "Enhance our analytics or build your own for a bespoke trading edge",
    },
    {
      imageText: "Cut through the noise with personalised news",
      imgUrl: "/static/whats-new/4.png",
      title: "Personalised News",
      desc: "Get the news that matters to your strategy when and how you need it",
    },
    {
      imageText: "Maximise Excel capabilities",
      imgUrl: "/static/whats-new/5.png",
      title: "Excel Integration",
      desc: "Receive real-time data directly into Excel to power your reports and forecasts",
    },
    {
      imageText: "Greater transparency with direct blockchain access",
      imgUrl: "/static/whats-new/6.png",
      title: "Tailored Blockchain Access",
      desc: "Directly integrate the Crypto Data Live Data blockchain and all its data",
    },
    {
      imageText: "Bringing CDL data to the blockchain",
      imgUrl: "/static/whats-new/7.png",
      title: "On-Chain Data",
      desc: "Bringing industry-leading analytics to the blockchain via smart contract integration",
    },
  ];

  return (
    <div className="flex items-center flex-col justify-start w-full max-w-screen overflow-hidden">
      <div className="flex flex-col gap-10 w-full max-w-7xl px-5 pt-16 pb-20 border-y border-white/10">
        <motion.div
          initial="hide"
          whileInView="show"
          exit="show"
          variants={leftVariant(0)}
          className="font-neue text-3xl md:text-[45px] font-bold uppercase md:leading-[50px]"
        >
          What's new?
        </motion.div>
        <Carousel
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
        >
          <CarouselContent>
            {whatsNewData.map((card, index) => (
              <CarouselItem
                className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                key={index}
              >
                <div className="flex flex-col w-full px-2">
                  {card.imgUrl ? (
                    <Image
                      src={card.imgUrl}
                      width={362}
                      height={273}
                      loading="lazy"
                      alt={card.title}
                      style={{ maxHeight: '200px', height: 'auto', width: 'auto' }}
                    />
                  ) : (
                    <div className="w-full h-[203px] p-5 text-3xl font-apfel border-t-4 border-blue-300/50 border-b-2 font-bold bg-primary/10 rounded-[24px] flex items-center justify-center">
                      {card.imageText}
                    </div>
                  )}
                  <div className="flex flex-col gap-2 w-full pt-4 px-2">
                    <h1 className="text-2xl font-apfel font-bold">
                      {card.title}
                    </h1>
                    <p className="text-sm font-bold text-custom-gray font-apfel">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default WhatsNewSection;
