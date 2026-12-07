import type { ToolPageDetail } from '@/tools/page-detail';
import { BenadrylDosageCatsGuideArticle } from './BenadrylDosageCatsGuideArticle';
import { BENADRYL_CATS_FAQS, BENADRYL_CATS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational estimate of diphenhydramine (Benadryl) amounts for cats by weight — not a prescription.',
  asideAriaLabel: 'Interactive Cat Benadryl Dosage Calculator',
  tocItems: BENADRYL_CATS_TOC,
  GuideArticle: BenadrylDosageCatsGuideArticle,
  faqs: BENADRYL_CATS_FAQS,
  countryRules: null,
};
