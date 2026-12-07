import type { ToolPageDetail } from '@/tools/page-detail';
import { SunglassesGuideArticle } from './SunglassesGuideArticle';
import { SUNGLASSES_FAQS, SUNGLASSES_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate your sunglasses size from face width and frame measurements, compare fit, and explore frame styles for different face shapes.',
  asideAriaLabel: 'Interactive Sunglasses Size Calculator',
  tocItems: SUNGLASSES_TOC_ITEMS,
  GuideArticle: SunglassesGuideArticle,
  faqs: SUNGLASSES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

