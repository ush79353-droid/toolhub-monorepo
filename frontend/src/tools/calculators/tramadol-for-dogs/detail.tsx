import type { ToolPageDetail } from '@/tools/page-detail';
import { TramadolForDogsGuideArticle } from './TramadolForDogsGuideArticle';
import { TRAMADOL_FOR_DOGS_FAQS, TRAMADOL_FOR_DOGS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational tramadol dose range for dogs from body weight (kg).',
  asideAriaLabel: 'Interactive Tramadol For Dogs Calculator',
  tocItems: TRAMADOL_FOR_DOGS_TOC,
  GuideArticle: TramadolForDogsGuideArticle,
  faqs: TRAMADOL_FOR_DOGS_FAQS,
  countryRules: null,
};
