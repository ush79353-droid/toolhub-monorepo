import type { ToolPageDetail } from '@/tools/page-detail';
import { BoardOnBoardFenceGuideArticle } from './BoardOnBoardFenceGuideArticle';
import {
  BOARD_ON_BOARD_FENCE_FAQS,
  BOARD_ON_BOARD_FENCE_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate posts, rails, and overlapping pickets for a board-on-board privacy fence. Educational DIY takeoff.',
  asideAriaLabel: 'Interactive Board-on-Board Fence Calculator',
  tocItems: BOARD_ON_BOARD_FENCE_TOC,
  GuideArticle: BoardOnBoardFenceGuideArticle,
  faqs: BOARD_ON_BOARD_FENCE_FAQS,
  countryRules: null,
};
