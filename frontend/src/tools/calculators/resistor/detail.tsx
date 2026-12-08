import type { ToolPageDetail } from '@/tools/page-detail';
import { ResistorGuideArticle } from './ResistorGuideArticle';
import { RESISTOR_FAQS, RESISTOR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Decode resistor color bands, sum series and parallel networks, and estimate round-conductor resistance from length, diameter, and conductivity.',
  asideAriaLabel: 'Interactive Resistor Calculator',
  tocItems: RESISTOR_TOC_ITEMS,
  GuideArticle: ResistorGuideArticle,
  faqs: RESISTOR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
