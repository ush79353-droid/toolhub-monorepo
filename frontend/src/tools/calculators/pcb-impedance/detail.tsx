import type { ToolPageDetail } from '@/tools/page-detail';
import { PcbImpedanceGuideArticle } from './PcbImpedanceGuideArticle';
import { PCB_FAQS, PCB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate PCB transmission-line impedance for microstrip, stripline, and coupled geometries from width, thickness, height, spacing, and εr.',
  asideAriaLabel: 'Interactive PCB Impedance Calculator',
  tocItems: PCB_TOC_ITEMS,
  GuideArticle: PcbImpedanceGuideArticle,
  faqs: PCB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

