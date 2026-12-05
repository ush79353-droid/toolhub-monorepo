import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VAMPIRE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'vampire-what', label: 'What is vampirism?' },
  {
    id: 'vampire-how',
    label: 'How to use the vampire apocalypse calculator?',
  },
  {
    id: 'vampire-lotka',
    label: 'Predator-prey model: Lotka–Volterra equations',
  },
  {
    id: 'vampire-bloodsuckers',
    label: 'Bloodsuckers — are vampires among us?',
  },
  { id: 'vampire-faq', label: 'FAQs' },
];

export const VAMPIRE_FAQS: readonly FAQItem[] = [
  {
    question: 'What happens if vampires outnumber humans?',
    answer:
      'In the model, when V ≥ H a “crossover” is recorded. After that, recruitment term bHV still depends on remaining humans, so vampires often crash once hosts become scarce—unless parameters keep a residual human pool. Curves come from the simulation, not a forced ending.',
  },
  {
    question: 'How does the vampire apocalypse calculator work?',
    answer:
      'You pick a scenario (or custom rates). The engine integrates Lotka–Volterra–inspired ODEs with fourth-order Runge–Kutta (RK4), clamps populations at zero, then reports statistics, charts, and optional crossover year.',
  },
  {
    question: 'Can I create my own vampire apocalypse scenario?',
    answer:
      'Yes. Choose Custom Scenario or edit any field—editing switches the scenario to Custom while preserving your values. Adjust populations, growth %, conversion %, interaction a, mortality %, duration, and optional carrying capacity K.',
  },
  {
    question: 'What is the Lotka–Volterra model?',
    answer:
      'A classic predator–prey ODE system: prey grow and are reduced by encounters; predators grow from encounters and die at a fixed rate. Here humans play prey and vampires play predators. It is a mathematical toy, not a biological forecast.',
  },
  {
    question: 'How long does a vampire apocalypse take?',
    answer:
      'It depends entirely on the rates and duration you choose. Outbreak presets may collapse humans in a few years; slow-expansion presets stretch over decades. The calculator only estimates within its assumptions.',
  },
  {
    question: 'Can humans become extinct in the simulation?',
    answer:
      'Yes—if losses outpace growth, H can fall to zero (clamped). That outcome is fictional and parameter-dependent. Treat extinction-like endings as story exploration, not prediction.',
  },
  {
    question: 'Are vampires real?',
    answer:
      'Vampires are figures of folklore, mythology, and fiction. Some real animals feed on blood (vampire bats, leeches, mosquitoes), but they are ordinary organisms—not undead humans.',
  },
  {
    question: 'Can the simulation predict a real apocalypse?',
    answer:
      'No. This tool is entertainment and education about population models. It cannot forecast real-world outbreaks, disasters, or supernatural events.',
  },
];
