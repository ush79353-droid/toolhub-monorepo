import type { ToolPageDetail } from '@/tools/page-detail';
import { RectangleFencePerimeterGuideArticle } from './RectangleFencePerimeterGuideArticle';
import {
  RECTANGLE_FENCE_PERIMETER_FAQS,
  RECTANGLE_FENCE_PERIMETER_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute rectangle fence perimeter and area in hectares, with optional gate opening. Educational estimate only.',
  asideAriaLabel: 'Interactive Rectangle Fence Perimeter Calculator',
  tocItems: RECTANGLE_FENCE_PERIMETER_TOC,
  GuideArticle: RectangleFencePerimeterGuideArticle,
  faqs: RECTANGLE_FENCE_PERIMETER_FAQS,
  countryRules: null,
};
