import type { ToolPageDetail } from '@/tools/page-detail';
import { KdGuideArticle } from './KdGuideArticle';
import { KD_FAQS, KD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your Kill/Death (KD) and Kill/Death/Assist (KDA) ratios from kills, deaths, and assists—with clear handling of zero-death cases and an optional target KD helper.',
  asideAriaLabel: 'Interactive KD Calculator',
  tocItems: KD_TOC_ITEMS,
  GuideArticle: KdGuideArticle,
  faqs: KD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

