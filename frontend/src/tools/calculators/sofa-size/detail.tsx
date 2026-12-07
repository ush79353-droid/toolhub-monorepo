import type { ToolPageDetail } from '@/tools/page-detail';
import { SofaSizeGuideArticle } from './SofaSizeGuideArticle';
import { SOFA_SIZE_FAQS, SOFA_SIZE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate sofa dimensions, usable seat width, footprint, room fit in both orientations, and preliminary doorway, hallway, stair, and elevator clearance screens.',
  asideAriaLabel: 'Interactive Sofa Size Calculator',
  tocItems: SOFA_SIZE_TOC_ITEMS,
  GuideArticle: SofaSizeGuideArticle,
  faqs: SOFA_SIZE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

