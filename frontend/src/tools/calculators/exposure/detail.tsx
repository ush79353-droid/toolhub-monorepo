import type { ToolPageDetail } from '@/tools/page-detail';
import { ExposureGuideArticle } from './ExposureGuideArticle';
import { EX_FAQS, EX_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute EV₁₀₀ and ISO-adjusted exposure value from aperture, shutter speed, and ISO — with stop contributions, compensation, and optional ND density.',
  asideAriaLabel: 'Interactive Exposure Calculator',
  tocItems: EX_TOC_ITEMS,
  GuideArticle: ExposureGuideArticle,
  faqs: EX_FAQS,
  countryRules: null,
};
