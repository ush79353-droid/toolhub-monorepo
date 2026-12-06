import type { ToolPageDetail } from '@/tools/page-detail';
import { MaddreyGuideArticle } from './MaddreyGuideArticle';
import { MADDREY_FAQS, MADDREY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the modified Maddrey discriminant function from prothrombin time and bilirubin. Educational prognosis index for alcohol-associated hepatitis context — not a diagnosis or treatment plan.',
  asideAriaLabel: "Interactive Maddrey's Discriminant Function Calculator",
  tocItems: MADDREY_TOC_ITEMS,
  GuideArticle: MaddreyGuideArticle,
  faqs: MADDREY_FAQS,
  countryRules: null,
};
