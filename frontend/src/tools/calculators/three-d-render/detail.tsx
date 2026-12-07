import type { ToolPageDetail } from '@/tools/page-detail';
import { ThreeDRenderGuideArticle } from './ThreeDRenderGuideArticle';
import { TDR_FAQS, TDR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate total render time or machines needed for a frame-based 3D project, with deadline checks and optional electricity cost.',
  asideAriaLabel: 'Interactive 3D Render Calculator',
  tocItems: TDR_TOC_ITEMS,
  GuideArticle: ThreeDRenderGuideArticle,
  faqs: TDR_FAQS,
  countryRules: null,
};
