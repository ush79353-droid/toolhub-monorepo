import type { ToolPageDetail } from '@/tools/page-detail';
import { SidingGuideArticle } from './SidingGuideArticle';
import { SIDING_FAQS, SIDING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate wall or gable siding area with openings, waste, and PKR/m² cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Siding Calculator',
  tocItems: SIDING_TOC,
  GuideArticle: SidingGuideArticle,
  faqs: SIDING_FAQS,
  countryRules: null,
};
