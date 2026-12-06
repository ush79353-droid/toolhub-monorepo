import type { ToolPageDetail } from '@/tools/page-detail';
import { BoltTorqueGuideArticle } from './BoltTorqueGuideArticle';
import { BOLT_TORQUE_FAQS, BOLT_TORQUE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate bolt tightening torque or clamping force with material K and lubrication factors. Approximate educational worksheet.',
  asideAriaLabel: 'Interactive Bolt Torque Calculator',
  tocItems: BOLT_TORQUE_TOC,
  GuideArticle: BoltTorqueGuideArticle,
  faqs: BOLT_TORQUE_FAQS,
  countryRules: null,
};
