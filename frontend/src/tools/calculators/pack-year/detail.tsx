import type { ToolPageDetail } from '@/tools/page-detail';
import { PackYearGuideArticle } from './PackYearGuideArticle';
import { PACK_YEAR_FAQS, PACK_YEAR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate smoking pack-years from daily cigarettes and years smoked.',
  asideAriaLabel: 'Interactive Pack Year calculator',
  tocItems: PACK_YEAR_TOC_ITEMS,
  GuideArticle: PackYearGuideArticle,
  faqs: PACK_YEAR_FAQS,
  countryRules: null,
};
