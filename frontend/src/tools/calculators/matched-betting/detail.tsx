import type { ToolPageDetail } from '@/tools/page-detail';
import { MatchedBettingGuideArticle } from './MatchedBettingGuideArticle';
import { MB_FAQS, MB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Balance bookmaker back bets with exchange lays—qualifying losses and free-bet SNR/SR conversion from decimal odds and commission.',
  asideAriaLabel: 'Interactive Matched Betting Calculator',
  tocItems: MB_TOC_ITEMS,
  GuideArticle: MatchedBettingGuideArticle,
  faqs: MB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

