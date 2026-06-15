"use client";

import { useState, useEffect } from "react";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { BorderBeam } from "@/components/ui/border-beam";
import { FlipWords } from "@/components/ui/flip-words";
import Image from "next/image";
import Link from "next/link";

const MainBanner = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Show skeleton loader for 1 second

    return () => clearTimeout(timer);
  }, []);

  const words = ["Trade Smarter", "Build better", "Act faster"];
  const words2 = ["sharper", "cleaner", "deeper"];

  return (
    <div className="flex flex-col items-center justify-center w-full relative h-full min-h-[55rem]">
      <div className="absolute top-0 left-0 -z-10">
        <Image
          src="/static/bg/home/main-gradient.svg"
          width={585}
          height={878}
          alt="Gradient"
          loading="lazy"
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
      <div className="grid lg:grid-cols-2 w-full gap-5 max-w-7xl px-5 h-full">
        <div className="flex flex-col w-full gap-10 lg:gap-20 items-center lg:pt-10 py-10 pt-32">
          <div className="uppercase bg-primary rounded-full px-4 py-2 text-xs">
            + Institution data - for everyone
          </div>
          <div className="flex flex-col w-full gap-3">
            <div className="text-3xl leading-6 flex flex-wrap gap-3 lg:text-[50px] lg:leading-[45px] font-bold font-neue max-w-[681px]">
              <FlipWords className="text-primary" words={words} /> with
              <FlipWords className="text-primary" words={words2} /> data
            </div>
            <span className="lg:text-[20px] max-w-[630px] text-custom-gray">
              Beat the institutions at their own game with low latency,
              high-fidelity data. Level-up your trading strategies thanks to
              real-time analytics with unparalleled accuracy and predictive AI
              capabilities unique to each and every user.
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-5 w-full">
            <Link
              className="w-full sm:w-fit"
              href="/about"
            >
              <PrimaryButton title="Learn More" className="w-full sm:w-fit" />
            </Link>
            <Link className="w-full sm:w-fit" href="/contact">
              <SecondaryButton
                title="Talk to an Expert"
                className="w-full sm:w-fit"
              />
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center w-full flex-col h-fit relative rounded-xl">
          {isLoading ? (
            // Skeleton loader
            <div className="flex items-center justify-center bg-[#1C1A42]/50 py-5 px-3 rounded-xl w-full aspect-square">
              <div className="grid grid-cols-[3fr_7.5fr] gap-4 w-full h-full bg-gray-800/20 p-2 rounded-lg">
                <div className="w-full h-full hidden md:flex flex-col pt-32 p-3 gap-5 bg-gray-700/30 rounded-lg">
                  <div className="w-full h-4 bg-gray-600 rounded-md animate-pulse"></div>
                  <div className="w-full h-4 bg-gray-600 rounded-md animate-pulse"></div>
                  <div className="w-full h-4 bg-gray-600 rounded-md animate-pulse"></div>
                  <div className="w-full h-4 bg-gray-600 rounded-md animate-pulse"></div>
                  <div className="w-full h-4 bg-gray-600 rounded-md animate-pulse"></div>
                </div>
                <div className="w-full h-full bg-gray-800/15 gap-1 p-6 rounded-lg hidden md:flex flex-col">
                  <div className="flex justify-between gap-5">
                    <div className="h-5 w-32 bg-gray-700 rounded-md animate-pulse"></div>
                    <div className="flex items-center gap-1">
                      <div className="size-4 rounded bg-gray-700 animate-pulse"></div>
                      <div className="size-4 rounded bg-gray-700 animate-pulse"></div>
                      <div className="size-4 rounded bg-gray-700 animate-pulse"></div>
                      <div className="size-4 rounded bg-gray-700 animate-pulse"></div>
                      <div className="size-4 rounded bg-gray-700 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="w-1/2 h-3 rounded bg-gray-700 animate-pulse"></div>
                  <div className="grid grid-cols-4 py-2 gap-1">
                    <div className="w-full h-9 rounded-md bg-gray-700 animate-pulse"></div>
                    <div className="w-full h-9 rounded-md bg-gray-700 animate-pulse"></div>
                    <div className="w-full h-9 rounded-md bg-gray-700 animate-pulse"></div>
                    <div className="w-full h-9 rounded-md bg-gray-700 animate-pulse"></div>
                  </div>
                  <div className="bg-gray-700 h-56 w-full rounded animate-pulse"></div>
                  <div className="grid grid-cols-[6fr_4fr] gap-2">
                    <div className="grid grid-cols-3 h-fit gap-1">
                      <div className="w-full h-8 rounded bg-gray-700 animate-pulse"></div>
                      <div className="w-full h-8 rounded bg-gray-700 animate-pulse"></div>
                      <div className="w-full h-8 rounded bg-gray-700 animate-pulse"></div>
                      <div className="w-full h-8 rounded bg-gray-700 animate-pulse"></div>
                    </div>
                    <div className="h-32 w-full bg-gray-700 animate-pulse rounded-lg"></div>
                  </div>
                </div>
                {/* Mobile Skeleton */}
                <div className="w-full h-full rounded-md bg-gray-700 animate-pulse"></div>
                <div className="w-full h-full rounded-md bg-gray-700 animate-pulse"></div>
              </div>
            </div>
          ) : (
            // Actual content
            <div className="flex items-center justify-center bg-[#1C1A42]/50 py-5 px-3 rounded-xl w-full aspect-square">
              <div className="grid grid-cols-[3fr_7.5fr] w-full h-full bg-[#1C1A42]/50 p-2 rounded-lg">
                <div className="w-full h-full flex flex-col">
                  <Image
                    src="/static/home/sidebar.png"
                    quality={100}
                    width={255}
                    height={870}
                    alt="content"
                    loading="lazy"
                    className=""
                  />
                </div>
                <div className="flex flex-col items-end relative">
                  <Image
                    src="/static/home/dash-content.png"
                    width={1000}
                    height={1000}
                    alt="content"
                    loading="lazy"
                    quality={100}
                    className="absolute lg:-left-[24px]"
                  />
                </div>
              </div>
            </div>
          )}
          <BorderBeam size={250} duration={12} delay={9} />
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
