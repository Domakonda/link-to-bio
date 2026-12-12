const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(priceUsd: number | null): string | null {
  return priceUsd === null ? null : usd.format(priceUsd);
}
