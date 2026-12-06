import type { ToolPageDetail } from '@/tools/page-detail';
import { BoardAndBattenGuideArticle } from './BoardAndBattenGuideArticle';
import { BOARD_AND_BATTEN_FAQS, BOARD_AND_BATTEN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate boards, battens, furring, and trim for board-and-batten wall siding. Educational DIY takeoff.',
  asideAriaLabel: 'Interactive Board and Batten Calculator',
  tocItems: BOARD_AND_BATTEN_TOC,
  GuideArticle: BoardAndBattenGuideArticle,
  faqs: BOARD_AND_BATTEN_FAQS,
  countryRules: null,
};
