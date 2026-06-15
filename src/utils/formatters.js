export const formatCurrency = (value, decimalPoints = 4) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimalPoints,
    notation: "compact",
    compactDisplay: "short",
  });
  return CURRENCY_FORMATTER.format(value);
};

export const formatNumber = (value) => {
  const NUMBER_FORMATTER = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 4,
  });
  return NUMBER_FORMATTER.format(value);
};
