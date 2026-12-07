import type { ToolPageDetail } from '@/tools/page-detail';
import { SpiralStaircaseGuideArticle } from './SpiralStaircaseGuideArticle';
import { SPIRAL_STAIRCASE_FAQS, SPIRAL_STAIRCASE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan spiral staircase steps, tread arcs, and handrail lengths. Educational layout aid only.',
  asideAriaLabel: 'Interactive Spiral Staircase Calculator',
  tocItems: SPIRAL_STAIRCASE_TOC,
  GuideArticle: SpiralStaircaseGuideArticle,
  faqs: SPIRAL_STAIRCASE_FAQS,
  countryRules: null,
};
