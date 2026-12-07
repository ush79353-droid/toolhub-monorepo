import type { ToolPageDetail } from '@/tools/page-detail';
import { Ft2Yd3GuideArticle } from './Ft2Yd3GuideArticle';
import { FT2_YD3_FAQS, FT2_YD3_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert between square feet, depth in inches, and cubic yards.',
  asideAriaLabel: 'Interactive Ft2 Yd3 Calculator',
  tocItems: FT2_YD3_TOC,
  GuideArticle: Ft2Yd3GuideArticle,
  faqs: FT2_YD3_FAQS,
  countryRules: null,
};
