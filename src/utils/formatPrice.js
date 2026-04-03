// Format price based on currency
export const formatPrice = (priceLkr, currency = "LKR", rate = 325) => {
  if (currency === "USD") {
    const usd = priceLkr / rate;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usd);
  }
  return `LKR ${new Intl.NumberFormat("en-LK").format(priceLkr)}`;
};

export const formatLKR = (amount) =>
  `LKR ${new Intl.NumberFormat("en-LK").format(amount)}`;

export const formatUSD = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

export const lkrToUsd = (lkr, rate = 325) => (lkr / rate).toFixed(0);
