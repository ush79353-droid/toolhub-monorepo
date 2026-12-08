import type { ToolPageDetail } from '@/tools/page-detail';
import { PteScoreGuideArticle } from './PteScoreGuideArticle';
import { PTE_FAQS, PTE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Interpret an official PTE Academic overall score (10–90) with Pearson CEFR alignment and July 2025 IELTS concordance — approximate comparisons only.',
  asideAriaLabel: 'Interactive PTE Score Calculator',
  tocItems: PTE_TOC_ITEMS,
  GuideArticle: PteScoreGuideArticle,
  faqs: PTE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
