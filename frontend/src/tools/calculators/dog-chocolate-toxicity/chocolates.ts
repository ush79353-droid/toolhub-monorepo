export type DogChocolateTypeId =
  | 'white'
  | 'milk'
  | 'dark_sweet'
  | 'cocoa_60'
  | 'cocoa_72'
  | 'cocoa_86'
  | 'syrup'
  | 'milkshake'
  | 'pudding'
  | 'cake'
  | 'candies_sweet'
  | 'candies_semi'
  | 'candies_dark'
  | 'chips_semi'
  | 'baking'
  | 'cocoa_powder'
  | 'instant_cocoa'
  | 'cocoa_beans'
  | 'cocoa_hulls'
  | 'ice_cream'
  | 'coffee';

export interface DogChocolateType {
  id: DogChocolateTypeId;
  label: string;
  /** Omni methylxanthines mg per gram. */
  methylxanthinesMgPerG: number;
}

/** Omni dog-chocolate-toxicity chocolate dataset (mg/g). */
export const DOG_CHOCOLATE_TYPES: readonly DogChocolateType[] = [
  { id: 'white', label: 'White chocolate', methylxanthinesMgPerG: 0.03882 },
  { id: 'milk', label: 'Milk chocolate', methylxanthinesMgPerG: 2.26 },
  { id: 'dark_sweet', label: 'Dark-sweet chocolate', methylxanthinesMgPerG: 5.295 },
  { id: 'cocoa_60', label: '60% cocoa', methylxanthinesMgPerG: 8.47 },
  { id: 'cocoa_72', label: '72% cocoa', methylxanthinesMgPerG: 10.15 },
  { id: 'cocoa_86', label: '86% cocoa', methylxanthinesMgPerG: 12.13 },
  { id: 'syrup', label: 'Syrup', methylxanthinesMgPerG: 4.13 },
  { id: 'milkshake', label: 'Dairy milkshake', methylxanthinesMgPerG: 8.37 },
  { id: 'pudding', label: 'Chocolate pudding', methylxanthinesMgPerG: 5.98 },
  { id: 'cake', label: 'Chocolate cake', methylxanthinesMgPerG: 4.3 },
  { id: 'candies_sweet', label: 'Candies, sweet chocolate', methylxanthinesMgPerG: 4.92 },
  { id: 'candies_semi', label: 'Candies, semi-sweet', methylxanthinesMgPerG: 5.48 },
  { id: 'candies_dark', label: 'Candies, dark', methylxanthinesMgPerG: 5.85 },
  { id: 'chips_semi', label: 'Semi-sweet choco chips', methylxanthinesMgPerG: 5.65 },
  { id: 'baking', label: 'Unsweetened (baking)', methylxanthinesMgPerG: 15.52 },
  { id: 'cocoa_powder', label: 'Dry cocoa powder', methylxanthinesMgPerG: 28.46 },
  { id: 'instant_cocoa', label: 'Instant cocoa powder', methylxanthinesMgPerG: 5.33 },
  { id: 'cocoa_beans', label: 'Cocoa beans', methylxanthinesMgPerG: 21.16 },
  { id: 'cocoa_hulls', label: 'Cocoa bean hulls, mulch', methylxanthinesMgPerG: 8.99 },
  { id: 'ice_cream', label: 'Ice creams', methylxanthinesMgPerG: 0.65 },
  { id: 'coffee', label: 'Coffee beans/grounds', methylxanthinesMgPerG: 21.16 },
] as const;

export function getDogChocolateType(id: DogChocolateTypeId): DogChocolateType {
  const found = DOG_CHOCOLATE_TYPES.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown chocolate type: ${id}`);
  return found;
}
