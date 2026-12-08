/** Omni fish tissue mercury concentrations (ppm / mg·kg⁻¹). */

export const FISH_SPECIES = [
  {
    "id": "anchovies",
    "name": "Anchovies",
    "ppm": 0.103
  },
  {
    "id": "bass-chilean",
    "name": "Bass (Chilean)",
    "ppm": 0.357
  },
  {
    "id": "bass-freshwater",
    "name": "Bass (freshwater)",
    "ppm": 0.17
  },
  {
    "id": "bass-saltwater",
    "name": "Bass (saltwater)",
    "ppm": 0.288
  },
  {
    "id": "carp",
    "name": "Carp",
    "ppm": 0.156
  },
  {
    "id": "catfish",
    "name": "Catfish",
    "ppm": 0.118
  },
  {
    "id": "clams",
    "name": "Clams",
    "ppm": 0.028
  },
  {
    "id": "cod",
    "name": "Cod",
    "ppm": 0.087
  },
  {
    "id": "crab",
    "name": "Crab",
    "ppm": 0.098
  },
  {
    "id": "croaker",
    "name": "Croaker",
    "ppm": 0.092
  },
  {
    "id": "eel",
    "name": "Eel",
    "ppm": 0.186
  },
  {
    "id": "flatfish-flounder-sole",
    "name": "Flatfish (flounder, sole)",
    "ppm": 0.119
  },
  {
    "id": "grouper",
    "name": "Grouper",
    "ppm": 0.417
  },
  {
    "id": "haddock",
    "name": "Haddock",
    "ppm": 0.164
  },
  {
    "id": "hake",
    "name": "Hake",
    "ppm": 0.146
  },
  {
    "id": "halibut",
    "name": "Halibut",
    "ppm": 0.254
  },
  {
    "id": "herring",
    "name": "Herring",
    "ppm": 0.042
  },
  {
    "id": "lobster",
    "name": "Lobster",
    "ppm": 0.153
  },
  {
    "id": "mackerel",
    "name": "Mackerel",
    "ppm": 0.586
  },
  {
    "id": "marlin",
    "name": "Marlin",
    "ppm": 1.517
  },
  {
    "id": "mullet",
    "name": "Mullet",
    "ppm": 0.05
  },
  {
    "id": "mussels",
    "name": "Mussels",
    "ppm": 0.028
  },
  {
    "id": "orange-roughy",
    "name": "Orange roughy",
    "ppm": 0.513
  },
  {
    "id": "oysters",
    "name": "Oysters",
    "ppm": 0.02
  },
  {
    "id": "pike",
    "name": "Pike",
    "ppm": 0.404
  },
  {
    "id": "pollock",
    "name": "Pollock",
    "ppm": 0.058
  },
  {
    "id": "salmon",
    "name": "Salmon",
    "ppm": 0.048
  },
  {
    "id": "sardines",
    "name": "Sardines",
    "ppm": 0.079
  },
  {
    "id": "scallops",
    "name": "Scallops",
    "ppm": 0.04
  },
  {
    "id": "seabass-black",
    "name": "Seabass (black)",
    "ppm": 0.12
  },
  {
    "id": "shark-all",
    "name": "Shark (all)",
    "ppm": 0.882
  },
  {
    "id": "sheepshead",
    "name": "Sheepshead",
    "ppm": 0.166
  },
  {
    "id": "shrimp",
    "name": "Shrimp",
    "ppm": 0.053
  },
  {
    "id": "snapper",
    "name": "Snapper",
    "ppm": 0.23
  },
  {
    "id": "squid",
    "name": "Squid",
    "ppm": 0.044
  },
  {
    "id": "swordfish",
    "name": "Swordfish",
    "ppm": 0.893
  },
  {
    "id": "tilapia",
    "name": "Tilapia",
    "ppm": 0.019
  },
  {
    "id": "tilefish",
    "name": "Tilefish",
    "ppm": 0.883
  },
  {
    "id": "trout",
    "name": "Trout",
    "ppm": 0.344
  },
  {
    "id": "tuna-fresh-all-types",
    "name": "Tuna (fresh, all types)",
    "ppm": 0.45
  },
  {
    "id": "tuna-fresh-albacore",
    "name": "Tuna (fresh Albacore)",
    "ppm": 0.317
  },
  {
    "id": "tuna-fresh-bigeye",
    "name": "Tuna (fresh bigeye)",
    "ppm": 0.582
  },
  {
    "id": "tuna-wild-bluefin",
    "name": "Tuna (wild bluefin)",
    "ppm": 0.796
  },
  {
    "id": "tuna-fresh-skipjack",
    "name": "Tuna (fresh skipjack)",
    "ppm": 0.198
  },
  {
    "id": "tuna-fresh-yellowfin",
    "name": "Tuna (fresh yellowfin)",
    "ppm": 0.27
  },
  {
    "id": "tuna-canned-white-albacore",
    "name": "Tuna (canned \"white\" - Albacore)",
    "ppm": 0.328
  },
  {
    "id": "tuna-canned-light-skipjack",
    "name": "Tuna (canned \"light\" - skipjack)",
    "ppm": 0.118000001
  },
  {
    "id": "seatrout",
    "name": "Seatrout",
    "ppm": 0.361
  },
  {
    "id": "whiting",
    "name": "Whiting",
    "ppm": 0.04
  }
] as const;

export type FishSpeciesId = (typeof FISH_SPECIES)[number]['id'];

/** EPA-style weekly methylmercury reference used by Omni: 0.7 µg/kg·bw/week. */
export const WEEKLY_SAFE_UG_PER_KG = 0.7;
