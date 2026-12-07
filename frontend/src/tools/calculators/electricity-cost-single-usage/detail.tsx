import type { ToolPageDetail } from '@/tools/page-detail';
import { SingleUsageGuideArticle } from './SingleUsageGuideArticle';
import { SINGLE_USAGE_FAQS, SINGLE_USAGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate kilowatt-hours and cost for one appliance session from wattage, run time, and your electricity price—not a full monthly bill.',
  asideAriaLabel: 'Interactive Electricity Cost – Single Usage Calculator',
  tocItems: SINGLE_USAGE_TOC_ITEMS,
  GuideArticle: SingleUsageGuideArticle,
  faqs: SINGLE_USAGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

