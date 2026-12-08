import type { ToolPageDetail } from '@/tools/page-detail';
import { SquareFootageGuideArticle } from './SquareFootageGuideArticle';
import { SF_FAQS, SF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'The Square Footage Calculator estimates the square footage of a lot, house, or other surfaces in several common shapes. Complex surfaces can be sectioned into simple shapes and added together.',
  asideAriaLabel: 'Interactive Square Footage Calculator',
  tocItems: SF_TOC_ITEMS,
  GuideArticle: SquareFootageGuideArticle,
  faqs: SF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
