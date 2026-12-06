import type { ToolPageDetail } from '@/tools/page-detail';
import { FrenchDrainGuideArticle } from './FrenchDrainGuideArticle';
import { FRENCH_DRAIN_FAQS, FRENCH_DRAIN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate French drain gravel, perforated pipe, and filter fabric from trench size. Educational estimate only.',
  asideAriaLabel: 'Interactive French Drain Calculator',
  tocItems: FRENCH_DRAIN_TOC,
  GuideArticle: FrenchDrainGuideArticle,
  faqs: FRENCH_DRAIN_FAQS,
  countryRules: null,
};
