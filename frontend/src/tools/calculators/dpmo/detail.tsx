import type { ToolPageDetail } from '@/tools/page-detail';
import { DpmoGuideArticle } from './DpmoGuideArticle';
import { DPMO_FAQS, DPMO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate Defects Per Million Opportunities (DPMO), DPO, and DPU from defects, units, and opportunities per unit—plus an optional Six Sigma estimate using the 1.5σ shift convention.',
  asideAriaLabel: 'Interactive DPMO Calculator',
  tocItems: DPMO_TOC_ITEMS,
  GuideArticle: DpmoGuideArticle,
  faqs: DPMO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

