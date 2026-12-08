import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { RememberRecentTool } from '@/components/home/RememberRecentTool';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { ToolContributors } from '@/components/shared/ToolContributors';
import { ToolWorkspace } from '@/components/shared/ToolWorkspace';
import { ToolDetailSidebar } from '@/components/shared/ToolDetailSidebar';
import { AdSlot } from '@/components/ads/AdSlot';
import { CalculatorEmbedDialog } from '@/components/tools/CalculatorEmbedDialog';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PublishedGuideArticle } from '@/components/tools/PublishedGuideArticle';
import { stripInlineMarks } from '@/components/tools/inline-text';
import { markdownHeadingToc } from '@/components/tools/markdown-blocks';
import { isToolEmbedEligible } from '@/lib/embed/tool-embed';

import { siteConfig } from '@/config/site';
import {
  buildToolJsonLd,
  buildToolPageMetadata,
  emptyToolSeoFields,
  isSeededBoilerplateDescription,
  serializeJsonLd,
  type ToolSeoSource,
} from '@/lib/seo/tool-seo';
import { getPublicToolBySlug, type PublicToolContributor, type PublicToolDetail } from '@/server/catalog/tools';
import { getCurrencyRates } from '@/server/currency/rates';
import { getPublicSiteOrigin } from '@/server/seo/public-site';
import { StickyCalculatorAside } from '@/tools/calculators/auto-loan/StickyCalculatorAside';
import { TableOfContents } from '@/tools/calculators/auto-loan/TableOfContents';
import { loadToolPageDetail } from '@/tools/registry/details';
import { isApprovedComponentKey, isRegisteredComponentKey } from '@/tools/registry/keys';
import { CurrencyRatesProvider } from '@/tools/shared/CurrencyRatesProvider';
import type { ToolCredits, ToolContributor } from '@/tools/page-detail';
import type { ToolMetadata } from '@/types/tool';

function toCreditPerson(person: PublicToolContributor): ToolContributor {
  return {
    name: person.name,
    linkedInUrl: person.linkedInUrl || undefined,
    designation: person.designation || undefined,
    bio: person.about,
  };
}

function formatLastReviewed(iso: string | undefined): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function creditsForTool(tool: PublicToolDetail): ToolCredits | null {
  if (!tool.creator) return null;
  return {
    editorialPolicyHref: '/privacy-policy',
    creators: [toCreditPerson(tool.creator)],
    reviewers: tool.reviewers.map(toCreditPerson),
    lastReviewed: formatLastReviewed(tool.updatedAt),
  };
}

function resolveToolIntro(shortDescription: string, subtitleLead: string): string {
  const lead = subtitleLead.trim();
  const short = shortDescription.trim();
  if (!short || isSeededBoilerplateDescription(short)) return lead;
  return short;
}

/** Phase 3: load FX rates only for conversion-enabled calculators. */
const CURRENCY_CONVERSION_SLUGS = new Set([
  'after-tax-cost-of-debt-calculator',
  'annuity-calculator',
  'annuity-payout-calculator',
  'california-overtime-calculator',
  'car-interest-calculator',
  'car-depreciation-calculator',
  'car-lease-calculator',
  'car-refinance-calculator',
  'cash-flow-to-debt-ratio-calculator',
  'cash-ratio-calculator',
  'price-to-cash-flow-ratio-calculator',
  'price-to-sales-ratio-calculator',
  'debt-avalanche-calculator',
  'debt-calculator',
  'debt-service-coverage-ratio-calculator-dscr',
  'debt-snowball-calculator',
  'debt-to-asset-ratio-calculator',
  'debt-to-capital-ratio-calculator',
  'debt-to-equity-calculator',
  'deferred-annuity-calculator',
  'depreciation-calculator',
  'ebitda-margin-calculator',
  'florida-overtime-calculator',
  'future-value-of-annuity-calculator',
  'georgia-overtime-calculator',
  'gross-margin-calculator',
  'gross-rent-multiplier-calculator',
  'growing-annuity-calculator',
  'illinois-overtime-calculator',
  'immediate-annuity-calculator',
  'interest-rate-parity-calculator',
  'loan-interest-calculator',
  'lottery-annuity-calculator',
  'lottery-tax-calculator',

  'margin-and-markup-calculator',
  'margin-and-sales-tax-calculator',
  'sales-tax-calculator',
  'gst-calculator',
  'gross-to-net-calculator',
  'net-to-gross-calculator',
  'margin-and-vat-calculator',
  'margin-call-calculator',
  'margin-interest-calculator',
  'margin-with-discount-calculator',
  '12-hour-shift-pay-calculator',
  '3x-rent-calculator',
  '401k-calculator',
  '403b-calculator',
  '529-calculator',
  '702010-rule-money-calculator',
  'adr-calculator',
  'annual-salary-calculator',
  'annual-income-calculator',
  'annual-pay-calculator',
  'annual-salary-per-hour-calculator',
  'annual-to-monthly-salary-calculator',
  'annualized-return-calculator',
  'appreciation-calculator',
  'apy-calculator',
  'arm-mortgage-calculator',
  'balloon-payment-calculator',
  'basis-point-calculator',
  'bitcoin-etf-calculator',
  'birth-control-calculator',
  'biweekly-mortgage-calculator',
  'bi-weekly-mortgage-payment-calculator',
  'biweekly-pay-calculator',
  'black-scholes-calculator',
  'put-call-parity-calculator',
  'semi-monthly-pay-calculator',
  'margin-of-safety-calculator',
  'mortgage-points-calculator',
  'mortgage-refinance-calculator',
  'bag-calculator',
  'appliance-depreciation-calculator',
  'appliance-wattage-calculator',
  'back-to-school-calculator',
  'balloon-arch-calculator',
  'bathroom-mirror-size-calculator',
  'bean-bag-filling-calculator',
  'bed-size-calculator',
  'blind-size-calculator',
  'cord-of-wood-calculator',
  'data-usage-calculator',
  'dilution-ratio-calculator',
  'electricity-cost-calculator',
  'electricity-cost-single-usage-calculator',
  'eui-calculator-energy-use-intensity',
  'gas-vs-electric-dryer-calculator',
  'generator-wattage-calculator',
  'grocery-calculator',
  'hot-tub-cost-calculator',
  'house-cleaning-cost-calculator',
  'how-many-tables-calculator',
  'led-savings-calculator',
  'lighting-calculator',
  'lumens-to-watts-calculator',
  'microwave-wattage-converter',
  'period-products-cost-calculator',
  'pool-salt-calculator',
  'pool-shock-calculator',
  'quit-smoking-and-save-calculator',
  'roll-length-calculator',
  'sofa-size-calculator',
  'unit-price-calculator',
  'acceptance-rate-calculator',
  'cycle-time-calculator',
  'deadline-calculator',
  'desk-height-calculator',
  'dollars-in-words-converter',
  'time-spent-on-email-calculator',
  'english-learning-time-calculator',
  'gmat-score-calculator',
  'gwam-calculator',
  'keystrokes-per-hour-calculator',
  'lead-time-calculator',
  'meeting-cost-calculator',
  'money-weight-calculator',
  'numbers-to-words-converter',
  'paper-thickness-calculator',
  'reverse-text-generator',
  'sat-score-calculator',
  'slack-time-calculator',
  'social-media-ban-impact-calculator',
  'speaking-time-calculator',
  'standing-desk-height-calculator',
  'time-card-calculator',
  'words-per-minute-calculator',
  'audiobooks-calculator-reclaim-the-dead-time',
  'beach-price-index-calculator',
  'bold-text-generator',
  'clay-shrinkage-calculator',
  'cursive-font-generator',
  'drake-equation-for-love-calculator',
  'glitch-text-generator',
  'hammock-hang-calculator',
  'harry-potter-currency-calculator',
  'helium-balloons-calculator',
  'italic-text-generator',
  'the-lord-of-the-rings-calculator',
  'nato-phonetic-alphabet-translator',
  'star-wars-marathon-calculator',
  'pig-latin-translator',
  'podcast-calculator-kill-your-dead-time',
  'quarantine-silver-lining-calculator',
  'social-media-time-alternatives-calculator',
  'tent-size-calculator',
  'tiktok-time-alternatives-calculator',
  'the-witcher-calculator',
  'tv-alternatives-calculator',
  'tv-series-duration-calculator',
  'underline-text-generator',
  'upside-down-text-generator',
  'yes-or-no-generator',
  'bath-vs-shower-calculator',
  'beauty-products-calculator',
  'coronavirus-mask-calculator',
  'hair-growth-calculator',
  'shower-cost-calculator',
  'sunscreen-calculator',
  'toilet-paper-calculator',
  'toilet-paper-tariff-calculator',
  'toothpaste-calculator',
  '8-hour-shift-calculator',
  'add-time-calculator',
  'add-days-calculator',
  'add-minutes-calculator',
  'adding-hours-and-minutes-calculator',
  'age-calculator',
  'age-difference-calculator',
  'age-in-days-calculator',
  'age-in-hours-calculator',
  'age-in-minutes-calculator',
  'age-in-months-calculator',
  'age-in-seconds-calculator',
  'age-in-weeks-calculator',
  'age-in-years-calculator',
  'age-in-years-months-and-days-calculator',
  'anniversary-calculator',
  'baby-age-calculator',
  'bc-to-ad-calculator',
  'birth-from-death-date-calculator',
  'birth-year-calculator',
  'birthday-calculator',
  'birthday-countdown-calculator',
  'half-birthday-calculator',
  'headphone-power-calculator',
  'hour-countdown-calculator',
  'hours-calculator',
  'hours-and-minutes-calculator',
  'hours-between-two-times-calculator',
  'hours-to-decimal-calculator',
  'how-many-days-have-i-been-alive-calculator',
  'how-old-was-i-calculator',
  'minutes-between-two-times-calculator',
  'months-between-two-dates-calculator',
  'number-of-days-calculator',
  'business-days-calculator',
  'calendar-calculator',
  'calendar-countdown-calculator',
  'count-hours-calculator',
  'countdown-calculator',
  'date-countdown-calculator',
  'date-of-birth-calculator',
  'day-countdown-calculator',
  'pregnancy-countdown-calculator',
  'days-between-dates-calculator',
  'days-old-calculator',
  'days-until-calculator',
  'days-until-december-calculator',
  'days-until-june-calculator',
  'chronological-age-calculator',
  'clock-duration-calculator',
  'elapsed-time-calculator',
  'korean-age-calculator',
  'leap-year-calculator',
  'linear-inches-calculator',
  'lunar-age-calculator',
  'minute-calculator',
  'month-calculator',
  'moon-phase-calculator',
  'palindrome-date-finder',
  'picture-frame-calculator',
  'reverse-time-calculator',
  'sidereal-time-calculator',
  'subtract-time-calculator',
  'time-calculator',
  'time-difference-calculator',
  'time-duration-calculator',
  'time-to-decimal-calculator',
  'decimal-time-converter',
  'week-calculator',
  'well-volume-calculator',
  'audiobook-speed-calculator',
  'olga-tokarczuk-books-calculator',
  'reading-time-calculator',
  'reading-speed-calculator',
  'battery-charge-time-calculator',
  'diaper-calculator',
  'date-calculator',
  'date-to-date-calculator',
  'day-counter',
  'day-of-the-year-calculator',
  'every-second-calculator',
  '120-day-calculator',
  '180-day-calculator',
  '30-day-calculator',
  '30-min-calculator',
  '45-day-calculator',
  '6-month-calculator',
  '60-day-calculator',
  'belt-size-calculator',
  'bikini-calculator',
  'bra-size-calculator',
  'circle-skirt-calculator',
  'cross-stitch-calculator',
  'curtain-panel-calculator',
  'curtain-size-calculator',
  'dress-size-calculator',
  'fabric-calculator',
  'glove-size-calculator',
  'half-square-triangle-calculator',
  'hat-size-calculator',
  'hexagon-quilt-calculator',
  'jacket-size-calculator',
  'jeans-size-calculator',
  'lost-socks-calculator',
  'pleated-skirt-calculator',
  'quilt-calculator',
  'quilt-binding-calculator',
  'cm-to-mm-ring-size-converter',
  'cm-to-ring-size-converter',
  'inches-to-ring-size-converter',
  'mm-to-ring-size-converter',
  'ring-size-converter',
  'shoelace-length-calculator',
  'shoe-size-conversion',
  'eu-to-us-shoe-size-calculator',
  'uk-to-us-shoe-size-converter',
  'us-to-eu-shoe-size-converter',
  'us-to-uk-shoe-size-converter',
  'sock-size-calculator',
  'sunglasses-size-calculator',
  'tablecloth-size-calculator',
  'tie-length-calculator',
  'weighted-blanket-calculator',
  'boat-loan-calculator',
  'boat-speed-calculator',
  'boost-horsepower-calculator',
  'horsepower-calculator',
  'bsfc-calculator',
  'bond-convexity-calculator',
  'bond-current-yield-calculator',
  'bond-equivalent-yield-calculator',
  'bond-price-calculator',
  'bond-yield-calculator',
  'bond-ytm-calculator',
  'jumbo-loan-calculator',
  'land-loan-calculator',
  'lease-calculator',
  'net-debt-calculator',
  'net-effective-rent-calculator',
  'net-profit-margin-calculator',
  'return-on-sales-calculator',
  'new-york-overtime-calculator',
  'operating-margin-calculator',
  'overtime-calculator',
  'overtime-paycheck-calculator',
  'present-value-of-annuity-calculator',
  'rent-increase-calculator',
  'rent-or-buy-calculator',
  'rmd-calculator-required-minimum-distributions-calculator',
  'revenue-calculator',
  'revenue-growth-calculator',
  'rv-loan-calculator',
  'salary-calculator',
  'salary-calculator-with-overtime',
  'salary-inflation-calculator',
  'salary-to-hourly-calculator',
  'wage-calculator',
  'student-loan-calculator',
  'student-loan-payment-calculator',
  'simple-mortgage-calculator',
  'ltv-calculator-loan-to-value',
  'cagr-calculator',
  'capital-gains-yield-calculator',
  'car-loan-emi-calculator',
  'carpooling-calculator',
  'car-refinance-calculator',
  'cash-flow-to-debt-ratio-calculator',
  'cash-ratio-calculator',
  'commercial-lease-calculator',
  'commute-calculator',
  'compound-growth-calculator',
  'compound-interest-calculator',
  'compound-interest-rate-calculator',
  'compression-ratio-calculator',
  'compression-ratio-to-psi-calculator',
  'continuous-compound-interest-calculator',
  'coupon-payment-calculator',
  'credit-card-calculator',
  'credit-card-interest-calculator',
  'credit-card-minimum-payment-calculator',
  'credit-card-payment-calculator',
  'credit-card-payoff-calculator',
  'crosswind-calculator',
  'deferred-payment-loan-calculator',
  'discounted-cash-flow-calculator-dcf',
  'discount-calculator',
  'discount-rate-calculator',
  'double-discount-calculator',
  'drive-time-calculator',
  'engine-hours-to-miles-converter',
  'flight-radiation-calculator',
  'fuel-consumption-calculator',
  'fuel-cost-calculator',
  'fuel-distance-calculator',
  'fuel-injector-calculator',
  'fuel-mileage-calculator',
  'fuel-pump-calculator',
  'gas-calculator',
  'gas-oil-ratio-calculator',
  'gvwr-calculator',
  'idling-fuel-consumption-calculator',
  'miles-per-year-calculator',
  'miles-to-dollars-calculator',
  'miles-to-hours-converter',
  'mpg-calculator',
  'nautical-mile-calculator',
  'pulse-per-mile-calculator',
  'rpm-calculator',
  'speed-calculator',
  'speedometer-gear-calculator',
  'tesla-charging-cost-calculator',
  'ticket-optimizer',
  'tire-size-calculator',
  'traffic-density-calculator',
  'triple-discount-calculator',
  'turbo-size-calculator',
  'wheel-horsepower-calculator',
  'wheel-offset-calculator',
  'winch-size-calculator',
  'windsock-calculator',
  'dividend-discount-model-calculator',
  'dividend-payout-ratio-calculator',
  'dividend-yield-calculator',
  'early-loan-payoff-calculator',
  'loan-repayment-calculator-loan-payoff-calculator',
  'effective-annual-yield-calculator',
  'expected-utility-calculator',
  'expense-ratio-calculator',
  'fcff-calculator-free-cash-flow-to-firm',
  'fd-calculator',
  'free-cash-flow-calculator',
  'futures-contracts-calculator',
  'levered-free-cash-flow-calculator',
  'unlevered-free-cash-flow-calculator',
  'operating-cash-flow-calculator',
  'fha-loan-calculator',
  'future-salary-calculator',
  'gratuity-calculator',
  'future-value-calculator',
  'hedge-ratio-calculator',
  'holding-period-return-calculator',
  'hourly-to-annual-salary-calculator',
  'hourly-to-salary-wage-calculator',
  'hourly-to-salary-with-overtime-calculator',
  'hourly-wage-calculator',
  'hours-pay-calculator',
  'ira-calculator',
  'selling-leave-days-calculator',
  'wage-to-salary-calculator',
  'yearly-wage-calculator',
  'billable-hours-calculator',
  'bill-rate-calculator',
  'home-improvement-loan-calculator',

  'home-loan-emi-calculator',
  'home-loan-calculator',
  'mortgage-calculator-with-taxes-and-insurance',
  'mortgage-comparison-calculator',
  'home-mortgage-calculator',
  'mortgage-acceleration-calculator',
  'mortgage-prepayment-calculator',
  'mortgage-with-extra-payments-calculator',
  'impermanent-loss-calculator',
  'income-tax-calculator',
  'adjusted-gross-income-agi-calculator',
  'modified-adjusted-gross-income-magi-calculator',
  'information-ratio-calculator',
  'interest-only-mortgage-calculator',
  'interest-coverage-ratio-calculator',
  'interest-per-day-calculator',
  'mortgage-interest-calculator',
  'mortgage-rate-calculator',
  'interest-rate-calculator',
  'investment-calculator',
  'investment-fee-calculator',
  'irr-calculator',
  '3d-printer-buy-vs-outsource-calculator',
  'accumulated-depreciation-calculator',
  'additional-funds-needed-calculator',
  'ar-days-calculator',
  'average-collection-period-calculator',
  'average-fixed-cost-calculator',
  'break-even-calculator',
  'build-vs-buy-calculator',
  'burn-rate-calculator',
  'budget-calculator',
  'business-budget-calculator',
  'business-loan-calculator',
  'business-valuation-calculator',
  'consulting-fees-calculator',
  'contribution-margin-calculator',
  'cost-function-calculator',
  'cost-of-doing-business-calculator',
  'cost-of-equity-calculator',
  'cost-of-goods-sold-calculator',
  'cost-of-having-a-baby-calculator',
  'cost-per-mile-calculator',
  'price-per-acre-calculator',
  'price-per-linear-foot-calculator',
  'price-per-ounce-calculator',
  'price-per-pound-calculator',
  'price-per-round-calculator',
  'price-per-square-inch-calculator',
  'price-per-unit-calculator',
  'price-per-weight-calculator',
  'cost-per-minute-calculator',
  'cpa-calculator-cost-per-acquisition',
  'cpc-and-cpm-calculator',
  'cpm-calculator',
  'customer-acquisition-cost-calculator',
  'dividend-calculator',
  'direct-material-price-variance-calculator',
  'evm-calculator',
  'effective-corporate-tax-rate-calculator',
  'emv-calculator-expected-monetary-value',
  'fifo-calculator-for-inventory',
  'carried-interest-calculator',
  'currency-calculator',
  'options-spread-calculator',
  'gmroi-calculator-gross-margin-return-on-investment',
  'google-adsense-calculator',
  'high-low-method-calculator',
  'labor-cost-calculator',
  'lemonade-stand-calculator',
  'lerner-index-calculator',
  'liquid-net-worth-calculator',
  'loan-balance-calculator',
  'loan-payment-calculator',
  'man-hours-calculator',
  'online-marketing-conversion-calculator',
  'operating-asset-turnover-calculator',
  'partially-amortized-loan-calculator',
  'payday-loan-calculator',
  'payback-period-calculator',
  'pay-raise-calculator',
  'pre-and-post-money-valuation-calculator',
  'pvgo-calculator',
  'price-quantity-calculator',
  'prorated-salary-calculator',
  'prorated-rent-calculator',
  'rent-split-calculator',
  'rent-vs-buy-calculator',
  'realtor-commission-calculator-with-vat',
  'rental-commission-calculator',
  'profitability-index-calculator',
  'revenue-per-employee-calculator',
  'roas-calculator',
  'saas-lifetime-value-calculator',
  'sales-commission-calculator',
  'sales-calculator',
  'true-cost-of-real-estate-commission-calculator',
  'smokers-ctc-calculator',
  'software-contract-value-calculator',
  'texas-overtime-calculator',
  'times-interest-earned-ratio-calculator',
  'variable-annuity-calculator',
  'website-ad-revenue-calculator',
  'marginal-revenue-calculator',
  'wedding-budget-calculator',
  'youtube-money-calculator',
  'jensens-alpha-calculator',
  'mva-calculator',
  'mirr-calculator',
  'money-market-account-calculator',
  'money-per-hour-calculator',
  'rate-of-pay-calculator',
  'time-and-a-half-calculator',
  'monthly-income-calculator',
  'monthly-income-hourly-calculator',
  'moving-average-calculator',
  'mutual-fund-calculator',
  'nopat-calculator',
  'npv-calculator-net-present-value',
  'opportunity-cost-calculator',
  'percentage-discount-calculator',
  'accounting-profit-calculator',
  'profit-calculator',
  'economic-profit-calculator',
  'ev-to-sales-calculator-enterprise-value-to-sales',
  'percentage-return-calculator',
  'perpetuity-calculator',
  'present-value-calculator',
  'private-savings-calculator',
  'savings-calculator',
  'savings-goal-calculator',
  'savings-plan-calculator',
  'savings-withdrawal-calculator',
  'simple-savings-calculator',
  'stock-calculator',
  'stock-average-calculator',
  'stock-split-calculator',
  'rate-of-return-calculator',
  'rd-calculator-recurring-deposit',
  'real-estate-commission-calculator',
  'return-on-capital-employed-calculator-roce',
  'roi-calculator',
  'simple-interest-calculator',
  'sinking-fund-calculator',
  'sip-calculator-systematic-investment-plan',
  'time-value-of-money-calculator',
  'treynor-ratio-calculator',
  'ttm-calculator-trailing-twelve-months',
  'value-at-risk-calculator-var',
]);

function toSeoSource(dbTool: PublicToolDetail): ToolSeoSource {
  return {
    name: dbTool.name,
    slug: dbTool.slug,
    shortDescription: dbTool.shortDescription,
    componentKey: dbTool.componentKey,
    isActive: dbTool.isActive,
    ...emptyToolSeoFields({
      metaTitle: dbTool.metaTitle,
      metaDescription: dbTool.metaDescription,
      keywords: dbTool.keywords,
      canonicalUrl: dbTool.canonicalUrl,
      indexable: dbTool.indexable,
      robotsFollow: dbTool.robotsFollow,
      robotsNoArchive: dbTool.robotsNoArchive,
      robotsNoSnippet: dbTool.robotsNoSnippet,
      robotsNoImageIndex: dbTool.robotsNoImageIndex,
      robotsMaxSnippet: dbTool.robotsMaxSnippet,
      robotsMaxImagePreview:
        (dbTool.robotsMaxImagePreview as ToolSeoSource['robotsMaxImagePreview']) || '',
      robotsMaxVideoPreview: dbTool.robotsMaxVideoPreview,
      ogTitle: dbTool.ogTitle,
      ogDescription: dbTool.ogDescription,
      ogImageUrl: dbTool.ogImageUrl,
      ogImageAlt: dbTool.ogImageAlt,
      ogType: dbTool.ogType,
      ogSiteName: dbTool.ogSiteName,
      twitterCard: (dbTool.twitterCard as ToolSeoSource['twitterCard']) || '',
      twitterTitle: dbTool.twitterTitle,
      twitterDescription: dbTool.twitterDescription,
      twitterImageUrl: dbTool.twitterImageUrl,
      twitterImageAlt: dbTool.twitterImageAlt,
      twitterSite: dbTool.twitterSite,
      schemaType: (dbTool.schemaType as ToolSeoSource['schemaType']) || '',
      includeFaqSchema: dbTool.includeFaqSchema,
      sitemapInclude: dbTool.sitemapInclude,
      sitemapPriority: dbTool.sitemapPriority,
      sitemapChangeFrequency:
        (dbTool.sitemapChangeFrequency as ToolSeoSource['sitemapChangeFrequency']) || '',
    }),
  };
}

interface ToolDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}


export async function generateMetadata({ params }: ToolDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dbTool = await getPublicToolBySlug(slug);

  if (!dbTool || !isRegisteredComponentKey(dbTool.componentKey)) {
    return {
      title: 'Tool Not Found',
      robots: { index: false, follow: false },
    };
  }

  return buildToolPageMetadata(toSeoSource(dbTool), {
      siteName: siteConfig.name,
      siteUrl: getPublicSiteOrigin(),
      defaultOgImageUrl: siteConfig.defaultOgImage,
      isImplemented: true,
    });
}


export default async function ToolDetailPage({ params }: ToolDetailPageProps) {
  const { slug } = await params;
  const dbTool = await getPublicToolBySlug(slug);

  if (!dbTool || !isRegisteredComponentKey(dbTool.componentKey)) {
    notFound();
  }

  const categoryName = dbTool.category?.name ?? 'Tools';
  const categorySlug = dbTool.category?.slug ?? '';
  const safeCategoryHref = categorySlug && dbTool ? `/categories/${categorySlug}` : '/categories';
  const pillar = dbTool.pillar;
  const subPillar = dbTool.subPillar;
  // Category hub URL only — hash anchors are weak breadcrumb targets for crawlers.
  const pillarHref = pillar ? safeCategoryHref : undefined;
  const subPillarHref = subPillar ? safeCategoryHref : undefined;
  const pageDetail = await loadToolPageDetail(dbTool.componentKey);
  if (!pageDetail) {
    notFound();
  }

  const toolMetadata: ToolMetadata = {
    id: dbTool.id,
    slug: dbTool.slug,
    title: dbTool.name,
    description: resolveToolIntro(dbTool.shortDescription, pageDetail.subtitleLead),
    category: dbTool.category?.slug ?? 'finance-business',
    executionType: dbTool.executionType,
    componentKey: dbTool.componentKey,
    version: '1.0.0',
    isActive: true,
    icon: dbTool.iconUrl ? undefined : 'Calculator',
    metaTitle: dbTool.metaTitle,
    metaDescription: dbTool.metaDescription,
  };

  const currencyRates = CURRENCY_CONVERSION_SLUGS.has(dbTool.slug)
    ? await getCurrencyRates()
    : null;

  const publishedGuide = dbTool.publishedGuide;
  const GuideArticleComponent = pageDetail.GuideArticle;
  const visibleFaqs = publishedGuide ? publishedGuide.faqs : pageDetail.faqs;
  const tocItems = publishedGuide
    ? [
        ...(publishedGuide.articleMarkdown?.trim()
          ? markdownHeadingToc(publishedGuide.articleMarkdown)
          : publishedGuide.sections.map((section) => ({ id: section.id, label: section.title }))),
        ...(publishedGuide.faqs.length > 0 ? [{ id: 'published-faq', label: 'FAQ' }] : []),
        { id: 'published-related', label: 'Related calculators' },
      ]
    : pageDetail.tocItems.filter((item) => {
        // Never link TOC FAQ entries when there is no FAQ content to land on.
        if (item.id === 'faq' || item.id === 'frequently-asked-questions') {
          return visibleFaqs.length > 0;
        }
        return true;
      });
  const renderShellFaqs =
    !publishedGuide &&
    !pageDetail.faqsOwnedByGuide &&
    visibleFaqs.length > 0 &&
    tocItems.some((item) => item.id === 'faq');
  const credits = creditsForTool(dbTool);
  const sidebarGroupLabel = dbTool.pillar?.name || categoryName;
  const relatedToolsList = dbTool.relatedTools ?? [];
  const samePillarTools = relatedToolsList.filter(
    (tool) => !dbTool.pillar?.name || tool.pillarName === dbTool.pillar.name
  );
  const moreTools = (samePillarTools.length > 0 ? samePillarTools : relatedToolsList).slice(0, 6);
  const jsonLd =
      dbTool &&
      serializeJsonLd(
        buildToolJsonLd({
          tool: toSeoSource(dbTool),
          siteName: siteConfig.name,
          siteUrl: getPublicSiteOrigin(),
          isImplemented: isApprovedComponentKey(dbTool.componentKey),
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'All Tools', path: '/tools' },
            { name: categoryName, path: safeCategoryHref },
            ...(pillar
              ? [{ name: pillar.name, path: pillarHref || safeCategoryHref }]
              : []),
            ...(subPillar
              ? [{ name: subPillar.name, path: subPillarHref || pillarHref || safeCategoryHref }]
              : []),
            { name: toolMetadata.title, path: `/tools/${toolMetadata.slug}` },
          ],
          // FAQ sections are visible on these guides — keep FAQPage schema in sync with on-page content.
          faqs: visibleFaqs.map((faq) => ({
            question: stripInlineMarks(faq.question),
            answer: stripInlineMarks(faq.answer),
          })),
        })
      );

    const calculatorWorkspace = (
      <ToolWorkspace
        tool={toolMetadata}
        headerActions={
          dbTool &&
            isToolEmbedEligible({
              embedEnabled: dbTool.embedEnabled,
              isActive: dbTool.isActive,
              componentKey: dbTool.componentKey,
              embedDefaultHeight: dbTool.embedDefaultHeight ?? 650,
              embedPreferredLayout: dbTool.embedPreferredLayout ?? 'responsive',
              embedAllowedDomains: dbTool.embedAllowedDomains ?? '',
            }) ? (
            <CalculatorEmbedDialog
              toolName={dbTool.name}
              toolSlug={dbTool.slug}
              defaultHeight={dbTool.embedDefaultHeight}
            />
          ) : undefined
        }
      />
    );

    return (
      <div className="py-6 sm:py-9">
        <RememberRecentTool name={toolMetadata.title} slug={toolMetadata.slug} />
        {jsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd }}
          />
        ) : null}
        <Container>
          <Breadcrumbs
            items={[
              { label: 'All Tools', href: '/tools' },
              { label: categoryName, href: safeCategoryHref },
              ...(pillar ? [{ label: pillar.name, href: pillarHref }] : []),
              ...(subPillar ? [{ label: subPillar.name, href: subPillarHref }] : []),
              { label: toolMetadata.title },
            ]}
            className="mb-4"
          />

          <div className="mb-5 rounded-2xl border border-border bg-white p-5 shadow-xs sm:p-6">
            <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10">
              {/* Master shell (Loan Calculator): no decorative tool icon in the intro card */}
              <div className="min-w-0">
                {categoryName ? (
                  <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                    {categoryName}
                  </p>
                ) : null}
                <h1 className="text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-accent sm:text-[34px] lg:text-[36px]">
                  {toolMetadata.title}
                </h1>
                <p className="mt-2.5 max-w-3xl text-[15px] font-normal leading-[1.7] text-muted-foreground sm:text-base sm:leading-[1.75]">
                  {toolMetadata.description}
                </p>
              </div>
              {credits ? (
                <div className="shrink-0 md:pl-2">
                  <ToolContributors credits={credits} />
                </div>
              ) : null}
            </header>
          </div>

          <AdSlot placement="tool_top_banner" className="mb-5" />

          {/* Left (~66%) calculator + guide; Right (~34%) sidebar widgets — page scrolls as one */}
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] lg:items-start lg:gap-8">
            <div className="order-1 min-w-0 space-y-6 lg:col-start-1 lg:row-start-1">
              <StickyCalculatorAside ariaLabel={pageDetail.asideAriaLabel}>
                {currencyRates ? (
                  <CurrencyRatesProvider rates={currencyRates}>
                    {calculatorWorkspace}
                  </CurrencyRatesProvider>
                ) : (
                  calculatorWorkspace
                )}
              </StickyCalculatorAside>

              <div className="rounded-2xl border border-border bg-white p-5 shadow-xs sm:p-6">
                <TableOfContents items={tocItems} />
              </div>

              <AdSlot placement="tool_article_middle" />

              <div className="rounded-2xl border border-border bg-white px-5 py-6 shadow-xs sm:px-8 sm:py-8">
                {publishedGuide ? (
                  <PublishedGuideArticle
                    guide={publishedGuide}
                    categoryHref={safeCategoryHref}
                    categoryName={categoryName}
                  />
                ) : (
                  <>
                    <GuideArticleComponent />
                    {renderShellFaqs ? (
                      <section
                        id="faq"
                        className="scroll-mt-24 mt-8 border-t border-border pt-7"
                      >
                        <h2 className="mb-5 text-[21px] font-semibold leading-snug tracking-tight text-accent sm:text-2xl">
                          FAQ
                        </h2>
                        <FAQAccordion items={[...visibleFaqs]} />
                      </section>
                    ) : null}
                  </>
                )}
              </div>

              <AdSlot placement="tool_article_bottom" />
            </div>

            <div className="order-2 min-w-0 lg:col-start-2 lg:row-start-1 lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-104px)] lg:overflow-y-auto lg:overscroll-contain">
              <ToolDetailSidebar
                groupLabel={sidebarGroupLabel}
                browseHref={safeCategoryHref}
                browseLabel={`See all ${categoryName.toLowerCase()} tools`}
                moreTools={moreTools}
                countryRules={pageDetail.countryRules}
              />
            </div>
          </div>

          <AdSlot placement="tool_bottom_banner" className="mt-8" />
        </Container>
      </div>
  );
}
