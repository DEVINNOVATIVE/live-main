"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const CommunityBuilding = () => {
  const events = [
    {
      month: "dec",
      day: "06",
      heading: "Virtual",
      desc: "Discovering the Crypto Data Live Build Program with Theoriq.ai",
      iconSrc: "/static/stars/star.svg",
    },
    {
      month: "dec",
      day: "06",
      heading: "Virtual",
      desc: "Link the crypto data live with swan link",
      iconSrc: "/static/stars/star2.svg",
    },
    {
      month: "dec",
      day: "06",
      heading: "Abu,Dhabi, United Arab Emirates",
      desc: "Abu Dhabi Finance Weeks",
      iconSrc: "/static/stars/star3.svg",
    },
  ];
  return (
    <div className="flex items-center justify-center w-full bg-white mb-16 text-black">
      <div className="w-full grid place-items-center lg:grid-cols-[490px_1fr] max-w-7xl gap-5 px-5 py-10">
        <div className="flex flex-col w-full lg:max-w-[490px]">
          <h3 className="md:text-[24px] font-neue uppercase md:leading-[28px]">
            COMMUNITY BUILDING
          </h3>
          <h1 className="text-3xl md:text-[34px] font-bold md:leading-[36px] py-2 font-apfel">
            Global capabilities delivered on a local level
          </h1>
          <div className="flex flex-col gap-4 w-full py-3">
            {events.map(({ month, day, heading, desc, iconSrc }, index) => (
              <EventInstance
                key={index}
                month={month}
                day={day}
                heading={heading}
                desc={desc}
                iconSrc={iconSrc}
              />
            ))}
          </div>
        </div>
        <div className="flex w-full">
          <Carousel
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            opts={{
              loop: true,
              align: "start",
            }}
          >
            <CarouselContent>
              <CarouselItem className="">
                <Image
                  src="/static/slider/1.png"
                  width={800}
                  height={450}
                  alt="star"
                  loading="lazy"
                />
              </CarouselItem>
              <CarouselItem className="">
                <Image
                  src="/static/slider/3.png"
                  width={800}
                  height={450}
                  alt="star"
                  loading="lazy"
                />
              </CarouselItem>
              <CarouselItem className="">
                <Image
                  src="/static/slider/4.png"
                  width={800}
                  height={450}
                  alt="star"
                  loading="lazy"
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
};

const EventInstance = ({ month, day, heading, desc, iconSrc }) => {
  return (
    <div className="flex w-full items-center gap-1">
      <div className="size-[60px] sm:size-[96px] aspect-square rounded-[10px] bg-[#130D1C] flex flex-col items-center justify-center gap-0.5 text-white">
        <span className="text-sm uppercase">{month}</span>
        <h1 className="md:text-[25px] text-xl md:leading-[30px] font-bold font-apfel">
          {day}
        </h1>
      </div>
      <div className="flex items-start gap-1">
        <Image src={iconSrc} width={24} height={24} alt="star" loading="lazy" />
        <div className="flex flex-col">
          <h1 className="text-sm md:text-[15px] font-bold font-neue uppercase">
            {heading}
          </h1>
          <span className="text-xs md:text-[15px] font-neue">{desc}</span>
        </div>
      </div>
    </div>
  );
};

export default CommunityBuilding;
