import type { ToolPageDetail } from '@/tools/page-detail';
import { PasswordEntropyGuideArticle } from './PasswordEntropyGuideArticle';
import { PE_FAQS, PE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate theoretical password entropy from length and character-pool size—without entering your actual password.',
  asideAriaLabel: 'Interactive Password Entropy Calculator',
  tocItems: PE_TOC_ITEMS,
  GuideArticle: PasswordEntropyGuideArticle,
  faqs: PE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

