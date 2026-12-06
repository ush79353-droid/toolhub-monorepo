import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricDoseGuideArticle } from './PediatricDoseGuideArticle';
import { PEDIATRIC_DOSE_FAQS, PEDIATRIC_DOSE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert a clinician- or label-supplied pediatric dose into liquid volume using concentration. Educational only — not a prescription.',
  asideAriaLabel: 'Interactive Pediatric Dose Calculator',
  tocItems: PEDIATRIC_DOSE_TOC,
  GuideArticle: PediatricDoseGuideArticle,
  faqs: PEDIATRIC_DOSE_FAQS,
  countryRules: null,
};
