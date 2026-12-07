import type { ToolPageDetail } from '@/tools/page-detail';
import { MicrowaveWattageGuideArticle } from './MicrowaveWattageGuideArticle';
import { MICROWAVE_FAQS, MICROWAVE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert package microwave cooking times between wattages, compare common power levels, and estimate adjusted minutes and seconds—with clear food-safety caveats.',
  asideAriaLabel: 'Interactive Microwave Wattage Converter',
  tocItems: MICROWAVE_TOC_ITEMS,
  GuideArticle: MicrowaveWattageGuideArticle,
  faqs: MICROWAVE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

