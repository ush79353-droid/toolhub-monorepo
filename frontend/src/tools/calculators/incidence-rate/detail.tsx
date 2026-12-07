import type { ToolPageDetail } from '@/tools/page-detail';
import { IncidenceRateGuideArticle } from './IncidenceRateGuideArticle';
import { INCIDENCE_FAQS, INCIDENCE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute cumulative incidence (cases ÷ population) scaled per K people — educational epidemiology arithmetic.',
  asideAriaLabel: 'Interactive Incidence Rate Calculator',
  tocItems: INCIDENCE_TOC_ITEMS,
  GuideArticle: IncidenceRateGuideArticle,
  faqs: INCIDENCE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

