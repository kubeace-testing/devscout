export type CartItem = {
  name: string;
  unitPrice: number;
  quantity: number;
};

export type PriceSummary = {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
};

const TAX_RATE = 0.18;

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function lineTotal(item: CartItem): number {
  if (item.quantity <= 0 || item.unitPrice < 0) {
    return 0;
  }
  return roundMoney(item.unitPrice * item.quantity);
}

export function subtotal(items: CartItem[]): number {
  return roundMoney(items.reduce((sum, item) => sum + lineTotal(item), 0));
}

export function discountFor(amount: number, code?: string): number {
  if (!code) {
    return 0;
  }
  switch (code.toUpperCase()) {
    case "SAVE10":
      return roundMoney(amount * 0.1);
    case "SAVE20":
      return roundMoney(amount * 0.2);
    case "FLAT50":
      return Math.min(50, amount);
    default:
      return 0;
  }
}

export function summarize(items: CartItem[], code?: string): PriceSummary {
  const sub = subtotal(items);
  const discount = discountFor(sub, code);
  const taxable = Math.max(0, sub - discount);
  const tax = roundMoney(taxable * TAX_RATE);
  return {
    subtotal: sub,
    discount,
    tax,
    total: roundMoney(taxable + tax),
  };
}
