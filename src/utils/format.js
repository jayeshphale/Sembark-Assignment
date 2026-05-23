export function formatCurrency(num) {
  try {
    return `₹${Number(num).toFixed(2)}`;
  } catch (e) {
    return `₹0.00`;
  }
}

export function getDiscountPercent(id) {
  // deterministic pseudo-random discount based on id
  const seed = Number(id) || 1;
  const pct = 5 + (seed * 13) % 35; // 5-39%
  return pct;
}

export function getFakeRating(id) {
  const seed = Number(id) || 1;
  const rate = 3.6 + ((seed * 7) % 15) / 10; // 3.6 - 5.0
  const reviews = 20 + (seed * 31) % 980;
  return { rate: Number(rate.toFixed(1)), reviews };
}
