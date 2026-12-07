import type { ToolPageDetail } from '@/tools/page-detail';
import { AnnealingTemperatureGuideArticle } from './AnnealingTemperatureGuideArticle';
import {
  ANNEALING_TEMPERATURE_FAQS,
  ANNEALING_TEMPERATURE_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate PCR annealing temperature from primer and target melting temperatures (°C).',
  asideAriaLabel: 'Interactive Annealing Temperature Calculator',
  tocItems: ANNEALING_TEMPERATURE_TOC,
  GuideArticle: AnnealingTemperatureGuideArticle,
  faqs: ANNEALING_TEMPERATURE_FAQS,
  countryRules: null,
};
