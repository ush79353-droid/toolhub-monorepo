import type { ToolPageDetail } from '@/tools/page-detail';
import { HowBigWillMyCatGetGuideArticle } from './HowBigWillMyCatGetGuideArticle';
import { HOW_BIG_CAT_FAQS, HOW_BIG_CAT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Project adult cat weight from kitten age in weeks and current weight.',
  asideAriaLabel: 'Interactive How Big Will My Cat Get Calculator',
  tocItems: HOW_BIG_CAT_TOC,
  GuideArticle: HowBigWillMyCatGetGuideArticle,
  faqs: HOW_BIG_CAT_FAQS,
  countryRules: null,
};
