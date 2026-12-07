import type { ToolPageDetail } from '@/tools/page-detail';
import { ShoelaceGuideArticle } from './ShoelaceGuideArticle';
import { SHOELACE_FAQS, SHOELACE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate shoelace length from eyelet pairs, lacing pattern, horizontal and vertical spacing, and free-end allowance.',
  asideAriaLabel: 'Interactive Shoelace Length Calculator',
  tocItems: SHOELACE_TOC_ITEMS,
  GuideArticle: ShoelaceGuideArticle,
  faqs: SHOELACE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

