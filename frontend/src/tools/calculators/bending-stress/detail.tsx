import type { ToolPageDetail } from '@/tools/page-detail';
import { BendingStressGuideArticle } from './BendingStressGuideArticle';
import { BENDING_STRESS_FAQS, BENDING_STRESS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate maximum bending stress for square, rectangular, and circular sections. Educational mechanics worksheet.',
  asideAriaLabel: 'Interactive Bending Stress Calculator',
  tocItems: BENDING_STRESS_TOC,
  GuideArticle: BendingStressGuideArticle,
  faqs: BENDING_STRESS_FAQS,
  countryRules: null,
};
