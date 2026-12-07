import type { ToolPageDetail } from '@/tools/page-detail';
import { LightingGuideArticle } from './LightingGuideArticle';
import { LIGHTING_FAQS, LIGHTING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate room lighting requirements in lux or foot-candles, total lumens, number of bulbs, optional UF/MF adjustments, layout spacing, and lighting electricity costs.',
  asideAriaLabel: 'Interactive Lighting Calculator',
  tocItems: LIGHTING_TOC_ITEMS,
  GuideArticle: LightingGuideArticle,
  faqs: LIGHTING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

