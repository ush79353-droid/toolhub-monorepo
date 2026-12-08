import type { ToolPageDetail } from '@/tools/page-detail';
import { FlightCarbonFootprintGuideArticle } from './FlightCarbonFootprintGuideArticle';
import {
  FLIGHT_CARBON_FOOTPRINT_FAQS,
  FLIGHT_CARBON_FOOTPRINT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate flight CO₂ from duration and occupancy versus a 2,500 kg yearly allowance.',
  asideAriaLabel: 'Interactive Flight Carbon Footprint Calculator',
  tocItems: FLIGHT_CARBON_FOOTPRINT_TOC,
  GuideArticle: FlightCarbonFootprintGuideArticle,
  faqs: FLIGHT_CARBON_FOOTPRINT_FAQS,
  countryRules: null,
};
