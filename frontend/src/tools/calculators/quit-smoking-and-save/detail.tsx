import type { ToolPageDetail } from '@/tools/page-detail';
import { QuitSmokingGuideArticle } from './QuitSmokingGuideArticle';
import { QUIT_SMOKING_FAQS, QUIT_SMOKING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate cigarette expenses, money you might not spend after quitting, cigarettes avoided, and optional hypothetical investment growth—with clear financial and health caveats.',
  asideAriaLabel: 'Interactive Quit Smoking and Save Calculator',
  tocItems: QUIT_SMOKING_TOC_ITEMS,
  GuideArticle: QuitSmokingGuideArticle,
  faqs: QUIT_SMOKING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

