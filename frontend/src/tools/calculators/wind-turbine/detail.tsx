import type { ToolPageDetail } from '@/tools/page-detail';
import { WindTurbineGuideArticle } from './WindTurbineGuideArticle';
import { WIND_TURBINE_FAQS, WIND_TURBINE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate wind turbine power, losses, RPM, torque, and optional PKR revenue for HAWT or VAWT designs.',
  asideAriaLabel: 'Interactive Wind Turbine Calculator',
  tocItems: WIND_TURBINE_TOC,
  GuideArticle: WindTurbineGuideArticle,
  faqs: WIND_TURBINE_FAQS,
  countryRules: null,
};
