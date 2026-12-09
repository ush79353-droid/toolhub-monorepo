import type { ToolPageDetail } from '@/tools/page-detail';
import { FermatsLittleTheoremGuideArticle } from './FermatsLittleTheoremGuideArticle';
import { FLT_FAQS, FLT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Check a^(p−1) ≡ 1 (mod p) for prime p — with BigInt modular exponentiation, gcd checks, and steps.',
  asideAriaLabel: "Interactive Fermat's Little Theorem Calculator",
  tocItems: FLT_TOC_ITEMS,
  GuideArticle: FermatsLittleTheoremGuideArticle,
  faqs: FLT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
