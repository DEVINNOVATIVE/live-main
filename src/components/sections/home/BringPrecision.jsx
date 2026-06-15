import AccordionItem from "@/components/accordion/AccordionItem";
import Image from "next/image";

// const fetchData = async () => {
//   const res = await fetch(
//     `https://newsapi.org/v2/everything?q=web3&apiKey=${process.env.NEXT_PUBLIC_NEWS_API}`
//   );
//   const data = await res.json();

//   return data.articles
//     .filter(
//       (article) =>
//         article.title && article.url && !article.title.includes("Removed")
//     )
//     .slice(0, 3)
//     .map((article) => ({
//       title: article.title,
//       content: article.description || "No description available.",
//       link: article.url ? `Read more` : "",
//     }));
// };

const BringPrecision = async () => {
  // const accordionData = await fetchData();
  const accordionData = [
    {
      title: "CDL for decentralized data",
      content:
        "We don't do averages. We do accuracy. Delivering data directly from source via CDL’s unique technology means our insights, indicators and signals are unmatched.",
      link: "CDL for decentralized data",
    },
    {
      title: "Integrate without friction",
      content:
        "Streamline workflows and increase efficiency with our robust APIs, web sockets and feeds. Fast moving markets like crypto require sub-second transfers of up-to-date data so you can make timely, informed decisions.",
      link: "Integrate without friction",
    },
    {
      title: "The power of the market right in your pocket",
      content:
        "Get insights and alerts via email, SMS, WhatsApp and more so you can stay on top of the latest key narratives, whale trades and major events. Prompt notifications mean you can react to market opportunities quickly and effectively.",
      link: "CDL Bridging the gap ",
    },
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center bg-white text-black">
      <div className="w-full max-w-[85rem] px-5 md:py-1 grid md:grid-cols-2 gap-12 py-10">
        <div className="flex flex-col justify-center h-full w-full md:pr-14">
          <h1 className="text-3xl md:text-[50px] pb-6 md:leading-[62px] font-medium md:pb-10">
            Bringing precision to decentralized data
          </h1>

          {accordionData.map((item, index) => (
            <AccordionItem
              defaultOpen={index == 0}
              key={index}
              title={item.title}
            >
              <p>{item.content}</p>
              {item.link && (
                <p className="font-bold font-apfel text-[#7F62FF] flex items-center gap-1">
                  {item.link} {rightArrow}
                </p>
              )}
            </AccordionItem>
          ))}
        </div>
        <Image
          src="/static/bring-prec.png"
          width={1232}
          alt="Pillar"
          loading="lazy"
          quality={100}
          height={1281}
          className="rounded-[8px]"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAFA3PEY8MlBGQUZaVVBfeMiCeG5uePWvuZHI/////////////////////////////////////////////////////////////////////////2wBDAQcHBwoICAoICAoKCgsLDAsODwwNDxEPDxESFhESExQXHhgaHBwkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCf/wAARCADIASwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAgEAACAQQCAwEAAAAAAAAAAAABAgQAAxEFBhIUFiEi/8QAFQEBAQAAAAAAAAAAAAAAAAAABAX/xAAfEQACAgIDAQEAAAAAAAAAAAABAwIRAAQSMUFRcfD/2gAMAwEAAhEDEQA/APgLxrAh1tNNLW9shTtJRFJB+lPAEmUkZ54evqlLEzyDiGpASq7EXwQZ5HFoYo69QFrqqSkkVRqBUx70gRfl+MOuFZo6dXKk3SLFdwXsdV1kISW1X+J/SBEr7EvbDlTo0sk8LTOWCQAQCuhtPdYXWkaBshA7AAY36jVZnGm3bGzNDo6nWZp8nB02m9YFWurSdAQMdEBHsoEfwc7pkGqmpYVS5gtG2lrfiKLIyBIHyzAKUHuIYZ9Wo1mGfHnkzGRStEqCyDXDUFcj6Lkd+It+Pdc2TDFPQsKu40KzLcYlQuSGW5F7FlPA13cT7IHu2jPQcnJ0n7HklXKNGF2nD8muqF1ZW6UjtyfUCno50IIckn8whb9or2TDjcog93KNMcmuvDK22q+a+tuaKKhNJcoIMcwAR8KnXK08hC9f8AZA5RtOyOeexmoFWdlmyFehuUChbRtdNcBTJ56mDo+OSdRMG0Uu3Ta1ykEKr2TnvGHmOcEXRexpx6KHKWm4FdOlqpyXNxuNVNxOS4ATyWDuvMg/WIfodZLeFapYrOXVxcRRNKMR1cQoAVjE9oGR49c/gJG1OdNcpRUnM9X6C2NvFVGmOFU2LNNZWChgDJ3MHm3kPWR11I3t7pa8XWEwnEt0qNmp1W63TYFVdSDyYGA+Q4B7HIAD0ILuDMh3+StCKBJiNYVEoBRcdpBIx/F7VekmdnWoDTsqrWlZOKriFAVeYsTn/2Q=="
        />
        <video
          className="hidden md:block pointer-events-none"
          src="/static/tokens.mp4"
          muted
          loop
          autoPlay
        ></video>
        <div className="flex flex-col justify-center md:max-w-[680px]">
          <div className="flex items-center w-full justify-between border-black/20 border-b-2">
            <h1 className="text-[40px] font-bold font-neue">15m</h1>
            <span className="text-[24px] uppercase">Tokens</span>
          </div>
          <span className="text-lg py-5">
            Get accurate data for both established and emerging tokens — from
            WETH, SOL, WBNB, and ARB down to the latest alt-coin.
          </span>
          <div className="flex items-center w-full justify-between border-black/20 border-y-2">
            <h1 className="text-[40px] font-bold font-neue">60</h1>
            <span className="text-[24px] uppercase">Networks</span>
          </div>
          <span className="text-lg py-5">
            Seamlessly connect with blockchain networks like Ethereum, Solana,
            Arbitrum, Base, Optimism, Blast, Avalanche, Polygon, and many more.
          </span>
          <div className="flex items-center w-full justify-between border-black/20 border-y-2">
            <h1 className="text-[40px] font-bold font-neue">1B</h1>
            <span className="text-[24px] uppercase">NFTs</span>
          </div>
          <span className="text-lg py-5">
            Seamlessly connect with blockchain networks like Ethereum, Solana,
            Arbitrum, Base, Optimism, Blast, Avalanche, Polygon, and many more.
          </span>
        </div>
        <video
          className="md:hidden pointer-events-none"
          src="/static/tokens.mp4"
          muted
          loop
          autoPlay
        ></video>
      </div>
    </div>
  );
};

const rightArrow = (
  <svg
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2.12762 8.79159H13.7943M13.7943 8.79159L7.96096 2.95825M13.7943 8.79159L7.96096 14.6249"
      stroke="#7F62FF"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default BringPrecision;
