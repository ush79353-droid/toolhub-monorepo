import type { ToolPageDetail } from '@/tools/page-detail';
import { BabysMilkIntakeGuideArticle } from './BabysMilkIntakeGuideArticle';
import { BABYS_MILK_FAQS, BABYS_MILK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational daily and per-feed milk volume from age band and weight — not a feeding prescription.',
  asideAriaLabel: "Interactive Baby's Milk Intake Calculator",
  tocItems: BABYS_MILK_TOC_ITEMS,
  GuideArticle: BabysMilkIntakeGuideArticle,
  faqs: BABYS_MILK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

