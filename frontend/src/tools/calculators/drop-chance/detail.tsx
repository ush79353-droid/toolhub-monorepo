import type { ToolPageDetail } from '@/tools/page-detail';
import { DropChanceGuideArticle } from './DropChanceGuideArticle';
import { DROP_FAQS, DROP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate the probability of getting an item at least once after many independent attempts—from a percent or 1-in-N drop rate—plus optional runs needed for a target chance.',
  asideAriaLabel: 'Interactive Drop Chance Calculator',
  tocItems: DROP_TOC_ITEMS,
  GuideArticle: DropChanceGuideArticle,
  faqs: DROP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

