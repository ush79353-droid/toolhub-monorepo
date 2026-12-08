import type { ToolPageDetail } from '@/tools/page-detail';
import { SolarPanelGuideArticle } from './SolarPanelGuideArticle';
import { SOLAR_PANEL_FAQS, SOLAR_PANEL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size a rooftop solar array from annual kWh, peak sun hours, and panel specifications.',
  asideAriaLabel: 'Interactive Solar Panel Calculator',
  tocItems: SOLAR_PANEL_TOC,
  GuideArticle: SolarPanelGuideArticle,
  faqs: SOLAR_PANEL_FAQS,
  countryRules: null,
};
