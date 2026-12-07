import type { ToolPageDetail } from '@/tools/page-detail';
import { MedicalRadiationGuideArticle } from './MedicalRadiationGuideArticle';
import {
  MEDICAL_RADIATION_FAQS,
  MEDICAL_RADIATION_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate typical effective dose (mSv) for common imaging exams and compare totals to US annual average and natural background references. Educational averages only.',
  asideAriaLabel: 'Interactive Medical Radiation Calculator',
  tocItems: MEDICAL_RADIATION_TOC,
  GuideArticle: MedicalRadiationGuideArticle,
  faqs: MEDICAL_RADIATION_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
