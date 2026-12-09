import type { ToolPageDetail } from '@/tools/page-detail';
import { ChineseRemainderTheoremGuideArticle } from './ChineseRemainderTheoremGuideArticle';
import { CRT_FAQS, CRT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve systems of congruences with classical or generalized Chinese Remainder Theorem — exact BigInt steps and verification.',
  asideAriaLabel: 'Interactive Chinese Remainder Theorem Calculator',
  tocItems: CRT_TOC_ITEMS,
  GuideArticle: ChineseRemainderTheoremGuideArticle,
  faqs: CRT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
