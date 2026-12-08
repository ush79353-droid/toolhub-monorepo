import type { ToolPageDetail } from '@/tools/page-detail';
import { ShutterSpeedGuideArticle } from './ShutterSpeedGuideArticle';
import { SH_FAQS, SH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate shutter speed from scene EV₁₀₀, aperture, and ISO — or solve aperture/ISO — with Sunny 16-style lighting presets, compensation, and nearest standard shutter markings.',
  asideAriaLabel: 'Interactive Shutter Speed Calculator',
  tocItems: SH_TOC_ITEMS,
  GuideArticle: ShutterSpeedGuideArticle,
  faqs: SH_FAQS,
  countryRules: null,
};
