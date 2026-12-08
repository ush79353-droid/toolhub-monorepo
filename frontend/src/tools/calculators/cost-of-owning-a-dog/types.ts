export type DogSize = 'small' | 'medium' | 'large';

export interface CostOfOwningADogInput {
  size: DogSize;
  vaccination: string;
  dentalCare: string;
  fleaControl: string;
  heartworm: string;
  wellness: string;
  neutering: string;
  treats: string;
  kibble: string;
  groomingService: string;
  groomingVisits: string;
  crate: string;
  bedding: string;
  groomingEquipment: string;
  leash: string;
  bowls: string;
  toys: string;
}

export interface CostOfOwningADogResult {
  medicalTotal: number;
  foodTotal: number;
  groomingTotal: number;
  equipmentTotal: number;
  grandTotal: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CostOfOwningADogFieldErrors = Partial<
  Record<keyof CostOfOwningADogInput | 'form', string>
>;

/** Omni imperial-locale example amounts (PKR denomination on our page). */
export const SIZE_DEFAULTS = {
  small: { kibble: '240', groomingService: '30', bedding: '40', crate: '60' },
  medium: { kibble: '480', groomingService: '50', bedding: '70', crate: '100' },
  large: { kibble: '720', groomingService: '70', bedding: '120', crate: '120' },
} as const;

const SHARED_DEFAULTS = {
  vaccination: '87.5',
  dentalCare: '500',
  fleaControl: '60',
  heartworm: '144',
  wellness: '50',
  neutering: '300',
  treats: '100',
  groomingVisits: '4',
  groomingEquipment: '30',
  leash: '50',
  bowls: '10',
  toys: '25',
} as const;

export function defaultsForSize(size: DogSize): CostOfOwningADogInput {
  return {
    size,
    ...SHARED_DEFAULTS,
    ...SIZE_DEFAULTS[size],
  };
}

export function createDefaultInput(): CostOfOwningADogInput {
  return defaultsForSize('medium');
}

export function createEmptyInput(): CostOfOwningADogInput {
  return {
    size: 'medium',
    vaccination: '',
    dentalCare: '',
    fleaControl: '',
    heartworm: '',
    wellness: '',
    neutering: '',
    treats: '',
    kibble: '',
    groomingService: '',
    groomingVisits: '',
    crate: '',
    bedding: '',
    groomingEquipment: '',
    leash: '',
    bowls: '',
    toys: '',
  };
}
