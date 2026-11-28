import type { ToolPageDetail } from '@/tools/page-detail';
import { Sepsis3GuideArticle } from './Sepsis3GuideArticle';
import { SEPSIS3_FAQS, SEPSIS3_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Apply Sepsis-3 sepsis and septic-shock criteria with links to qSOFA and SOFA scoring tools.',
  asideAriaLabel: 'Interactive Sepsis-3 criteria calculator',
  tocItems: SEPSIS3_TOC_ITEMS,
  GuideArticle: Sepsis3GuideArticle,
  faqs: SEPSIS3_FAQS,
  countryRules: null,
};
