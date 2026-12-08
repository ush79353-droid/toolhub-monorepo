import type { ToolPageDetail } from '@/tools/page-detail';
import { AquariumGlassGuideArticle } from './AquariumGlassGuideArticle';
import { AQ_FAQS, AQ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate rectangular aquarium glass thickness, volume, and weights from dimensions and a safety factor — preliminary plate-theory guidance with clear engineering limits.',
  asideAriaLabel: 'Interactive Aquarium Glass Thickness Calculator',
  tocItems: AQ_TOC_ITEMS,
  GuideArticle: AquariumGlassGuideArticle,
  faqs: AQ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
