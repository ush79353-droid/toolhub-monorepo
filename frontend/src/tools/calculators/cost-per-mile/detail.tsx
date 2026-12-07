import type { ToolPageDetail } from '@/tools/page-detail';
import { CostPerMileGuideArticle } from './CostPerMileGuideArticle';
import { COST_PER_MILE_FAQS, COST_PER_MILE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate travel costs per mile and compare two options to find the more economical choice.',
  asideAriaLabel: 'Interactive Cost per Mile Calculator',
  tocItems: COST_PER_MILE_TOC_ITEMS,
  GuideArticle: CostPerMileGuideArticle,
  faqs: COST_PER_MILE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

