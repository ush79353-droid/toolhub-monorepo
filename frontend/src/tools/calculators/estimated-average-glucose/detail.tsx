import type { ToolPageDetail } from '@/tools/page-detail';
import { EstimatedAverageGlucoseGuideArticle } from './EstimatedAverageGlucoseGuideArticle';
import { EAG_FAQS, EAG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert HbA1c (%) to estimated average glucose with the ADAG equation. Educational estimate — not a fingerstick reading or diagnosis.',
  asideAriaLabel: 'Interactive Estimated Average Glucose Calculator',
  tocItems: EAG_TOC_ITEMS,
  GuideArticle: EstimatedAverageGlucoseGuideArticle,
  faqs: EAG_FAQS,
  countryRules: null,
};
