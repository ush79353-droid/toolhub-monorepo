import type { ToolPageDetail } from '@/tools/page-detail';
import { LivestockFenceCostGuideArticle } from './LivestockFenceCostGuideArticle';
import {
  LIVESTOCK_FENCE_COST_FAQS,
  LIVESTOCK_FENCE_COST_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate livestock fence posts, wire, staples, and construction cost.',
  asideAriaLabel: 'Interactive Livestock Fence Cost Calculator',
  tocItems: LIVESTOCK_FENCE_COST_TOC,
  GuideArticle: LivestockFenceCostGuideArticle,
  faqs: LIVESTOCK_FENCE_COST_FAQS,
  countryRules: null,
};
