import type { ToolPageDetail } from '@/tools/page-detail';
import { AmdahlsLawGuideArticle } from './AmdahlsLawGuideArticle';
import { AL_FAQS, AL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    "Estimate theoretical program speedup when a parallelizable fraction of the work runs on multiple processors—Amdahl's law with time reduction, performance improvement, and optional sequential optimization.",
  asideAriaLabel: "Interactive Amdahl's Law Calculator",
  tocItems: AL_TOC_ITEMS,
  GuideArticle: AmdahlsLawGuideArticle,
  faqs: AL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

