import Marquee from "@/components/ui/marquee";
import Image from "next/image";

const Cryptocurrencies = () => {
  const coinImgs = [
    "/static/coinsvgs/binance.svg",
    "/static/coinsvgs/bitcoin.svg",
    "/static/coinsvgs/cardano.svg",
    "/static/coinsvgs/chainlink.svg",
    "/static/coinsvgs/dai.svg",
    "/static/coinsvgs/dogecoin.svg",
    "/static/coinsvgs/ether.svg",
    "/static/coinsvgs/litecoin.svg",
    "/static/coinsvgs/matic.svg",
    "/static/coinsvgs/polkadot.svg",
    "/static/coinsvgs/solana.svg",
    "/static/coinsvgs/ton.png",
    "/static/coinsvgs/usdc.svg",
    "/static/coinsvgs/usdt.svg",
    "/static/coinsvgs/world-coin.png",
    "/static/coinsvgs/xrp.svg",
  ];

  return (
    <div className="flex items-center justify-center flex-col gap-5 py-20">
      <h1 className="text-2xl md:text-4xl font-bold font-neue px-5">
        Cryptocurrencies that work with{" "}
        <span className="text-primary">CDL</span>
      </h1>
      <div className="flex flex-col w-full py-10">
        <Marquee className="[--duration:20s]">
          {coinImgs.map((coinImg, index) => (
            <Image
              src={coinImg}
              width={64}
              height={64}
              alt={"coin image" + index}
              loading="lazy"
              quality={100}
              key={index}
            />
          ))}
        </Marquee>
        <Marquee reverse className="[--duration:20s]">
          {coinImgs.map((coinImg, index) => (
            <Image
              src={coinImg}
              width={64}
              height={64}
              alt={"coin image" + index}
              loading="lazy"
              quality={100}
              key={index}
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default Cryptocurrencies;
