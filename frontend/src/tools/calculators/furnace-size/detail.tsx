import type { ToolPageDetail } from '@/tools/page-detail';
import { FurnaceSizeGuideArticle } from './FurnaceSizeGuideArticle';
import { FURNACE_SIZE_FAQS, FURNACE_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate furnace BTU/h capacity from climate, floor area, insulation, sunlight, and efficiency. Educational estimate only.',
  asideAriaLabel: 'Interactive Furnace Size Calculator',
  tocItems: FURNACE_SIZE_TOC,
  GuideArticle: FurnaceSizeGuideArticle,
  faqs: FURNACE_SIZE_FAQS,
  countryRules: null,
};
