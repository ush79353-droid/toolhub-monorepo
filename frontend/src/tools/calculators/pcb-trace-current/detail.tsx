import type { ToolPageDetail } from '@/tools/page-detail';
import { PcbTraceCurrentGuideArticle } from './PcbTraceCurrentGuideArticle';
import { PTC_FAQS, PTC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate IPC-2221 allowable PCB copper current for internal and external traces from width, thickness, and temperature rise—plus resistance, drop, and power when length is given.',
  asideAriaLabel: 'Interactive PCB Trace Current Calculator',
  tocItems: PTC_TOC_ITEMS,
  GuideArticle: PcbTraceCurrentGuideArticle,
  faqs: PTC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

