export interface BapCity {
  id: string;
  name: string;
  bapNgM3: number;
  no2: number;
  pm10: number;
  pm25: number;
}

/** Omni ecology/benzoapyrene city dataset (obc = outdoor B[a]P ng/m³). */
export const BAP_CITIES: readonly BapCity[] = [
  { id: 'austria-graz', name: "Austria - Graz", bapNgM3: 1.4, no2: 43, pm10: 0, pm25: 0 },
  { id: 'austria-innsbruck', name: "Austria - Innsbruck", bapNgM3: 0.73, no2: 42, pm10: 0, pm25: 0 },
  { id: 'austria-wien', name: "Austria - Wien", bapNgM3: 0.32, no2: 49, pm10: 0, pm25: 0 },
  { id: 'belgium-antwerpen', name: "Belgium - Antwerpen", bapNgM3: 0.18, no2: 45, pm10: 0, pm25: 0 },
  { id: 'belgium-brussels', name: "Belgium - Brussels", bapNgM3: 0.15, no2: 45, pm10: 0, pm25: 0 },
  { id: 'bulgaria-plovdiv', name: "Bulgaria - Plovdiv", bapNgM3: 3.46, no2: 0, pm10: 75, pm25: 0 },
  { id: 'bulgaria-sofia', name: "Bulgaria - Sofia", bapNgM3: 2.26, no2: 0, pm10: 75, pm25: 0 },
  { id: 'china-beijing', name: "China - Beijing", bapNgM3: 9.3, no2: 63, pm10: 122, pm25: 95 },
  { id: 'croatia-zagreb', name: "Croatia - Zagreb", bapNgM3: 1.77, no2: 42, pm10: 70, pm25: 0 },
  { id: 'cyprus-lemesos', name: "Cyprus - Lemesos", bapNgM3: 0.11, no2: 0, pm10: 0, pm25: 0 },
  { id: 'czech-republic-ostrava', name: "Czech Republic - Ostrava", bapNgM3: 3.67, no2: 40, pm10: 61, pm25: 25 },
  { id: 'czech-republic-praha', name: "Czech Republic - Praha", bapNgM3: 0.91, no2: 42, pm10: 0, pm25: 0 },
  { id: 'denmark-copenhagen', name: "Denmark - Copenhagen", bapNgM3: 0.24, no2: 49, pm10: 0, pm25: 0 },
  { id: 'estonia-tallinn', name: "Estonia - Tallinn", bapNgM3: 0.18, no2: 0, pm10: 0, pm25: 0 },
  { id: 'finland-helsinki', name: "Finland - Helsinki", bapNgM3: 0.29, no2: 43, pm10: 0, pm25: 0 },
  { id: 'france-bordeaux', name: "France - Bordeaux", bapNgM3: 0.32, no2: 0, pm10: 0, pm25: 0 },
  { id: 'france-paris', name: "France - Paris", bapNgM3: 0.18, no2: 63, pm10: 54, pm25: 25 },
  { id: 'germany-berlin', name: "Germany - Berlin", bapNgM3: 0.28, no2: 48, pm10: 50, pm25: 0 },
  { id: 'germany-frankfurt', name: "Germany - Frankfurt", bapNgM3: 0.22, no2: 53, pm10: 0, pm25: 0 },
  { id: 'greece-athens', name: "Greece - Athens", bapNgM3: 0.7, no2: 57, pm10: 61, pm25: 0 },
  { id: 'hungary-budapest', name: "Hungary - Budapest", bapNgM3: 0.9, no2: 52, pm10: 60, pm25: 0 },
  { id: 'hungary-debrecen', name: "Hungary - Debrecen", bapNgM3: 1.73, no2: 0, pm10: 0, pm25: 0 },
  { id: 'india-delhi', name: "India - Delhi", bapNgM3: 5.9, no2: 63, pm10: 240, pm25: 93 },
  { id: 'india-kolkata', name: "India - Kolkata", bapNgM3: 14.3, no2: 50, pm10: 445, pm25: 313 },
  { id: 'ireland-cork', name: "Ireland - Cork", bapNgM3: 0.33, no2: 0, pm10: 0, pm25: 0 },
  { id: 'ireland-dublin', name: "Ireland - Dublin", bapNgM3: 0.26, no2: 0, pm10: 0, pm25: 0 },
  { id: 'italy-rome', name: "Italy - Rome", bapNgM3: 0.42, no2: 52, pm10: 54, pm25: 0 },
  { id: 'italy-turin', name: "Italy - Turin", bapNgM3: 1.02, no2: 55, pm10: 84, pm25: 27 },
  { id: 'italy-venezia', name: "Italy - Venezia", bapNgM3: 1.14, no2: 40, pm10: 80, pm25: 28 },
  { id: 'japan-hiroshima', name: "Japan - Hiroshima", bapNgM3: 0.52, no2: 0, pm10: 0, pm25: 0 },
  { id: 'japan-osaka', name: "Japan - Osaka", bapNgM3: 0.25, no2: 0, pm10: 0, pm25: 0 },
  { id: 'korea-seoul', name: "Korea - Seoul", bapNgM3: 1.41, no2: 0, pm10: 0, pm25: 0 },
  { id: 'latvia-liepaja', name: "Latvia - Liepaja", bapNgM3: 0.76, no2: 0, pm10: 0, pm25: 0 },
  { id: 'latvia-riga', name: "Latvia - Riga", bapNgM3: 0.7, no2: 51, pm10: 55, pm25: 0 },
  { id: 'lithuana-kaunas', name: "Lithuana - Kaunas", bapNgM3: 1.76, no2: 0, pm10: 0, pm25: 0 },
  { id: 'lithuania-iauliai', name: "Lithuania - Šiauliai", bapNgM3: 1.24, no2: 0, pm10: 0, pm25: 0 },
  { id: 'netherlands-rotterdam', name: "Netherlands - Rotterdam", bapNgM3: 0.08, no2: 48, pm10: 0, pm25: 0 },
  { id: 'norway-oslo', name: "Norway - Oslo", bapNgM3: 0.43, no2: 45, pm10: 0, pm25: 0 },
  { id: 'poland-cracow', name: "Poland - Cracow", bapNgM3: 5.4, no2: 52, pm10: 87, pm25: 34.3 },
  { id: 'poland-warsaw', name: "Poland - Warsaw", bapNgM3: 1.6, no2: 52, pm10: 63, pm25: 27.6 },
  { id: 'portugal-oporto', name: "Portugal - Oporto", bapNgM3: 1.49, no2: 65, pm10: 0, pm25: 0 },
  { id: 'slovenia-ljubljana', name: "Slovenia - Ljubljana", bapNgM3: 1.02, no2: 0, pm10: 51, pm25: 0 },
  { id: 'slovenia-maribor', name: "Slovenia - Maribor", bapNgM3: 1, no2: 0, pm10: 0, pm25: 0 },
  { id: 'spain-barcelona', name: "Spain - Barcelona", bapNgM3: 0.13, no2: 45, pm10: 0, pm25: 0 },
  { id: 'spain-madrid', name: "Spain - Madrid", bapNgM3: 0.1, no2: 47, pm10: 0, pm25: 0 },
  { id: 'switzerland-z-rich', name: "Switzerland - Zürich", bapNgM3: 0.12, no2: 43, pm10: 0, pm25: 0 },
  { id: 'turkey-istanbul', name: "Turkey - Istanbul", bapNgM3: 1.2, no2: 70, pm10: 58, pm25: 0 },
  { id: 'united-kingdom-derry', name: "United Kingdom - Derry", bapNgM3: 0.86, no2: 0, pm10: 0, pm25: 0 },
  { id: 'united-kingdom-london', name: "United Kingdom - London", bapNgM3: 0.16, no2: 57, pm10: 0, pm25: 0 },
  { id: 'usa-atlanta', name: "USA - Atlanta", bapNgM3: 0.21, no2: 0, pm10: 0, pm25: 0 },
  { id: 'usa-los-angeles', name: "USA - Los Angeles", bapNgM3: 0.08, no2: 0, pm10: 0, pm25: 0 },
] as const;

export function findCity(id: string): BapCity | undefined {
  return BAP_CITIES.find((c) => c.id === id);
}
