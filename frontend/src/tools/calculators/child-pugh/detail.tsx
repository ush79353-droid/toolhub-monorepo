import type { ToolPageDetail } from '@/tools/page-detail';
import { ChildPughGuideArticle } from './ChildPughGuideArticle';
import { CHILD_PUGH_FAQS, CHILD_PUGH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the modified Child–Pugh class from bilirubin, albumin, INR, ascites, and encephalopathy. Educational severity class — not a diagnosis.',
  asideAriaLabel: 'Interactive Child-Pugh Calculator',
  tocItems: CHILD_PUGH_TOC_ITEMS,
  GuideArticle: ChildPughGuideArticle,
  faqs: CHILD_PUGH_FAQS,
  countryRules: null,
};
