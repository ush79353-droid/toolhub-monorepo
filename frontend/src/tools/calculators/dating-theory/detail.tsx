import type { ToolPageDetail } from '@/tools/page-detail';
import { DatingTheoryGuideArticle } from './DatingTheoryGuideArticle';
import { DT_FAQS, DT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Explore the classic optimal-stopping (secretary) model—exact finite-n probabilities, not relationship predictions.',
  asideAriaLabel: 'Interactive Dating Theory Calculator',
  tocItems: DT_TOC_ITEMS,
  GuideArticle: DatingTheoryGuideArticle,
  faqs: DT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

