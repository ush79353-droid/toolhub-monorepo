import type { ToolPageDetail } from '@/tools/page-detail';
import { PiAttenuatorGuideArticle } from './PiAttenuatorGuideArticle';
import { PIA_FAQS, PIA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Design resistive Pi attenuator pads for equal or unequal impedances—compute R1, R2, R3 with ABCD match and insertion-loss verification.',
  asideAriaLabel: 'Interactive Pi Attenuator Calculator',
  tocItems: PIA_TOC_ITEMS,
  GuideArticle: PiAttenuatorGuideArticle,
  faqs: PIA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

