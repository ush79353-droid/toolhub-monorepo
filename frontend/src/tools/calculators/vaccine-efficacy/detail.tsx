import type { ToolPageDetail } from '@/tools/page-detail';
import { VaccineEfficacyGuideArticle } from './VaccineEfficacyGuideArticle';
import {
  VACCINE_EFFICACY_FAQS,
  VACCINE_EFFICACY_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Historical educational comparison of vaccine efficacy against serious complications in a cohort.',
  asideAriaLabel: 'Interactive Vaccine Efficacy calculator',
  tocItems: VACCINE_EFFICACY_TOC_ITEMS,
  GuideArticle: VaccineEfficacyGuideArticle,
  faqs: VACCINE_EFFICACY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

