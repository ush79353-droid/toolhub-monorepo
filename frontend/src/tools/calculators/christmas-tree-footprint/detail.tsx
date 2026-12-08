import type { ToolPageDetail } from '@/tools/page-detail';
import { ChristmasTreeFootprintGuideArticle } from './ChristmasTreeFootprintGuideArticle';
import {
  CHRISTMAS_TREE_FOOTPRINT_FAQS,
  CHRISTMAS_TREE_FOOTPRINT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Christmas tree CO₂e for bought natural or PVC trees, then compare DIY zero-waste alternatives.',
  asideAriaLabel: 'Interactive Christmas Tree Footprint Calculator',
  tocItems: CHRISTMAS_TREE_FOOTPRINT_TOC,
  GuideArticle: ChristmasTreeFootprintGuideArticle,
  faqs: CHRISTMAS_TREE_FOOTPRINT_FAQS,
  countryRules: null,
};
