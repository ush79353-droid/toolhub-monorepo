import type { ToolPageDetail } from '@/tools/page-detail';
import { SaagGuideArticle } from './SaagGuideArticle';
import { SAAG_FAQS, SAAG_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the serum–ascites albumin gradient (SAAG) and high/low gradient category. Educational only — not a diagnosis.',
  asideAriaLabel: 'Interactive SAAG Calculator',
  tocItems: SAAG_TOC,
  GuideArticle: SaagGuideArticle,
  faqs: SAAG_FAQS,
  countryRules: null,
};
