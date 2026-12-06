import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricEpinephrineGuideArticle } from './PediatricEpinephrineGuideArticle';
import { PEDIATRIC_EPI_FAQS, PEDIATRIC_EPI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational pediatric epinephrine mg → mL worksheet by age band and route. Not a live emergency protocol.',
  asideAriaLabel: 'Interactive Pediatric Epinephrine Dose Calculator',
  tocItems: PEDIATRIC_EPI_TOC_ITEMS,
  GuideArticle: PediatricEpinephrineGuideArticle,
  faqs: PEDIATRIC_EPI_FAQS,
  countryRules: null,
};
