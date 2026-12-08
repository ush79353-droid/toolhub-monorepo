export interface GrainCommodity {
  id: string;
  name: string;
  kgPerBu: number;
}

/** Omni Commodities dataset (kg per bushel).
 * https://www.omnicalculator.com/biology/grain-conversion
 */
export const GRAIN_COMMODITIES: readonly GrainCommodity[] = [
  { id: '-Bo7QdikwQ1L3Hu32Cc5b', name: "Alfalfa seed", kgPerBu: 27.2 },
  { id: 'LCARt2j5o0I9Jr6xbOgws', name: "Barley", kgPerBu: 21.8 },
  { id: 'vKCqRL-yDNoRhhxK12OKi', name: "Beans, Lima (dry)", kgPerBu: 25.4 },
  { id: 'T0NX-OkSkBc9wAE1ybHtW', name: "Beans, Other (dry)", kgPerBu: 27.2 },
  { id: 'ci7UVUMku4XQkJ0NZYkSs', name: "Bluegrass seed", kgPerBu: 10 },
  { id: '5hAA3jHotnBOgbAh_LyqQ', name: "Broomcorn seed", kgPerBu: 21.3 },
  { id: 'sl36gzcvc48J98ihHOpgh', name: "Buckwheat", kgPerBu: 21.8 },
  { id: 'unUPW6wFsLnSkKGVlgOcJ', name: "Castor beans", kgPerBu: 18.6 },
  { id: 'Rd4KSD2jp9V4YrWOedoL-', name: "Clover seed", kgPerBu: 27.2 },
  { id: 'HLuioBrpXSL3iTZADp3tl', name: "Corn, Ear (husked)", kgPerBu: 31.8 },
  { id: 'mNUZfOFariw0MYTy9sjd0', name: "Corn, Shelled", kgPerBu: 25.4 },
  { id: 'U1mHAS8PVI-jicVgR2OBB', name: "Corn Meal", kgPerBu: 22.7 },
  { id: 'BWx_ojQl_XpGSEdhR8xrC', name: "Cottonseed", kgPerBu: 14.5 },
  { id: 'OHyQHkhgYZIm45nsoyyEs', name: "Cowpeas", kgPerBu: 27.2 },
  { id: 'CdoPOOqKHNEP9rwhiFu1v', name: "Flaxseed", kgPerBu: 25.4 },
  { id: 'Bn8P8C3GUFhiH39GWxJLH', name: "Hempseed", kgPerBu: 20 },
  { id: 'WvdoLiVStMYftXUESTSOG', name: "Hickory nuts", kgPerBu: 22.7 },
  { id: 'ebgrz7ZwUFWBUE_Fb6RWJ', name: "Hungarian millet seed", kgPerBu: 22.2 },
  { id: 'MPcY1M1ri1ZtBU0H4urak', name: "Kapok seed", kgPerBu: 17 },
  { id: 'QQC8JcFGvel8m3bf2Erj_', name: "Lentils", kgPerBu: 27.2 },
  { id: '_QFTHJnJAqzgyK5lug9qC', name: "Malt", kgPerBu: 15.4 },
  { id: '1-snjGtMF-lgY75sMNHtr', name: "Meadow fescue seed", kgPerBu: 10.9 },
  { id: 'wihfbIyQJE1BPeBMGOv70', name: "Millet", kgPerBu: 22.2 },
  { id: 'nWKKfDXbfklfn1uvqmWfZ', name: "Mustard seed", kgPerBu: 26.7 },
  { id: '4Y26XVUG-I8m2RUU4tDPH', name: "Oats", kgPerBu: 14.5 },
  { id: 'TtkmrZXpGALwJPA0jB7Ax', name: "Onion sets", kgPerBu: 13.6 },
  { id: 'Jxa_GsoT-kVoEBAku311T', name: "Orchardgrass seed", kgPerBu: 6.4 },
  { id: 'PUDKJDNso8D25li0RN-E2', name: "Parsnips", kgPerBu: 22.7 },
  { id: 'VTHLE0nMrGg8qHdStNwOd', name: "Peanuts, unshelled, Virginia type", kgPerBu: 7.7 },
  { id: '0aRSqh1AsDephOD2NimOK', name: "Peanuts, unshelled, Runners, southeastern", kgPerBu: 9.5 },
  { id: 'rz9RNmPvilOGtSjBGrRV9', name: "Peanuts, unshelled, Spanish", kgPerBu: 11.3 },
  { id: 'DFjLKHVY5eRZXoAkr44MU', name: "Peas, green, unshelled", kgPerBu: 13.1 },
  { id: '1m99vKAXBua_exoayNMW7', name: "Peas, green, dry", kgPerBu: 27.2 },
  { id: 'J45IDTL1StQIU7uVeWh-E', name: "Perilla seed", kgPerBu: 17.4 },
  { id: 'TzkKILm5ANCdLq9mNue8D', name: "Popcorn, on ear", kgPerBu: 31.8 },
  { id: 'A1Uvu1sM9-ecOraFVaOuG', name: "Popcorn, shelled", kgPerBu: 25.4 },
  { id: 'yiDGUZ6npzr97lm5diq_E', name: "Poppy seed", kgPerBu: 20.9 },
  { id: 'hah0qVSiAHL8RFmYLUhaB', name: "Rapeseed", kgPerBu: 25 },
  { id: '9bHYNLSduKhrFZjqzt3qY', name: "Redtop seed", kgPerBu: 25 },
  { id: 'HIMT5-RPKjjdftAybs1qW', name: "Rice", kgPerBu: 20.4 },
  { id: 't2aW9tR9pd7_bN6u_reQf', name: "Rye", kgPerBu: 25.4 },
  { id: 'Xt4Uj2qddgJiog615uwxe', name: "Sesame seed", kgPerBu: 20.9 },
  { id: 'GBbS5NmDMwzvhrFn0wRU_', name: "Sorgo seed", kgPerBu: 22.7 },
  { id: 'a2jbIb-dqbYxzkSeGzfkV', name: "Sorghum grain", kgPerBu: 25.4 },
  { id: 'q1JKhxOaGLoGE8hQiHbj0', name: "Soybeans", kgPerBu: 27.2 },
  { id: 'JSfSV_70PoOSvg1082Lrs', name: "Spelt", kgPerBu: 18.1 },
  { id: 'M5IIdKAFlC2qbHZHlguuf', name: "Spinach", kgPerBu: 11.3 },
  { id: 'VGanpiYhxXDoLZ08r51fF', name: "Sudangrass seed", kgPerBu: 18.1 },
  { id: 'EJe9i-Z51bofyoq5YeqRB', name: "Sunflower seed", kgPerBu: 12.7 },
  { id: '9pR8Jpb-Rd_3gEQHYXml7', name: "Timothy seed", kgPerBu: 20.4 },
  { id: '5b1s-2qHd1SCkQxL4CNww', name: "Velvetbeans (hulled)", kgPerBu: 27.2 },
  { id: 'L8t0eIjih_I_V5weh5hck', name: "Vetch", kgPerBu: 27.2 },
  { id: '8aAxBMDxIaop1eDINyGtI', name: "Wheat", kgPerBu: 27.2 },
];

export const DEFAULT_COMMODITY_ID = 'HLuioBrpXSL3iTZADp3tl';

export function commodityById(id: string): GrainCommodity | undefined {
  return GRAIN_COMMODITIES.find((c) => c.id === id);
}
