// app/components/ThreeCards.jsx
import Image from "next/image";
import TrendingTable from "./TrendingTable";
import { formatCurrency } from "@/utils/formatters";

const fetchPopularCoins = async () => {
  try {
    const apiKey = process.env.NEXT_PUBLIC_COIN_MARKET_CAP_API_KEY;
    const symbols = ["BTC", "ETH", "BNB", "XRP", "SOL"];

    const response = await fetch(
      `https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=${symbols.join(
        ","
      )}`,
      {
        headers: {
          "X-CMC_PRO_API_KEY": apiKey,
        },
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) throw new Error("Failed to fetch popular coins.");

    const data = await response.json();

    return symbols.map((symbol) => {
      const coin = data.data[symbol];
      return {
        name: coin.symbol,
        price: `$${coin.quote.USD.price.toFixed(2)}`,
        marketCap: `${formatCurrency(
          coin.quote.USD.market_cap,
          2
        ).toLocaleString()}`,
        logo: `/static/coinsvgs/${coin.symbol.toLowerCase()}.svg`,
      };
    });
  } catch (error) {
    console.error("Error fetching popular coins:", error);
    return [];
  }
};

const ThreeCards = async () => {
  const popularCoins = await fetchPopularCoins();

  return (
    <div className="flex items-center justify-center w-full flex-col py-20">
      <div className="flex flex-col w-full max-w-7xl gap-10 px-5">
        <div
          className="w-full lg:grid flex flex-col-reverse lg:grid-cols-[4.5fr_5.5fr] gap-10 rounded-[30px] bg-[#18163C] border-t border-b-[2px] border-[#664DFF] p-5 md:p-10"
          style={{
            boxShadow: "0px 4px 100px 0px #664DFF80",
          }}
        >
          <div className="w-full lg:aspect-[6/5] overflow-hidden bg-gradient-to-t border-t border-x relative border-[#2A2B3A] rounded-[30px] flex flex-col justify-end px-5 lg:px-10 lg:pt-12 pt-6 from-[#ac91f6] via-[#18163C] to-[#18163C]">
            <TrendingTable coins={popularCoins} />
          </div>
          <div className="flex flex-col gap-5 justify-center lg:px-10">
            <div className="flex items-center gap-4">
              <Image
                src="/static/stars.svg"
                width={20}
                height={20}
                alt="stars"
                loading="lazy"
              />
              <span className="text-[#627FFF] uppercase tracking-[4px] font-bold">
              What is crypto Data live
              </span>
            </div>
            <h1
              className="text-[30px] leading-[38px] font-apfel font-bold"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, #FFFFFF 30%, rgba(255, 255, 255, 0.5) 84.77%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Transform your trading with live data
            </h1>
            <span className="text-[#77798F] text-lg leading-[32px]">
              Minimize risk and maximize gains with our timely, tradeable and
              trustworthy live data. CDL data and AI-driven market insights
              provide actionable warnings and real opportunities. Build your own
              indicators or use our personalized AI models.
            </span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          {/* BTC CARD */}
          <div
            className="w-full border-t border-b-[2px] border-[#664DFF] rounded-[30px] p-10 flex flex-col justify-between gap-24 bg-gradient-to-t from-[#A080F4] via-[#2e206d] to-[#2e206d]"
            style={{
              boxShadow: "0px 4px 100px 0px #664DFF80",
            }}
          >
            <div className="flex flex-col gap-5 justify-center">
              <div className="flex items-center gap-4">
                <Image
                  src="/static/stars.svg"
                  width={20}
                  height={20}
                  alt="stars"
                  loading="lazy"
                />
                <span className="text-[#627FFF] uppercase tracking-[4px] font-bold">
                  How It Works
                </span>
              </div>
              <h1
                className="text-[30px] leading-[38px] font-apfel font-bold"
                style={{
                  background:
                    "radial-gradient(50% 50% at 50% 50%, #FFFFFF 30%, rgba(255, 255, 255, 0.5) 84.77%)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                The next generation of oracles{" "}
              </h1>
              <span className="text-[#77798F] text-lg leading-[32px]">
                Harness real-time analytics and raw data, from source to
                on-chain. Whether you’re an individual, institution or
                enterprise, stay ahead of the curve with our verified, secure
                and meticulous oracle feeds.
              </span>
            </div>
            <div className="w-full h-[300px] rounded-[24px] bg-[#0F172A] border-b-4 border-t-2 border-blue-200/20 p-8 flex flex-col">
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold text-primary/70">
                  Bitcoin Price:
                </span>
                <h1 className="text-white text-3xl font-neue font-bold">
                  {popularCoins[0].price}
                </h1>
              </div>
              <div className="grid place-items-end grid-cols-[repeat(32,minmax(0,1fr))] gap-1 w-full h-full">
                <div className="w-full h-[40px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[50px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[35px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[90px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[95px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[80px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[70px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[100px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[110px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[60px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[135px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[124px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[112px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[140px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[40px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[50px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[35px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[90px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[95px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[80px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[70px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[100px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[110px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[60px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[135px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[124px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[112px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[140px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[135px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[124px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[112px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[140px] border-t-2 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
              </div>
            </div>
          </div>
          {/*  */}
          <div
            className="w-full border-t border-b-[2px] border-[#664DFF] justify-between rounded-[30px] p-10 flex flex-col gap-24 bg-gradient-to-t from-[#A080F4] via-[#2e206d] to-[#2e206d]"
            style={{
              boxShadow: "0px 4px 100px 0px #664DFF80",
            }}
          >
            <div className="flex flex-col gap-5 justify-center">
              <div className="flex items-center gap-4">
                <Image
                  src="/static/stars.svg"
                  width={20}
                  height={20}
                  alt="stars"
                  loading="lazy"
                />
                <span className="text-[#627FFF] uppercase tracking-[4px] font-bold">
                  How It Works
                </span>
              </div>
              <h1
                className="text-[30px] leading-[38px] font-apfel font-bold"
                style={{
                  background:
                    "radial-gradient(50% 50% at 50% 50%, #FFFFFF 30%, rgba(255, 255, 255, 0.5) 84.77%)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Customizable AI-driven insights
              </h1>
              <span className="text-[#77798F] text-lg leading-[32px]">
                Trade smarter and faster empowered by AI-enhanced insights,
                indicators and predictive pricing models. From advanced market
                analysis to news fact-checking, our AI Agents provide the most
                comprehensive cryptocurrency insights.
              </span>
            </div>
            <div className="w-full h-[300px] rounded-[24px] bg-[#0F172A] border-b-4 border-t-2 border-blue-200/20 p-8 flex flex-col">
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold text-primary/70">
                  Ethereum Price:
                </span>
                <h1 className="text-white text-3xl font-neue font-bold">
                  {popularCoins[1].price}
                </h1>
              </div>
              <div className="grid place-items-end grid-cols-[repeat(14,minmax(0,1fr))] gap-1 w-full h-full">
                <div className="w-full h-[70px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[30px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[150px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[90px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[40px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[85px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[70px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[99px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[150px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[130px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[150px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[130px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
                <div className="w-full h-[150px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3C4B74] to-[#16223D]"></div>
                <div className="w-full h-[130px] border-t-4 border-b border-blue-300 rounded-full bg-gradient-to-b from-[#3564A4] to-[#122243]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreeCards;
