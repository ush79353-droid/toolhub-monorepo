import type { ToolPageDetail } from '@/tools/page-detail';
import { TitleCaseGuideArticle } from './TitleCaseGuideArticle';
import { TC_FAQS, TC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text to title case, sentence case, lower case, UPPER CASE, or capitalize each word—with AP, APA, Chicago, MLA, and custom title styles.',
  asideAriaLabel: 'Interactive Title Case Converter',
  tocItems: TC_TOC_ITEMS,
  GuideArticle: TitleCaseGuideArticle,
  faqs: TC_FAQS,
  countryRules: null,
};
