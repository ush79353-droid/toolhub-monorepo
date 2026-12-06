import type { ToolPageDetail } from '@/tools/page-detail';
import { RadiationDoseGuideArticle } from './RadiationDoseGuideArticle';
import { RADIATION_DOSE_FAQS, RADIATION_DOSE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate annual ionizing radiation from natural, everyday, travel, and medical factors. Educational averages — not a personal dosimeter.',
  asideAriaLabel: 'Interactive Radiation Dose Calculator',
  tocItems: RADIATION_DOSE_TOC,
  GuideArticle: RadiationDoseGuideArticle,
  faqs: RADIATION_DOSE_FAQS,
  countryRules: null,
};
