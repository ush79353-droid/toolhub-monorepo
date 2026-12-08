import type { ToolPageDetail } from '@/tools/page-detail';
import { SolarPanelWattageGuideArticle } from './SolarPanelWattageGuideArticle';
import {
  SOLAR_PANEL_WATTAGE_FAQS,
  SOLAR_PANEL_WATTAGE_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate required solar array wattage from annual electricity use and peak sun hours.',
  asideAriaLabel: 'Interactive Solar Panel Wattage Calculator',
  tocItems: SOLAR_PANEL_WATTAGE_TOC,
  GuideArticle: SolarPanelWattageGuideArticle,
  faqs: SOLAR_PANEL_WATTAGE_FAQS,
  countryRules: null,
};
