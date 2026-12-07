import type { ToolPageDetail } from '@/tools/page-detail';
import { EncounterGuideArticle } from './EncounterGuideArticle';
import { ENC_FAQS, ENC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Build a D&D 5e encounter from party levels and monster CRs, then see Easy–Deadly difficulty from adjusted XP.',
  asideAriaLabel: 'Interactive Encounter Calculator 5e',
  tocItems: ENC_TOC_ITEMS,
  GuideArticle: EncounterGuideArticle,
  faqs: ENC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
