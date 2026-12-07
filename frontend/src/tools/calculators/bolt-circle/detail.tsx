import type { ToolPageDetail } from '@/tools/page-detail';
import { BoltCircleGuideArticle } from './BoltCircleGuideArticle';
import { BOLT_CIRCLE_FAQS, BOLT_CIRCLE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'List equally spaced bolt-hole X/Y coordinates from radius, count, and first angle.',
  asideAriaLabel: 'Interactive Bolt Circle Calculator',
  tocItems: BOLT_CIRCLE_TOC,
  GuideArticle: BoltCircleGuideArticle,
  faqs: BOLT_CIRCLE_FAQS,
  countryRules: null,
};
