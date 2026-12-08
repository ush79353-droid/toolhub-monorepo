import type { ToolPageDetail } from '@/tools/page-detail';
import { WaterPotentialGuideArticle } from './WaterPotentialGuideArticle';
import { WATER_POTENTIAL_FAQS, WATER_POTENTIAL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Sum osmotic, pressure, gravitational, and optional potentials to get Ψ.',
  asideAriaLabel: 'Interactive Water Potential Calculator',
  tocItems: WATER_POTENTIAL_TOC,
  GuideArticle: WaterPotentialGuideArticle,
  faqs: WATER_POTENTIAL_FAQS,
  countryRules: null,
};
