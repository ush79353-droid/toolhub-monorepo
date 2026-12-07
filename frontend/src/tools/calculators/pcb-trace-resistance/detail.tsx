import type { ToolPageDetail } from '@/tools/page-detail';
import { PcbTraceResistanceGuideArticle } from './PcbTraceResistanceGuideArticle';
import { PTR_FAQS, PTR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate copper PCB trace resistance from width, length, and thickness with temperature-corrected resistivity—plus optional voltage drop and power from current.',
  asideAriaLabel: 'Interactive PCB Trace Resistance Calculator',
  tocItems: PTR_TOC_ITEMS,
  GuideArticle: PcbTraceResistanceGuideArticle,
  faqs: PTR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

