import type { ToolPageDetail } from '@/tools/page-detail';
import { HeadphonePowerGuideArticle } from './HeadphonePowerGuideArticle';
import { HP_FAQS, HP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate headphone power, voltage, and current from impedance, sensitivity, and target loudness. Optionally check amplifier capability and damping factor.',
  asideAriaLabel: 'Interactive Headphone Power Calculator',
  tocItems: HP_TOC_ITEMS,
  GuideArticle: HeadphonePowerGuideArticle,
  faqs: HP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

