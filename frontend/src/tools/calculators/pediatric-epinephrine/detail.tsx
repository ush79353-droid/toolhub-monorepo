import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricEpinephrineGuideArticle } from './PediatricEpinephrineGuideArticle';
import { PEDIATRIC_EPI_FAQS, PEDIATRIC_EPI_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational epinephrine volume estimates for PALS arrest IV/IO, ET alternative, anaphylaxis IM, and nebulized croup teaching doses. Not an emergency protocol.',
  asideAriaLabel: 'Interactive Pediatric Epinephrine Dose Calculator',
  tocItems: PEDIATRIC_EPI_TOC,
  GuideArticle: PediatricEpinephrineGuideArticle,
  faqs: PEDIATRIC_EPI_FAQS,
  countryRules: null,
};
