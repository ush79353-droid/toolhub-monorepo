import type { ToolPageDetail } from '@/tools/page-detail';
import { BoxFillGuideArticle } from './BoxFillGuideArticle';
import { BOX_FILL_FAQS, BOX_FILL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate electrical box fill volume allowances per NEC 2020 Art. 314.16(B). Educational estimate only.',
  asideAriaLabel: 'Interactive Box Fill Calculator',
  tocItems: BOX_FILL_TOC,
  GuideArticle: BoxFillGuideArticle,
  faqs: BOX_FILL_FAQS,
  countryRules: null,
};
