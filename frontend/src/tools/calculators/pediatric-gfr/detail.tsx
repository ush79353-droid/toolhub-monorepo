import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricGfrGuideArticle } from './PediatricGfrGuideArticle';
import { PEDIATRIC_GFR_FAQS, PEDIATRIC_GFR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pediatric eGFR with bedside Schwartz and legacy CKiD creatinine/cystatin equations.',
  asideAriaLabel: 'Interactive Pediatric GFR calculator',
  tocItems: PEDIATRIC_GFR_TOC_ITEMS,
  GuideArticle: PediatricGfrGuideArticle,
  faqs: PEDIATRIC_GFR_FAQS,
  countryRules: null,
};
