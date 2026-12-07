import type { ToolPageDetail } from '@/tools/page-detail';
import { AngleOfDepressionGuideArticle } from './AngleOfDepressionGuideArticle';
import {
  ANGLE_OF_DEPRESSION_FAQS,
  ANGLE_OF_DEPRESSION_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve the angle of depression or either leg of the sight-line right triangle.',
  asideAriaLabel: 'Interactive Angle of Depression Calculator',
  tocItems: ANGLE_OF_DEPRESSION_TOC,
  GuideArticle: AngleOfDepressionGuideArticle,
  faqs: ANGLE_OF_DEPRESSION_FAQS,
  countryRules: null,
};
