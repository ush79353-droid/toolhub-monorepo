import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'ci-use',
    label: "How to use Omega's Cable Impedance Calculator",
  },
  {
    id: 'ci-def',
    label: 'Impedance definition: What is impedance?',
  },
  {
    id: 'ci-formula',
    label: 'Impedance formula: How to calculate impedance?',
  },
  { id: 'ci-faq', label: 'FAQs' },
];

export const CI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is cable impedance?',
    answer:
      'Characteristic impedance Z₀ is the voltage-to-current ratio of a traveling wave on a transmission line. It depends on geometry and dielectric—not the same as DC resistance of the conductors.',
  },
  {
    question: 'What is the standard impedance of a coaxial cable?',
    answer:
      'Common commercial coax is often designed near 50 Ω (RF/data) or 75 Ω (video). Exact Z₀ still follows geometry and εr; nameplate values are targets, not guarantees for every length.',
  },
  {
    question: 'How do I calculate coaxial cable impedance?',
    answer:
      'For an ideal homogeneous coax: Z₀ = (60/√εr) ln(D/d), with D the shield inner diameter and d the center conductor diameter (same units). Example: d=1 mm, D=5 mm, εr=2.25 → ≈64.38 Ω.',
  },
  {
    question:
      'What is the difference between coaxial and twisted-pair cable impedance?',
    answer:
      'Coax uses a concentric shield and the ln(D/d) model. Twisted pair uses two conductors; this calculator’s idealized differential model uses (120/√εr) acosh(s/d). Real UTP also depends on twist, jacket, and frequency.',
  },
  {
    question: 'Does dielectric permittivity affect cable impedance?',
    answer:
      'Yes. In these models Z₀ scales as 1/√εr. Higher εr lowers characteristic impedance and slows propagation (higher delay).',
  },
  {
    question: 'Why is impedance matching important?',
    answer:
      'Mismatches reflect energy back toward the source, causing standing waves, distortion, and power loss. Matching Z₀ to source and load improves delivery of the forward wave.',
  },
  {
    question: 'Can I calculate cable capacitance and inductance?',
    answer:
      'Yes. For coax, C′ = 2πε₀εr/ln(D/d) and L′ = (μ₀/2π)ln(D/d). This tool reports C′ in pF/m and L′ in μH/m. Twisted-pair C′/L′ are derived from Z₀ and vp for the idealized model.',
  },
  {
    question: 'What does propagation delay mean?',
    answer:
      'Delay per meter is √εr/c for a nonmagnetic homogeneous dielectric. Multiply by length for total delay. Velocity vp = c/√εr.',
  },
];
