import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HELIUM_BALLOONS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Helium Balloons Calculator?' },
  { id: 'why-float', label: 'Why Do Helium Balloons Float?' },
  { id: 'buoyancy', label: 'What Is Buoyancy?' },
  { id: 'archimedes', label: "How Does Archimedes' Principle Work?" },
  { id: 'density', label: 'Helium vs Air Density' },
  { id: 'how-much', label: 'How Much Weight Can a Helium Balloon Lift?' },
  { id: 'lift-1kg', label: 'How Many Helium Balloons Are Needed to Lift 1 kg?' },
  { id: 'lift-person', label: 'How Many Balloons Would It Take to Lift a Person?' },
  { id: 'volume', label: 'How to Calculate Balloon Volume' },
  { id: 'sphere-formula', label: 'Spherical Balloon Volume Formula' },
  { id: 'diameter', label: 'How Balloon Diameter Affects Lifting Capacity' },
  { id: 'envelope', label: 'How Balloon Weight Affects Net Lift' },
  { id: 'gross-net', label: 'What Is Gross Lift vs Net Lift?' },
  { id: 'gases', label: 'Helium vs Hydrogen vs Other Gases' },
  { id: 'not-float', label: 'Why Some Helium Balloons Do Not Float' },
  { id: 'temperature', label: 'How Temperature Affects Helium Balloons' },
  { id: 'pressure', label: 'How Atmospheric Pressure Affects Lift' },
  { id: 'altitude', label: 'How Balloon Altitude May Be Estimated' },
  { id: 'applications', label: 'Real-World Balloon Applications' },
  { id: 'limitations', label: 'Limitations and Safety Considerations' },
  { id: 'hb-faq', label: 'Frequently Asked Questions' },
];

export const HELIUM_BALLOONS_FAQS: readonly FAQItem[] = [
  {
    question: 'Why do helium balloons float?',
    answer:
      'Helium is less dense than surrounding air, so the upward buoyant force on the displaced air can exceed the weight of the helium plus the balloon materials.',
  },
  {
    question: 'How much weight can one helium balloon lift?',
    answer:
      'It depends on volume, gas and air densities, and envelope/attachment mass. A 1 m diameter helium sphere with a 50 g envelope nets roughly half a kilogram under sea-level reference densities.',
  },
  {
    question: 'How many helium balloons lift 1 kg?',
    answer:
      'Divide 1 kg by the net lift per balloon and round up. With ~10 g net lift each, you need 100 balloons to balance 1 kg (more if you want ascent margin).',
  },
  {
    question: 'How many balloons would lift a person?',
    answer:
      'Thousands of typical party balloons, or far fewer very large balloons. Person-lifting arrangements are hazardous and outside this tool’s educational scope.',
  },
  {
    question: 'How many balloons lift 100 grams?',
    answer:
      'Ceil(0.1 kg / net_lift_per_balloon). An 11-inch helium balloon with a few grams of latex and ribbon often has only a few grams of net lift.',
  },
  {
    question: 'How much helium is in an 11-inch balloon?',
    answer:
      'An idealized 11-inch sphere is about 0.0115 m³ (≈11.5 L). Real balloons may be under- or over-filled relative to the printed size.',
  },
  {
    question: 'How much helium is in a 12-inch balloon?',
    answer:
      'Ideal sphere volume ≈ 0.0148 m³ (≈14.8 L). Treat party-size labels as nominal, not lab-calibrated.',
  },
  {
    question: 'How much helium is in a 36-inch balloon?',
    answer:
      'Ideal sphere volume ≈ 0.399 m³ (≈399 L). Envelope mass is much larger than a party balloon and must be subtracted for net lift.',
  },
  {
    question: 'What is the density of helium?',
    answer:
      'This calculator’s reference is about 0.169 kg/m³ near 15 °C and 101.325 kPa. Density changes with temperature and pressure.',
  },
  {
    question: 'What is the density of air?',
    answer:
      'Reference dry air here is 1.225 kg/m³ at the same conditions. Moist air and altitude change the value.',
  },
  {
    question: 'Does helium weigh anything?',
    answer:
      'Yes. Helium has mass; it just weighs less than the same volume of air, which is what creates buoyancy.',
  },
  {
    question: 'Why does balloon size affect lift?',
    answer:
      'Volume grows with the cube of diameter for a sphere, so lift rises quickly with size—until envelope mass and fill limits intervene.',
  },
  {
    question: 'What happens if a balloon is underinflated?',
    answer:
      'Smaller volume means less displaced air and less gross lift. Net lift can fall to zero or negative.',
  },
  {
    question: 'What happens if the balloon is too heavy?',
    answer:
      'If envelope plus attachments exceed gross lift, the balloon cannot carry extra payload.',
  },
  {
    question: 'Can hydrogen lift more than helium?',
    answer:
      'Yes under equal volume—hydrogen is lighter—but it is flammable and not recommended for casual balloon use.',
  },
  {
    question: 'Why is hydrogen dangerous?',
    answer:
      'Hydrogen–air mixtures can ignite. Historical airship and hobby accidents make it unsuitable for party balloons.',
  },
  {
    question: 'How high can a helium balloon fly?',
    answer:
      'Altitude depends on expansion, burst diameter, temperature, and atmospheric density profiles. This tool does not invent a ceiling from sea-level densities alone.',
  },
  {
    question: 'Why do helium balloons expand at altitude?',
    answer:
      'Outside pressure falls faster than the sealed gas can equalize, so the envelope stretches until equilibrium or burst.',
  },
  {
    question: 'Does cold weather affect helium balloons?',
    answer:
      'Colder gas contracts (lower volume/pressure), often reducing lift outdoors until the balloon warms.',
  },
  {
    question: 'Does atmospheric pressure affect buoyancy?',
    answer:
      'Yes. Both air and lifting-gas densities scale with pressure and temperature; advanced mode can approximate that with ideal-gas scaling.',
  },
  {
    question: 'What is net lift?',
    answer:
      'Gross lifting mass minus envelope and attachment mass—the leftover payload capacity per balloon.',
  },
  {
    question: 'What is gross buoyant force?',
    answer:
      'The upward force from displaced air: F_b = ρ_air · V · g. Gross lift mass is (ρ_air − ρ_gas)·V before subtracting materials.',
  },
  {
    question: 'How do I calculate helium balloon volume?',
    answer:
      'Sphere: V = πd³/6. Ellipsoid: V = 4/3·π·a·b·c. Or enter a measured custom volume.',
  },
  {
    question: 'How do I calculate balloon lifting capacity?',
    answer:
      'Compute volume, then net lift = (ρ_air − ρ_gas)·V − m_balloon − m_attachments. Count balloons with ceil(payload / usable_lift).',
  },
  {
    question: 'Can helium balloons safely lift a person?',
    answer:
      'No prediction from this educational calculator makes person-lifting safe. Fall, aviation, entanglement, and environmental risks can be severe—do not attempt.',
  },
];
