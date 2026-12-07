import type { ToolPageDetail } from '@/tools/page-detail';
import { CricketChirpThermometerGuideArticle } from './CricketChirpThermometerGuideArticle';
import {
  CRICKET_CHIRP_THERMOMETER_FAQS,
  CRICKET_CHIRP_THERMOMETER_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate air temperature from cricket chirp rate (Dolbear / Omni species formulas).',
  asideAriaLabel: 'Interactive Crickets Chirping Thermometer',
  tocItems: CRICKET_CHIRP_THERMOMETER_TOC,
  GuideArticle: CricketChirpThermometerGuideArticle,
  faqs: CRICKET_CHIRP_THERMOMETER_FAQS,
  countryRules: null,
};
