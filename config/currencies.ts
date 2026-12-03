// ISO 4217 subset. `decimals` is the number of minor-unit digits.
export interface CurrencyInfo { code: string; name: string; decimals: number }

export const currencies: CurrencyInfo[] = [
  { code: "USD", name: "US Dollar", decimals: 2 },
  { code: "EUR", name: "Euro", decimals: 2 },
  { code: "GBP", name: "British Pound", decimals: 2 },
  { code: "CAD", name: "Canadian Dollar", decimals: 2 },
  { code: "AUD", name: "Australian Dollar", decimals: 2 },
  { code: "PKR", name: "Pakistani Rupee", decimals: 2 },
  { code: "AED", name: "UAE Dirham", decimals: 2 },
  { code: "SAR", name: "Saudi Riyal", decimals: 2 },
  { code: "INR", name: "Indian Rupee", decimals: 2 },
  { code: "JPY", name: "Japanese Yen", decimals: 0 },
  { code: "CHF", name: "Swiss Franc", decimals: 2 },
  { code: "CNY", name: "Chinese Yuan", decimals: 2 },
  { code: "SGD", name: "Singapore Dollar", decimals: 2 },
  { code: "NZD", name: "New Zealand Dollar", decimals: 2 },
  { code: "SEK", name: "Swedish Krona", decimals: 2 },
  { code: "NOK", name: "Norwegian Krone", decimals: 2 },
  { code: "DKK", name: "Danish Krone", decimals: 2 },
  { code: "PLN", name: "Polish Zloty", decimals: 2 },
  { code: "TRY", name: "Turkish Lira", decimals: 2 },
  { code: "ZAR", name: "South African Rand", decimals: 2 },
  { code: "NGN", name: "Nigerian Naira", decimals: 2 },
  { code: "KES", name: "Kenyan Shilling", decimals: 2 },
  { code: "EGP", name: "Egyptian Pound", decimals: 2 },
  { code: "BRL", name: "Brazilian Real", decimals: 2 },
  { code: "MXN", name: "Mexican Peso", decimals: 2 },
  { code: "KWD", name: "Kuwaiti Dinar", decimals: 3 },
  { code: "BHD", name: "Bahraini Dinar", decimals: 3 },
];

export const currencyDecimals = (code: string) =>
  currencies.find((c) => c.code === code)?.decimals ?? 2;
