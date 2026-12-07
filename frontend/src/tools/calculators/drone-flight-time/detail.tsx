import type { ToolPageDetail } from '@/tools/page-detail';
import { DroneFlightTimeGuideArticle } from './DroneFlightTimeGuideArticle';
import { DFT_FAQS, DFT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate drone endurance from usable battery capacity and average amp draw—using measured flight time or an AUW × W/kg planning estimate.',
  asideAriaLabel: 'Interactive Drone Flight Time Calculator',
  tocItems: DFT_TOC_ITEMS,
  GuideArticle: DroneFlightTimeGuideArticle,
  faqs: DFT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

