import type { ToolPageDetail } from '@/tools/page-detail';
import { EightHourShiftGuideArticle } from './EightHourShiftGuideArticle';
import { SH_FAQS, SH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate when a shift ends from start time, paid or elapsed duration, and paid/unpaid breaks—including overnight finishes and optional weekly hour estimates. Not a labor-law compliance tool.',
  asideAriaLabel: 'Interactive 8-Hour Shift Calculator',
  tocItems: SH_TOC_ITEMS,
  GuideArticle: EightHourShiftGuideArticle,
  faqs: SH_FAQS,
  countryRules: null,
};
