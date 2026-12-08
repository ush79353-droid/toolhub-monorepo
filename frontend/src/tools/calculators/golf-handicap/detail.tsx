import type { ToolPageDetail } from '@/tools/page-detail';
import { GolfHandicapGuideArticle } from './GolfHandicapGuideArticle';
import { GOLF_FAQS, GOLF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate course handicap and a WHS-style Handicap Index from course ratings, slopes, and recent scores — educational, not an official handicap posting.',
  asideAriaLabel: 'Interactive Golf Handicap Calculator',
  tocItems: GOLF_TOC_ITEMS,
  GuideArticle: GolfHandicapGuideArticle,
  faqs: GOLF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
