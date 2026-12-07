import type { ToolPageDetail } from '@/tools/page-detail';
import { WingdingsGuideArticle } from './WingdingsGuideArticle';
import { WD_FAQS, WD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert Latin text to Unicode Wingdings 1 symbol equivalents—and reverse—using a verified character table (not emoji invention or Wingdings 2/3).',
  asideAriaLabel: 'Interactive Wingdings Translator',
  tocItems: WD_TOC_ITEMS,
  GuideArticle: WingdingsGuideArticle,
  faqs: WD_FAQS,
  countryRules: null,
};
