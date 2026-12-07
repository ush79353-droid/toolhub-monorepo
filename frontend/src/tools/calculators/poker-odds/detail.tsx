import type { ToolPageDetail } from '@/tools/page-detail';
import { PokerOddsGuideArticle } from './PokerOddsGuideArticle';
import { PO_FAQS, PO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Texas Hold’em win, tie, lose, and equity from hole cards, community cards, and opponents—exact or Monte Carlo with a responsible-gambling notice.',
  asideAriaLabel: 'Interactive Poker Odds Calculator',
  tocItems: PO_TOC_ITEMS,
  GuideArticle: PokerOddsGuideArticle,
  faqs: PO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

