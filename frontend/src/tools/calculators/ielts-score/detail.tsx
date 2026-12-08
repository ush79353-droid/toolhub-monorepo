import type { ToolPageDetail } from '@/tools/page-detail';
import { IeltsScoreGuideArticle } from './IeltsScoreGuideArticle';
import { IELTS_FAQS, IELTS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate IELTS Academic or General Training overall band from Listening/Reading raw marks and Writing/Speaking estimates — conversion tables are illustrative approximates.',
  asideAriaLabel: 'Interactive IELTS Score Calculator',
  tocItems: IELTS_TOC_ITEMS,
  GuideArticle: IeltsScoreGuideArticle,
  faqs: IELTS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
