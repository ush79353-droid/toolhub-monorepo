import type { ToolPageDetail } from '@/tools/page-detail';
import { SwineGestationGuideArticle } from './SwineGestationGuideArticle';
import { SWINE_GESTATION_FAQS, SWINE_GESTATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate swine farrowing dates from breeding with a 114-day average.',
  asideAriaLabel: 'Interactive Swine Gestation Calculator',
  tocItems: SWINE_GESTATION_TOC,
  GuideArticle: SwineGestationGuideArticle,
  faqs: SWINE_GESTATION_FAQS,
  countryRules: null,
};
