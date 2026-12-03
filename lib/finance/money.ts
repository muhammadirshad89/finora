import { currencyDecimals } from "../../config/currencies";

/** Convert a decimal amount to integer minor units (round half away from zero). */
export function toMinor(amount: number, currency: string): number {
  const f = 10 ** currencyDecimals(currency);
  return Math.sign(amount) * Math.round(Math.abs(amount) * f + Number.EPSILON);
}

export function fromMinor(minor: number, currency: string): number {
  return minor / 10 ** currencyDecimals(currency);
}

export function formatMoney(amount: number, currency: string, locale = "en"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount);
}
