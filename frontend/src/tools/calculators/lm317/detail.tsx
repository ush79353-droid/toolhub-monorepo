import type { ToolPageDetail } from '@/tools/page-detail';
import { Lm317GuideArticle } from './Lm317GuideArticle';
import { LM_FAQS, LM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate LM317 output voltage from R1/R2—or solve for resistors—using the full Iadj equation or the ideal approximation.',
  asideAriaLabel: 'Interactive LM317 Calculator',
  tocItems: LM_TOC_ITEMS,
  GuideArticle: Lm317GuideArticle,
  faqs: LM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

