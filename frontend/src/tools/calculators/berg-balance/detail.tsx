import type { ToolPageDetail } from '@/tools/page-detail';
import { BergGuideArticle } from './BergGuideArticle';
import { BERG_FAQS, BERG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the 14 Berg Balance Scale tasks (0–4 each) for a total of 0–56. Educational functional-balance measure — fall-risk bands are not a diagnosis.',
  asideAriaLabel: 'Interactive Berg Balance Test Calculator',
  tocItems: BERG_TOC_ITEMS,
  GuideArticle: BergGuideArticle,
  faqs: BERG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

