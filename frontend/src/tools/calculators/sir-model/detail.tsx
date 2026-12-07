import type { ToolPageDetail } from '@/tools/page-detail';
import { SirGuideArticle } from './SirGuideArticle';
import { SIR_FAQS, SIR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational closed-population SIR epidemic simulation — aggregate teaching dynamics only.',
  asideAriaLabel:
    'Interactive Infectious Disease and Epidemic Calculator (SIR Model)',
  tocItems: SIR_TOC_ITEMS,
  GuideArticle: SirGuideArticle,
  faqs: SIR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
