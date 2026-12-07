import type { ToolPageDetail } from '@/tools/page-detail';
import { RollLengthGuideArticle } from './RollLengthGuideArticle';
import { ROLL_LENGTH_FAQS, ROLL_LENGTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate material roll length, outer diameter, core diameter, or thickness from tightly wound roll geometry—with metric and imperial units and a live roll diagram.',
  asideAriaLabel: 'Interactive Roll Length Calculator',
  tocItems: ROLL_LENGTH_TOC_ITEMS,
  GuideArticle: RollLengthGuideArticle,
  faqs: ROLL_LENGTH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

