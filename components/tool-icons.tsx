import { ArrowLeftRight, Banknote, Briefcase, Calculator, ChartNoAxesCombined, Clock, Coins, Hash, Landmark, Percent, PiggyBank, Repeat, Scale, Tag, TrendingUp, Wallet, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "invoice-number-generator": Hash, "sales-tax-calculator": Landmark, "vat-calculator": Percent, "profit-margin-calculator": ChartNoAxesCombined,
  "discount-calculator": Tag, "business-expense-calculator": Wallet, "profit-and-loss-calculator": TrendingUp, "hourly-rate-calculator": Clock,
  "business-budget-calculator": PiggyBank, "recurring-invoice-calculator": Repeat, "currency-conversion-calculator": ArrowLeftRight, "invoice-tax-calculator": Calculator,
  "markup-calculator": TrendingUp, "freelance-project-rate-calculator": Briefcase, "break-even-calculator": Scale, "loan-payment-calculator": Banknote, "compound-interest-calculator": Coins,
};
export function ToolIcon({ slug, size = 24, className }: { slug: string; size?: number; className?: string }) {
  const I = icons[slug] ?? Calculator;
  return <I size={size} className={className} aria-hidden="true" />;
}
