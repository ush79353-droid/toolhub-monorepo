import type { ToolPageDetail } from '@/tools/page-detail';
import { SealantGuideArticle } from './SealantGuideArticle';
import { SEALANT_FAQS, SEALANT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sealant joint volume, waste-adjusted purchase amount, and cartridge count. Educational estimate only.',
  asideAriaLabel: 'Interactive Sealant Calculator',
  tocItems: SEALANT_TOC,
  GuideArticle: SealantGuideArticle,
  faqs: SEALANT_FAQS,
  countryRules: null,
};
