import axios from "axios";

export const getMovingBarData = async () => {
  const apiKey = process.env.NEXT_PUBLIC_COIN_MARKET_CAP_API_KEY;
  const baseUrl = `https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?start=1&limit=5`;
  const headers = {
    "X-CMC_PRO_API_KEY": apiKey,
  };

  try {
    const response = await axios.get(baseUrl, { headers });
    const data = response.data.data;

    const detailedTokenData = await axios.get(
      "https://pro-api.coinmarketcap.com/v1/cryptocurrency/info",
      {
        params: {
          id: data.map((token) => token.id).join(","),
        },
        headers,
      },
    );

    const detailedDataMap =
      detailedTokenData.data.data;

    const updatedData = data.map((token) => ({
      ...token,
      logoUrl: detailedDataMap[token.id]?.logo,
    }));
    return updatedData;
  } catch (err) {
    console.log("Error", err);
    return [];
  }
};
