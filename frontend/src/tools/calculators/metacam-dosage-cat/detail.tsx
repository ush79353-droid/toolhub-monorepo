import type { ToolPageDetail } from '@/tools/page-detail';
import { CatMetacamGuideArticle } from './CatMetacamGuideArticle';
import { CAT_METACAM_FAQS, CAT_METACAM_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational Metacam (meloxicam) day-1 and follow-on dose estimate for cats.',
  asideAriaLabel: 'Interactive Metacam Dosage Calculator for Cats',
  tocItems: CAT_METACAM_TOC,
  GuideArticle: CatMetacamGuideArticle,
  faqs: CAT_METACAM_FAQS,
  countryRules: null,
};
