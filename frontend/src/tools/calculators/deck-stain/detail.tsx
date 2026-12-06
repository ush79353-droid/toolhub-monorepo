import type { ToolPageDetail } from '@/tools/page-detail';
import { DeckStainGuideArticle } from './DeckStainGuideArticle';
import { DECK_STAIN_FAQS, DECK_STAIN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate deck stain gallons from floor, railing, and step areas with coats and coverage. Educational DIY worksheet.',
  asideAriaLabel: 'Interactive Deck Stain Calculator',
  tocItems: DECK_STAIN_TOC,
  GuideArticle: DeckStainGuideArticle,
  faqs: DECK_STAIN_FAQS,
  countryRules: null,
};
