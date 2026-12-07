import type { ToolPageDetail } from '@/tools/page-detail';
import { RetirementCountdownGuideArticle } from './RetirementCountdownGuideArticle';
import {
  RETIREMENT_COUNTDOWN_FAQS,
  RETIREMENT_COUNTDOWN_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find out how many years, months, days, hours, and minutes remain until your planned retirement date.',
  asideAriaLabel: 'Interactive Retirement Countdown Calculator',
  tocItems: RETIREMENT_COUNTDOWN_TOC_ITEMS,
  GuideArticle: RetirementCountdownGuideArticle,
  faqs: RETIREMENT_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

