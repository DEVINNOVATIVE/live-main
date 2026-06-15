import { formatCurrency, formatNumber } from "@/utils/formatters";
import Image from "next/image";
import Link from "next/link";

const getMarketTrendData = async () => {
  const apiKey = process.env.NEXT_PUBLIC_COIN_MARKET_CAP_API_KEY;
  const baseUrl = `https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?start=1&limit=5`;
  const headers = {
    "X-CMC_PRO_API_KEY": apiKey,
  };

  try {
    // Fetch market trend data
    const response = await fetch(baseUrl, {
      method: "GET",
      headers,
    });
    const responseData = await response.json();
    const data = responseData.data;

    // Fetch detailed token data
    const detailedResponse = await fetch(
      `https://pro-api.coinmarketcap.com/v1/cryptocurrency/info?${new URLSearchParams(
        {
          id: data.map((token) => token.id).join(","), // Comma-separated list of token IDs
        }
      ).toString()}`,
      {
        method: "GET",
        headers,
      }
    );
    const detailedDataMap = (await detailedResponse.json()).data;

    // Append logo URLs to existing data
    const updatedData = data.map((token) => ({
      ...token,
      logoUrl: detailedDataMap[token.id]?.logo,
    }));

    return updatedData;
  } catch (err) {
    console.error("Error fetching market trend data:", err);
    return [];
  }
};

const MarketTrend = async () => {
  const data = await getMarketTrendData();
  return (
    <div className="grid place-items-center py-28">
      <div className="flex w-full max-w-7xl flex-col items-center gap-y-7 px-5 sm:px-10">
        <div className="flex w-full justify-between px-6">
          <h1 className="text-[37.9px] leading-[42.64px]">MARKET TREND</h1>
        </div>
        <div className="relative w-[80vw] overflow-auto shadow-md sm:rounded-lg xl:w-full">
          <table className="w-full text-left rtl:text-right dark:text-gray-400">
            <thead className="h-[58px] bg-[#1E1E1F] text-white">
              <tr>
                <th scope="col" className="px-6 py-3 font-neue-machina-bold">
                  #
                </th>
                <th scope="col" className="px-6 py-3 font-neue-machina-bold">
                  Name
                </th>
                <th scope="col" className="px-6 py-3 font-neue-machina-bold">
                  Last Price
                </th>
                <th scope="col" className="px-6 py-3 font-neue-machina-bold">
                  24th Change
                </th>
                <th scope="col" className="px-6 py-3 font-neue-machina-bold">
                  Chart
                </th>
                <th scope="col" className="px-6 py-3 font-neue-machina-bold">
                  Market Cap
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.map((coin, index) => (
                <tr className="h-[58px] even:bg-[#1E1E1F]" key={index}>
                  <th
                    scope="row"
                    className="whitespace-nowrap px-6 py-4 font-medium text-neutralLight"
                  >
                    {index + 1}
                  </th>
                  <td className="flex items-center gap-x-3.5 px-6 py-4 text-neutralLight">
                    <div className="min-w-[36px]">
                      <Image
                        src={coin.logoUrl}
                        width={36}
                        height={36}
                        alt="coin"
                      />
                    </div>
                    <div>
                      {coin.name}{" "}
                      <span className="uppercase">{coin.symbol}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-neutralLight">
                    {formatCurrency(coin.quote.USD.price)}
                  </td>
                  <td className="px-6 text-white">
                    <div className="flex items-center gap-x-1">
                      {coin.quote.USD.percent_change_24h > 0
                        ? arrowUp
                        : arrowDown}
                      <span>
                        {formatNumber(coin.quote.USD.percent_change_24h)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Image
                      src={
                        coin.quote.USD.percent_change_24h > 0
                          ? "/static/about/market-trends/yellow-chart.svg"
                          : "/static/about/market-trends/red-chart.svg"
                      }
                      width={50}
                      height={20}
                      alt="coin"
                    />
                  </td>
                  <td className="px-6 py-4">
                    {formatCurrency(coin.quote.USD.market_cap)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const chevronRight = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 3L11 8L6 13"
      stroke="#AF52DE"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const arrowDown = (
  <svg
    width="6"
    height="12"
    viewBox="0 0 6 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 12L5.88675 7H0.113249L3 12ZM2.5 0L2.5 7.5H3.5L3.5 0L2.5 0Z"
      fill="#FF4500"
    />
  </svg>
);

const arrowUp = (
  <svg
    width="6"
    height="12"
    viewBox="0 0 6 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 0L0.113249 5H5.88675L3 0ZM3.5 12L3.5 4.5H2.5L2.5 12H3.5Z"
      fill="#CBFB45"
    />
  </svg>
);

export default MarketTrend;
