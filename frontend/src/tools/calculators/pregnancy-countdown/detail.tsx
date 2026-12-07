import type { ToolPageDetail } from '@/tools/page-detail';
import { PregnancyCountdownGuideArticle } from './PregnancyCountdownGuideArticle';
import { PC_FAQS, PC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate your due date, pregnancy weeks, and days remaining with Omega’s free Pregnancy Countdown Calculator. Educational LMP + 280-day dating—not medical advice.',
  asideAriaLabel: 'Interactive Pregnancy Countdown Calculator',
  tocItems: PC_TOC_ITEMS,
  GuideArticle: PregnancyCountdownGuideArticle,
  faqs: PC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

