import type { ToolPageDetail } from '@/tools/page-detail';
import { SquareYardsGuideArticle } from './SquareYardsGuideArticle';
import { SQUARE_YARDS_FAQS, SQUARE_YARDS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert rectangle length and width in metres to square yards with optional PKR pricing.',
  asideAriaLabel: 'Interactive Square Yards Calculator',
  tocItems: SQUARE_YARDS_TOC,
  GuideArticle: SquareYardsGuideArticle,
  faqs: SQUARE_YARDS_FAQS,
  countryRules: null,
};
