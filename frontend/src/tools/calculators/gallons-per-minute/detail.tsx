import type { ToolPageDetail } from '@/tools/page-detail';
import { GallonsPerMinuteGuideArticle } from './GallonsPerMinuteGuideArticle';
import {
  GALLONS_PER_MINUTE_FAQS,
  GALLONS_PER_MINUTE_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert US gallon volume and time into gallons per minute (and back).',
  asideAriaLabel: 'Interactive Gallons Per Minute Calculator',
  tocItems: GALLONS_PER_MINUTE_TOC,
  GuideArticle: GallonsPerMinuteGuideArticle,
  faqs: GALLONS_PER_MINUTE_FAQS,
  countryRules: null,
};
