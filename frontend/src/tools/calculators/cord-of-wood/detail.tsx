import type { ToolPageDetail } from '@/tools/page-detail';
import { CordOfWoodGuideArticle } from './CordOfWoodGuideArticle';
import { CORD_OF_WOOD_FAQS, CORD_OF_WOOD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate firewood stack volume, full cords, face cords, and optional cost from length, height, and depth.',
  asideAriaLabel: 'Interactive Cord of Wood Calculator',
  tocItems: CORD_OF_WOOD_TOC_ITEMS,
  GuideArticle: CordOfWoodGuideArticle,
  faqs: CORD_OF_WOOD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

