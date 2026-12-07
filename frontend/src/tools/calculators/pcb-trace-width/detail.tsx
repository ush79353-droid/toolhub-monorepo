import type { ToolPageDetail } from '@/tools/page-detail';
import { PcbTraceWidthGuideArticle } from './PcbTraceWidthGuideArticle';
import { PTW_FAQS, PTW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate minimum PCB copper trace width from current, copper thickness, and temperature rise using IPC-2221—plus area, operating temperature, and optional R/V/P.',
  asideAriaLabel: 'Interactive PCB Trace Width Calculator',
  tocItems: PTW_TOC_ITEMS,
  GuideArticle: PcbTraceWidthGuideArticle,
  faqs: PTW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

