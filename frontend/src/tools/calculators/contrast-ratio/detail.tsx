import type { ToolPageDetail } from '@/tools/page-detail';
import { ContrastRatioGuideArticle } from './ContrastRatioGuideArticle';
import { CR_FAQS, CR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure WCAG contrast between two colors, review relative luminance, and check AA/AAA for text and UI components.',
  asideAriaLabel: 'Interactive Contrast Ratio Calculator',
  tocItems: CR_TOC_ITEMS,
  GuideArticle: ContrastRatioGuideArticle,
  faqs: CR_FAQS,
  countryRules: null,
};
