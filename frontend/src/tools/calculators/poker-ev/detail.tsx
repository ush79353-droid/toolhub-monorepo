import type { ToolPageDetail } from '@/tools/page-detail';
import { PokerEvGuideArticle } from './PokerEvGuideArticle';
import { PEV_FAQS, PEV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate two-outcome poker expected value from win/lose chances and payoffs—educational math with a responsible-gambling notice.',
  asideAriaLabel: 'Interactive Poker EV Calculator',
  tocItems: PEV_TOC_ITEMS,
  GuideArticle: PokerEvGuideArticle,
  faqs: PEV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

