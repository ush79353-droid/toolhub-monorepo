import type { ToolPageDetail } from '@/tools/page-detail';
import { SmallTextGuideArticle } from './SmallTextGuideArticle';
import { ST_FAQS, ST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text into Unicode small capitals, superscripts, and subscripts at once—copy each style independently for social posts, bios, and formulas.',
  asideAriaLabel: 'Interactive Small Text Generator',
  tocItems: ST_TOC_ITEMS,
  GuideArticle: SmallTextGuideArticle,
  faqs: ST_FAQS,
  countryRules: null,
};
