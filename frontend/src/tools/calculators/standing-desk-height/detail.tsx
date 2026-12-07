import type { ToolPageDetail } from '@/tools/page-detail';
import { StandingDeskHeightGuideArticle } from './StandingDeskHeightGuideArticle';
import { STANDING_DESK_FAQS, STANDING_DESK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a comfortable standing desk height, compare sitting and standing workstation positions, and calculate energy expenditure during standing work.',
  asideAriaLabel: 'Interactive Standing Desk Height Calculator',
  tocItems: STANDING_DESK_TOC_ITEMS,
  GuideArticle: StandingDeskHeightGuideArticle,
  faqs: STANDING_DESK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

