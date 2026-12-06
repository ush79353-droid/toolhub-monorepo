import type { ToolPageDetail } from '@/tools/page-detail';
import { PlywoodGuideArticle } from './PlywoodGuideArticle';
import { PLYWOOD_FAQS, PLYWOOD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate plywood sheets with waste factor and PKR/m² cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Plywood Calculator',
  tocItems: PLYWOOD_TOC,
  GuideArticle: PlywoodGuideArticle,
  faqs: PLYWOOD_FAQS,
  countryRules: null,
};
