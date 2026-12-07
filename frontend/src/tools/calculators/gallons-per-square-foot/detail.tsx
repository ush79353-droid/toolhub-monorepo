import type { ToolPageDetail } from '@/tools/page-detail';
import { GallonsPerSquareFootGuideArticle } from './GallonsPerSquareFootGuideArticle';
import {
  GALLONS_PER_SQUARE_FOOT_FAQS,
  GALLONS_PER_SQUARE_FOOT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert area, liquid height, and US gallons into gallons per square foot.',
  asideAriaLabel: 'Interactive Gallons Per Square Foot Calculator',
  tocItems: GALLONS_PER_SQUARE_FOOT_TOC,
  GuideArticle: GallonsPerSquareFootGuideArticle,
  faqs: GALLONS_PER_SQUARE_FOOT_FAQS,
  countryRules: null,
};
