import type { ToolPageDetail } from '@/tools/page-detail';
import { BoardFootGuideArticle } from './BoardFootGuideArticle';
import { BOARD_FOOT_FAQS, BOARD_FOOT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate board feet and optional PKR cost from thickness, width, length, and count.',
  asideAriaLabel: 'Interactive Board Foot Calculator',
  tocItems: BOARD_FOOT_TOC,
  GuideArticle: BoardFootGuideArticle,
  faqs: BOARD_FOOT_FAQS,
  countryRules: null,
};
