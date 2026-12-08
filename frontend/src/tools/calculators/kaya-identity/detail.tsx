import type { ToolPageDetail } from '@/tools/page-detail';
import { KayaIdentityGuideArticle } from './KayaIdentityGuideArticle';
import { KAYA_IDENTITY_FAQS, KAYA_IDENTITY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Factor CO₂ emissions with the Kaya identity: population, GDP/person, energy intensity, and carbon intensity.',
  asideAriaLabel: 'Interactive Kaya Identity Calculator',
  tocItems: KAYA_IDENTITY_TOC,
  GuideArticle: KayaIdentityGuideArticle,
  faqs: KAYA_IDENTITY_FAQS,
  countryRules: null,
};
