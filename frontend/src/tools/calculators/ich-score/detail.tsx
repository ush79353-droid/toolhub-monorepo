import type { ToolPageDetail } from '@/tools/page-detail';
import { IchScoreGuideArticle } from './IchScoreGuideArticle';
import { ICH_FAQS, ICH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Hemphill ICH Score (0–6) for intracerebral hemorrhage severity — educational grading only.',
  asideAriaLabel: 'Interactive ICH Score Calculator',
  tocItems: ICH_TOC_ITEMS,
  GuideArticle: IchScoreGuideArticle,
  faqs: ICH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

