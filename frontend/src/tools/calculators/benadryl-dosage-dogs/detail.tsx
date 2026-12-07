import type { ToolPageDetail } from '@/tools/page-detail';
import { BenadrylDosageDogsGuideArticle } from './BenadrylDosageDogsGuideArticle';
import { BENADRYL_DOGS_FAQS, BENADRYL_DOGS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational estimate of diphenhydramine (Benadryl) amounts for dogs by weight — not a prescription.',
  asideAriaLabel: 'Interactive Benadryl Dosage Calculator for Dogs',
  tocItems: BENADRYL_DOGS_TOC,
  GuideArticle: BenadrylDosageDogsGuideArticle,
  faqs: BENADRYL_DOGS_FAQS,
  countryRules: null,
};
