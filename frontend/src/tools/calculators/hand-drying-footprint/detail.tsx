import type { ToolPageDetail } from '@/tools/page-detail';
import { HandDryingFootprintGuideArticle } from './HandDryingFootprintGuideArticle';
import {
  HAND_DRYING_FOOTPRINT_FAQS,
  HAND_DRYING_FOOTPRINT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare paper towels and hand dryers for annual CO₂e and tree impact.',
  asideAriaLabel: 'Interactive Hand Drying Footprint Calculator',
  tocItems: HAND_DRYING_FOOTPRINT_TOC,
  GuideArticle: HandDryingFootprintGuideArticle,
  faqs: HAND_DRYING_FOOTPRINT_FAQS,
  countryRules: null,
};
