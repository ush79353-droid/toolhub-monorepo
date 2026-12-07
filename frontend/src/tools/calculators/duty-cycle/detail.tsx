import type { ToolPageDetail } from '@/tools/page-detail';
import { DutyCycleGuideArticle } from './DutyCycleGuideArticle';
import { DC_FAQS, DC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find duty cycle from pulse width and period—or solve pulse width from a target duty cycle—plus off-time and frequency.',
  asideAriaLabel: 'Interactive Duty Cycle Calculator',
  tocItems: DC_TOC_ITEMS,
  GuideArticle: DutyCycleGuideArticle,
  faqs: DC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

