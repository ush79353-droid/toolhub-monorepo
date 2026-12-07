import type { ToolPageDetail } from '@/tools/page-detail';
import { QuarantineSilverLiningGuideArticle } from './QuarantineSilverLiningGuideArticle';
import { QUARANTINE_FAQS, QUARANTINE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate commute time, costs, and CO₂ that might be avoided during remote work or a historical lockdown—with clear limits and hardship context.',
  asideAriaLabel: 'Interactive Quarantine Silver Lining Calculator',
  tocItems: QUARANTINE_TOC_ITEMS,
  GuideArticle: QuarantineSilverLiningGuideArticle,
  faqs: QUARANTINE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

