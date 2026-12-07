import type { ToolPageDetail } from '@/tools/page-detail';
import { CephalexinForDogsGuideArticle } from './CephalexinForDogsGuideArticle';
import {
  CEPHALEXIN_FOR_DOGS_FAQS,
  CEPHALEXIN_FOR_DOGS_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational cephalexin at 15 mg/kg (NOAH/Omni) — veterinarian-directed only.',
  asideAriaLabel: 'Interactive Cephalexin For Dogs Dosage Calculator',
  tocItems: CEPHALEXIN_FOR_DOGS_TOC,
  GuideArticle: CephalexinForDogsGuideArticle,
  faqs: CEPHALEXIN_FOR_DOGS_FAQS,
  countryRules: null,
};
