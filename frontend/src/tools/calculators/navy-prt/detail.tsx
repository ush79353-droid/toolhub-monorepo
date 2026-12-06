import type { ToolPageDetail } from '@/tools/page-detail';
import { NavyPrtGuideArticle } from './NavyPrtGuideArticle';
import { NAVY_PRT_FAQS, NAVY_PRT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score Navy PRT push-ups, forearm plank, and cardio events from Guide 5 (JUN 2021) age and sex tables. Educational only — confirm current Guide-5A standards with your command.',
  asideAriaLabel: 'Interactive Navy PRT Calculator',
  tocItems: [...NAVY_PRT_TOC_ITEMS],
  GuideArticle: NavyPrtGuideArticle,
  faqs: [...NAVY_PRT_FAQS],
  countryRules: null,
};