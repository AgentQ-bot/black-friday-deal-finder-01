// Deal-verdict helpers: turn two checked prices into an honest signal.
export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saving(deal) {
  return deal.was - deal.price;
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  modest: "Modest cut",
  "check-was": "Check the was-price"
};

export function money(value) {
  return "$" + value.toLocaleString("en-US", { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
