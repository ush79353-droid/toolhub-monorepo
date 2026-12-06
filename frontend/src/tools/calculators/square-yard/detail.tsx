import type { ToolPageDetail } from '@/tools/page-detail';
import { SquareYardGuideArticle } from './SquareYardGuideArticle';
import { SQUARE_YARD_FAQS, SQUARE_YARD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate square-yard area and perimeter for common shapes with PKR cost estimate. Educational only.',
  asideAriaLabel: 'Interactive Square Yard Calculator',
  tocItems: SQUARE_YARD_TOC,
  GuideArticle: SquareYardGuideArticle,
  faqs: SQUARE_YARD_FAQS,
  countryRules: null,
};
