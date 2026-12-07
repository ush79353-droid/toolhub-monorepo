import type { ToolPageDetail } from '@/tools/page-detail';
import { DiaperGuideArticle } from './DiaperGuideArticle';
import { DIAPER_FAQS, DIAPER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate diaper size, daily needs, box quantities, and total cost for your baby.',
  asideAriaLabel: 'Interactive Diaper Calculator',
  tocItems: DIAPER_TOC_ITEMS,
  GuideArticle: DiaperGuideArticle,
  faqs: DIAPER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

