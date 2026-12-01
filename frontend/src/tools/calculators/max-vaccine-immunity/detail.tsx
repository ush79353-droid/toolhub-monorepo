import type { ToolPageDetail } from '@/tools/page-detail';
import { MaxVaccineImmunityGuideArticle } from './MaxVaccineImmunityGuideArticle';
import {
  MAX_VACCINE_IMMUNITY_FAQS,
  MAX_VACCINE_IMMUNITY_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a historical primary-series maximum-immunity date from vaccine brand and dose dates.',
  asideAriaLabel: 'Interactive Max Vaccine Immunity calculator',
  tocItems: MAX_VACCINE_IMMUNITY_TOC_ITEMS,
  GuideArticle: MaxVaccineImmunityGuideArticle,
  faqs: MAX_VACCINE_IMMUNITY_FAQS,
  countryRules: null,
};
