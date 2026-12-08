import type { ToolPageDetail } from '@/tools/page-detail';
import { Co2BreathingEmissionGuideArticle } from './Co2BreathingEmissionGuideArticle';
import {
  CO2_BREATHING_EMISSION_FAQS,
  CO2_BREATHING_EMISSION_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate indoor CO₂ from breathing using room ventilation and activity rates.',
  asideAriaLabel: 'Interactive CO₂ Breathing Emission Calculator',
  tocItems: CO2_BREATHING_EMISSION_TOC,
  GuideArticle: Co2BreathingEmissionGuideArticle,
  faqs: CO2_BREATHING_EMISSION_FAQS,
  countryRules: null,
};
