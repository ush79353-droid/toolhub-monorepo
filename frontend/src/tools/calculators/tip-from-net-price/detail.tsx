import type { ToolPageDetail } from '@/tools/page-detail';
import { TipFromNetPriceGuideArticle } from './TipFromNetPriceGuideArticle';
import { TN_FAQS, TN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate a tip on the pre-tax (net) price—enter net or gross plus tax and tip %, then see tip amount and total.',
  asideAriaLabel: 'Interactive Tip from Net Price Calculator',
  tocItems: TN_TOC_ITEMS,
  GuideArticle: TipFromNetPriceGuideArticle,
  faqs: TN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

