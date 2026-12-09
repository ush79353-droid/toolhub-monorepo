import type { ToolPageDetail } from '@/tools/page-detail';
import { ExpandedFormGuideArticle } from './ExpandedFormGuideArticle';
import { EX_FAQS, EX_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Write any number as a sum of place values — with multiplication, powers of ten, and a full digit table.',
  asideAriaLabel: 'Interactive Expanded Form Calculator',
  tocItems: EX_TOC_ITEMS,
  GuideArticle: ExpandedFormGuideArticle,
  faqs: EX_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
