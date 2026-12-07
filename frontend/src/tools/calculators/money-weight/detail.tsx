import type { ToolPageDetail } from '@/tools/page-detail';
import { MoneyWeightGuideArticle } from './MoneyWeightGuideArticle';
import { MONEY_WEIGHT_FAQS, MONEY_WEIGHT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how much US coins and banknotes weigh based on their denominations, quantities, or total monetary value.',
  asideAriaLabel: 'Interactive Money Weight Calculator',
  tocItems: MONEY_WEIGHT_TOC_ITEMS,
  GuideArticle: MoneyWeightGuideArticle,
  faqs: MONEY_WEIGHT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

