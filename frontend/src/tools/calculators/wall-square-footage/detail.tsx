import type { ToolPageDetail } from '@/tools/page-detail';
import { WallSquareFootageGuideArticle } from './WallSquareFootageGuideArticle';
import { WALL_SQUARE_FOOTAGE_FAQS, WALL_SQUARE_FOOTAGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate room wall area for paint and wallpaper, subtracting doors and windows.',
  asideAriaLabel: 'Interactive Wall Square Footage Calculator',
  tocItems: WALL_SQUARE_FOOTAGE_TOC,
  GuideArticle: WallSquareFootageGuideArticle,
  faqs: WALL_SQUARE_FOOTAGE_FAQS,
  countryRules: null,
};
