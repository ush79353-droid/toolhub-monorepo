import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeftRight,
  ArrowRight,
  Baby,
  Calculator,
  Calendar,
  Clock,
  Droplets,
  Flame,
  Fuel,
  Gauge,
  HeartPulse,
  Landmark,
  Percent,
  Pill,
  Receipt,
  Ruler,
  Scale,
  Sigma,
  Thermometer,
  TrendingUp,
  Type,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface CatalogToolCardProps {
  name: string;
  slug: string;
  shortDescription?: string;
  label?: string;
  iconUrl?: string;
}

const TOOL_ICON_RULES: ReadonlyArray<readonly [RegExp, LucideIcon]> = [
  [/\b(dosage|dose|medication|adderall|aleve|amoxicillin|benadryl|ibuprofen|tylenol|acetaminophen|aspirin)\b/, Pill],
  [/\b(pregnancy|pregnant|due date|birth|fetal|baby|infant|breastfeeding|ovulation|conception)\b/, Baby],
  [/\b(bmi|body mass|weight|body fat|lean body|waist|obesity|pound|kilogram|kg|lbs)\b/, Scale],
  [/\b(calorie|calories|kcal|tdee|bmr|metabolic|macro|macros|keto|protein)\b/, Flame],
  [/\b(heart|blood|sepsis|apache|sofa|qsofa|mews|gfr|curb|nihss|stroke|lung|pef|fev1|tidal|vital|urine|health|medical|clinical|smoking|cigarette|pack year|scorad|pecarn|alvarado|apgar)\b/, HeartPulse],
  [/\b(celsius|fahrenheit|kelvin|temperature)\b/, Thermometer],
  [/\b(volt|voltage|wire|watt|wattage|electricity|electrical|lumens|lighting|led|generator|appliance|microwave|tesla|charging|kwh)\b/, Zap],
  [/\b(gallon|gallons|liter|liters|litre|pool|dilution|fluid|hydration|water|volume|ml)\b/, Droplets],
  [/\b(gas|fuel|mpg|idling|mileage|commute|carpool|tire|wheel|diesel|petrol)\b/, Fuel],
  [/\b(0 60|speed|mph|km\/h|rpm|horsepower|whp|boost|psi|kpa|mpa|atm|bar|turbo|crosswind|windsock|winch)\b/, Gauge],
  [/\b(loan|mortgage|refinance|amortization|apr|apy|tax|fica|stimulus|annuity|debt|bond|ytm|bank|credit card|401k|403b|ira)\b/, Landmark],
  [/\b(stock|dividend|investment|invest|return|cagr|roi|growth|revenue|profit|margin|npv|irr|capm|beta|yield|sip|swp|mva|fcff|nopat|cash flow|cash ratio|ebitda|valuation)\b/, TrendingUp],
  [/\b(salary|wage|budget|income|pay|paycheck|overtime|commission|savings|retirement|pension|currency|money|rent|lease|tip)\b/, Wallet],
  [/\b(discount|interest|percent|percentage|ratio|acceptance rate|markup|vat)\b/, Percent],
  [/\b(price|cost|billable|sales|expense|cleaning|grocery|wedding|meeting|unit price|break even)\b/, Receipt],
  [/\b(date|day|days|week|weeks|month|months|year|years|deadline|calendar|100 day|birthday|age)\b/, Calendar],
  [/\b(time|hour|hours|minute|minutes|second|seconds|slack|speaking|wpm|gwam|keystrokes|email|lead time|cycle time|pace)\b/, Clock],
  [/\b(meter|meters|inch|inches|feet|foot|yard|yards|mile|miles|kilometer|kilometers|km|cm|mm|nm|mil|size|length|height|width|area|desk|curtain|sofa|fabric|quilt|bed|mirror|ring|shoe|dress|jeans|jacket|hat|bra|belt|glove|sock|tie|tablecloth|sunglasses|bag|skirt|shoelace|paper thickness|roll length|hammock|balloon|clay)\b/, Ruler],
  [/\b(text|font|cursive|glitch|reverse|words|letters|character)\b/, Type],
  [/\b(rref|matrix|equation|drake|math|statistics|standard deviation|probability|quadratic|algebra|geometry|fraction)\b/, Sigma],
  [/\b(convert|converter|conversion|metric|imperial)\b/, ArrowLeftRight],
];

function resolveToolIcon(name: string, slug: string, label?: string): LucideIcon {
  const haystack = `${name} ${slug.replace(/-/g, ' ')} ${label ?? ''}`.toLowerCase();
  for (const [pattern, icon] of TOOL_ICON_RULES) {
    if (pattern.test(haystack)) return icon;
  }
  return Calculator;
}

export function CatalogToolCard({
  name,
  slug,
  shortDescription,
  label,
  iconUrl,
}: CatalogToolCardProps) {
  const Icon = iconUrl ? null : resolveToolIcon(name, slug, label);

  return (
    <Link
      href={`/tools/${slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/75 bg-white shadow-[0_1px_2px_rgba(22,60,67,0.04),0_8px_22px_-16px_rgba(22,60,67,0.18)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-primary/45 hover:shadow-[0_18px_38px_-20px_rgba(8,126,139,0.34),0_4px_12px_-6px_rgba(22,60,67,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
    >
      <span
        className="block h-[3px] w-full shrink-0 bg-secondary transition-colors duration-200 group-hover:bg-primary"
        aria-hidden="true"
      />

      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-muted text-primary transition-colors duration-200 ${
              iconUrl
                ? ''
                : 'group-hover:border-primary group-hover:bg-primary group-hover:text-white'
            }`}
          >
            {iconUrl ? (
              <img src={iconUrl} alt={`${name} icon`} className="h-6 w-6 object-contain" />
            ) : Icon ? (
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : null}
          </span>

          {label ? (
            <span className="inline-flex min-w-0 max-w-[11.5rem] items-center gap-1.5 rounded-full border border-border/60 bg-muted/60 px-2.5 py-1 text-[11px] font-medium text-foreground/80 transition-colors duration-200 group-hover:border-primary/25 group-hover:bg-secondary/70 group-hover:text-accent">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/75" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </span>
          ) : null}
        </span>

        <span className="flex flex-1 flex-col pb-5 pt-4">
          <span className="line-clamp-2 text-[17px] font-semibold leading-6 text-accent transition-colors duration-200 group-hover:text-primary sm:min-h-12">
            {name}
          </span>
          {shortDescription ? (
            <span className="mt-2 line-clamp-3 text-sm leading-[1.6] text-muted-foreground">
              {shortDescription}
            </span>
          ) : null}
        </span>

        <span
          className="mt-auto flex items-center justify-between gap-3 border-t border-border/50 pt-3.5 text-xs font-semibold"
          aria-hidden="true"
        >
          <span className="text-accent/85 transition-colors duration-200 group-hover:text-primary">
            Open tool
          </span>
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-muted text-primary transition-[background-color,border-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </span>
    </Link>
  );
}
