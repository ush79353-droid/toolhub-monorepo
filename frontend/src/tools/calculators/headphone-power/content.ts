import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'impedance', label: 'What is headphone impedance?' },
  { id: 'sensitivity', label: 'What is headphone sensitivity?' },
  {
    id: 'how-much-power',
    label: 'How much power do your headphones need?',
  },
  { id: 'how-to-use', label: 'How to use this headphone power calculator' },
  { id: 'hp-faq', label: 'Frequently Asked Questions' },
];

export const HP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I make my headphones louder?',
    answer:
      'Raise the source volume within safe limits, or use a source/amp that can deliver enough voltage and power into your headphone impedance given its sensitivity. Louder is not always safer—protect hearing.',
  },
  {
    question: 'Can I use 250-ohm headphones without an amp?',
    answer:
      'It depends on sensitivity and how much voltage your phone/DAC/amp can output into that load. High impedance alone does not mean you always need a dedicated amp.',
  },
  {
    question: 'How much power do the Beyerdynamic DT 990 Pro need?',
    answer:
      'It depends on the specific impedance variant, published sensitivity, your target SPL, and headroom. Enter those specs here rather than assuming one universal wattage.',
  },
  {
    question: 'How do I know if I need a headphone amplifier?',
    answer:
      'Compare required voltage/power (from impedance, sensitivity, and target loudness) with what your source can deliver. If available power or voltage falls short—especially with headroom—an amp may help.',
  },
  {
    question: 'What does dB SPL / 1 mW mean?',
    answer:
      'It is the sound pressure level produced when 1 milliwatt is delivered into the headphones. Higher values mean less power is needed for the same loudness.',
  },
  {
    question: 'What does dB SPL / 1 V mean?',
    answer:
      'It is the SPL produced with 1 volt RMS across the headphones. You can convert between mW and V conventions when impedance is known.',
  },
  {
    question: 'Why do I need impedance to convert sensitivity types?',
    answer:
      'Power and voltage are related by P = V²/R. Converting dB SPL/1 mW ↔ dB SPL/1 V uses 10·log10(1000/R).',
  },
  {
    question: 'What is damping factor for headphones?',
    answer:
      'DF = R_headphone / R_amp_out. Higher DF (lower output impedance) usually means more predictable frequency response into the load—not an absolute quality score.',
  },
  {
    question: 'Does 3 dB headroom double the power?',
    answer:
      'Approximately yes: each +3 dB of level needs about twice the electrical power into a fixed load.',
  },
  {
    question: 'Is amplifier wattage the only thing that matters?',
    answer:
      'No. Voltage and current capability into your impedance, noise, output impedance, and distortion also matter. This tool focuses on power/voltage/current estimates.',
  },
  {
    question: 'Can I enter both amp voltage and current?',
    answer:
      'Yes. When multiple amp figures are given, the calculator uses the limiting (lowest) available power into your headphone impedance.',
  },
  {
    question: 'Why is required current shown in mA?',
    answer:
      'Headphone currents are often milliamps. Convert: mA = 1000 × (V_RMS / R).',
  },
  {
    question: 'What listening level should I use?',
    answer:
      'Many people listen around 70–85 dB SPL; peaks can be higher. Choose a target that matches your use case and stay mindful of hearing safety.',
  },
  {
    question: 'Does high impedance always need more power?',
    answer:
      'Not necessarily. Sensitivity and the voltage your source can supply often dominate. A sensitive high-Z headphone may still play loudly from modest sources.',
  },
  {
    question: 'Are phone headphone jacks powerful enough?',
    answer:
      'Some are fine for efficient IEMs; many struggle with demanding full-size cans. Check required voltage against your device’s published output when available.',
  },
  {
    question: 'What units does the power result use?',
    answer:
      'Internal math uses milliwatts. Large values may display as watts for readability.',
  },
  {
    question: 'Is peak power the same as average power?',
    answer:
      'No. Headroom approximates extra power for peaks. Program material crest factor varies; this is an engineering estimate, not a guarantee.',
  },
  {
    question: 'Can sensitivity be wrong on a datasheet?',
    answer:
      'Measurement methods differ (1 mW vs 1 V, coupler, frequency). Prefer manufacturer data and the matching convention in the calculator.',
  },
  {
    question: 'What if amp output impedance is zero?',
    answer:
      'Damping factor is treated as effectively infinite—an ideal voltage source approximation.',
  },
  {
    question: 'Does this calculator recommend specific amps?',
    answer:
      'No. It estimates electrical requirements and optional sufficiency against the numbers you enter.',
  },
  {
    question: 'How accurate is P = V²/R here?',
    answer:
      'It assumes a resistive load at the frequency of interest. Real headphones are complex impedances that vary with frequency.',
  },
  {
    question: 'Why separate listening power and headroom power?',
    answer:
      'Steady listening level and short peaks have different power demands. Headroom scales the listening power by 10^(H/10).',
  },
  {
    question: 'Can I use this for speakers?',
    answer:
      'The formulas are general electrical relations, but this UI and guidance target headphones/IEMs, not loudspeaker systems.',
  },
  {
    question: 'What happens if I leave amp fields blank?',
    answer:
      'You still get required power, voltage, and current. Amplifier sufficiency appears only when you provide power, voltage, and/or current.',
  },
  {
    question: 'Is more amplifier power always better?',
    answer:
      'Excess unused power is not automatically better; gain structure, noise, and listening levels matter more than a huge unused wattage rating.',
  },
  {
    question: 'How do I share results?',
    answer:
      'Use Share result to copy a text summary with impedance, sensitivity, loudness, required drive, and optional amp comparison.',
  },
  {
    question: 'What does Reload do?',
    answer:
      'Reload recalculates from the current field values without clearing them.',
  },
  {
    question: 'What does Clear All Changes do?',
    answer:
      'It clears inputs to empty fields so you can start a new estimate from scratch.',
  },
  {
    question: 'Why might voltage sensitivity and mW sensitivity disagree?',
    answer:
      'If both published figures exist, they should match via the impedance conversion within rounding. Large mismatches suggest mixed measurement conditions.',
  },
  {
    question: 'Is this medical or product-safety advice?',
    answer:
      'No. It is an educational engineering helper. Follow safe listening practices and manufacturer guidance.',
  },
];
