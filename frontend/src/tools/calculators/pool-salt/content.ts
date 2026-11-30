import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POOL_SALT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Pool Salt Calculator?' },
  { id: 'how-much', label: 'How Much Salt Do I Need for My Pool?' },
  { id: 'what-salt', label: 'What Is Pool Salt?' },
  { id: 'concentration', label: 'What Is Salt Concentration?' },
  { id: 'ppm', label: 'Understanding Parts Per Million (ppm)' },
  { id: 'how-calc', label: 'How to Calculate Pool Salt Requirements' },
  { id: 'formula', label: 'Pool Salt Calculation Formula' },
  { id: 'measure', label: "How to Measure Your Pool's Salt Level" },
  { id: 'volume', label: 'How to Determine Pool Volume' },
  { id: 'how-much-in', label: 'How Much Salt Should Be in a Saltwater Pool?' },
  { id: 'why', label: 'Why Salt Levels Matter' },
  { id: 'chlorinator', label: 'Saltwater Chlorinator Operating Ranges' },
  { id: 'how-add', label: 'How to Add Salt to a Swimming Pool' },
  { id: 'dissolve', label: 'How Long Does Pool Salt Take to Dissolve?' },
  { id: 'too-low', label: 'What Happens if Pool Salt Is Too Low?' },
  { id: 'too-high', label: 'What Happens if Pool Salt Is Too High?' },
  { id: 'reduce', label: 'How to Reduce Pool Salt Concentration' },
  { id: 'rain', label: 'How Rainfall Affects Salt Levels' },
  { id: 'replacement', label: 'How Water Replacement Changes Salinity' },
  { id: 'bags', label: 'Pool Salt Bags and Purchasing Estimates' },
  { id: 'examples', label: 'Pool Salt Calculator Examples' },
  { id: 'how-to-use', label: 'How to Use the Pool Salt Calculator' },
  { id: 'mistakes', label: 'Common Pool Salt Calculation Mistakes' },
  { id: 'tips', label: 'Pool Salt Maintenance Tips' },
  { id: 'pro', label: 'When to Consult a Pool Professional' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ps-faq', label: 'Frequently Asked Questions' },
];

export const POOL_SALT_FAQS: readonly FAQItem[] = [
  {
    question: 'How much salt do I need for my pool?',
    answer:
      'Salt (kg) ≈ volume (L) × (target ppm − current ppm) / 1,000,000 when target is higher. Example: 10,000 L from 1,000 to 3,200 ppm needs 22 kg.',
  },
  {
    question: 'How much salt should be in a saltwater pool?',
    answer:
      'Follow your chlorinator’s manual. Many systems operate near a few thousand ppm, but the manufacturer range overrides generic examples like 3,200 ppm.',
  },
  {
    question: 'How many bags of salt do I need for a 10,000-gallon pool?',
    answer:
      'Convert gallons to liters first (US gal × 3.785411784). From 0 to 3,200 ppm in 10,000 US gal needs about 121 kg of salt—then divide by your bag size.',
  },
  {
    question: 'How much salt do I need for a 15,000-gallon pool?',
    answer:
      'Use the same formula after converting volume to liters. Larger volume scales salt mass proportionally for the same ppm rise.',
  },
  {
    question: 'How much salt raises pool salinity by 100 ppm?',
    answer:
      'About 0.1 kg per 1,000 L (or 100 g per m³) under the dilute-water approximation.',
  },
  {
    question: 'How much salt raises pool salinity by 500 ppm?',
    answer:
      'About 0.5 kg per 1,000 L. For 10,000 L that is roughly 5 kg.',
  },
  {
    question: 'What is the ideal salt level for a pool?',
    answer:
      'There is no universal ideal—use the chlorinator’s specified band and confirm with a reliable test kit or meter.',
  },
  {
    question: 'Is 3200 ppm a good salt concentration?',
    answer:
      'It is a common example target, not a certified setpoint for every system. Check your equipment documentation.',
  },
  {
    question: 'What happens if salt concentration is too high?',
    answer:
      'Chlorinators may fault, corrosion risk can rise, and water taste/feel may change. Do not add more salt; dilution may be required.',
  },
  {
    question: 'What happens if salt concentration is too low?',
    answer:
      'Salt chlorine generators may underproduce chlorine. Confirm levels before adding salt and maintain overall water balance.',
  },
  {
    question: 'Can I add too much salt to a swimming pool?',
    answer:
      'Yes. Overshooting is common if bags are dumped without retesting. Add gradually and measure again.',
  },
  {
    question: 'How do I lower salt levels?',
    answer:
      'Partial drain and refill with lower-salinity water under local rules. There is no practical “salt remover” chemical for pools.',
  },
  {
    question: 'Can rain lower pool salt concentration?',
    answer:
      'Rain can dilute salinity if it raises water level and you later remove overflow. Effects vary with rainfall and evaporation.',
  },
  {
    question: 'How often should pool salt be tested?',
    answer:
      'Many owners test weekly or after heavy rain/water replacement. Follow your chlorinator and local service guidance.',
  },
  {
    question: 'What type of salt should I use?',
    answer:
      'Use pool-grade salt meeting your manufacturer’s purity guidance. Avoid rock salt with anti-caking agents that can cloud water.',
  },
  {
    question: 'How long does it take for salt to dissolve?',
    answer:
      'Often several hours to a day with circulation. Brush undissolved piles and keep the pump running as directed.',
  },
  {
    question: 'Can I swim immediately after adding salt?',
    answer:
      'Usually wait until salt is dissolved and water chemistry (especially chlorine/pH) is verified. Follow product and local guidance.',
  },
  {
    question: 'How do I calculate my pool volume?',
    answer:
      'Rectangular: L×W×D. Circular: πr²D. Oval: π×(L/2)×(W/2)×D. Convert cubic meters to liters by ×1,000.',
  },
  {
    question: 'How many kilograms are in a pool salt bag?',
    answer:
      'Common sizes include 10 kg, 20 kg, 25 kg, and 40–50 lb bags. Check the label on the bag you buy.',
  },
  {
    question: 'Does pool salt evaporate?',
    answer:
      'Salt itself does not evaporate with water. Levels mainly change with dilution, splash-out, backwashing, and water replacement.',
  },
];
