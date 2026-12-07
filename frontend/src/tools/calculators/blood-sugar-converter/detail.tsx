import type { ToolPageDetail } from '@/tools/page-detail';
import { BloodSugarGuideArticle } from './BloodSugarGuideArticle';
import { BLOOD_SUGAR_FAQS, BLOOD_SUGAR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert blood glucose between mg/dL and mmol/L with two-way live fields. Unit converter only — not a diagnosis.',
  asideAriaLabel: 'Interactive Blood Sugar Converter',
  tocItems: BLOOD_SUGAR_TOC_ITEMS,
  GuideArticle: BloodSugarGuideArticle,
  faqs: BLOOD_SUGAR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

