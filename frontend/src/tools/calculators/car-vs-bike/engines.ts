export interface CarEngineOption {
  id: string;
  name: string;
  co2GKm: number;
  noxGKm: number;
}

export const CAR_ENGINES: readonly CarEngineOption[] = [
  { id: "petrol-2000-or-older", name: "Petrol 2000 or older", co2GKm: 177.4, noxGKm: 0.15 },
  { id: "petrol-2001", name: "Petrol 2001", co2GKm: 175.3, noxGKm: 0.15 },
  { id: "petrol-2002", name: "Petrol 2002", co2GKm: 173.5, noxGKm: 0.15 },
  { id: "petrol-2003", name: "Petrol 2003", co2GKm: 171.7, noxGKm: 0.15 },
  { id: "petrol-2004", name: "Petrol 2004", co2GKm: 170, noxGKm: 0.15 },
  { id: "petrol-2005", name: "Petrol 2005", co2GKm: 168.1, noxGKm: 0.08 },
  { id: "petrol-2006", name: "Petrol 2006", co2GKm: 164.9, noxGKm: 0.08 },
  { id: "petrol-2007", name: "Petrol 2007", co2GKm: 161.6, noxGKm: 0.15 },
  { id: "petrol-2008", name: "Petrol 2008", co2GKm: 156.6, noxGKm: 0.08 },
  { id: "petrol-2009", name: "Petrol 2009", co2GKm: 147.6, noxGKm: 0.08 },
  { id: "petrol-2010", name: "Petrol 2010", co2GKm: 142.5, noxGKm: 0.06 },
  { id: "petrol-2011", name: "Petrol 2011", co2GKm: 137.6, noxGKm: 0.06 },
  { id: "petrol-2012", name: "Petrol 2012", co2GKm: 133.7, noxGKm: 0.06 },
  { id: "petrol-2013", name: "Petrol 2013", co2GKm: 128.5, noxGKm: 0.06 },
  { id: "petrol-2014", name: "Petrol 2014", co2GKm: 125.6, noxGKm: 0.06 },
  { id: "petrol-2015", name: "Petrol 2015", co2GKm: 122.5, noxGKm: 0.06 },
  { id: "petrol-2016-or-newer", name: "Petrol 2016 or newer", co2GKm: 95, noxGKm: 0.06 },
  { id: "diesel-2000-or-older", name: "Diesel 2000 or older", co2GKm: 160.3, noxGKm: 0.5 },
  { id: "diesel-2001", name: "Diesel 2001", co2GKm: 159.7, noxGKm: 0.5 },
  { id: "diesel-2002", name: "Diesel 2002", co2GKm: 158.1, noxGKm: 0.5 },
  { id: "diesel-2003", name: "Diesel 2003", co2GKm: 157.7, noxGKm: 0.5 },
  { id: "diesel-2004", name: "Diesel 2004", co2GKm: 156.2, noxGKm: 0.5 },
  { id: "diesel-2005", name: "Diesel 2005", co2GKm: 156.5, noxGKm: 0.25 },
  { id: "diesel-2006", name: "Diesel 2006", co2GKm: 157.9, noxGKm: 0.25 },
  { id: "diesel-2007", name: "Diesel 2007", co2GKm: 156.3, noxGKm: 0.25 },
  { id: "diesel-2008", name: "Diesel 2008", co2GKm: 151.2, noxGKm: 0.25 },
  { id: "diesel-2009", name: "Diesel 2009", co2GKm: 145.3, noxGKm: 0.25 },
  { id: "diesel-2010", name: "Diesel 2010", co2GKm: 139.3, noxGKm: 0.18 },
  { id: "diesel-2011", name: "Diesel 2011", co2GKm: 134.5, noxGKm: 0.18 },
  { id: "diesel-2012", name: "Diesel 2012", co2GKm: 131.5, noxGKm: 0.18 },
  { id: "diesel-2013", name: "Diesel 2013", co2GKm: 126.9, noxGKm: 0.18 },
  { id: "diesel-2014", name: "Diesel 2014", co2GKm: 123.2, noxGKm: 0.18 },
  { id: "diesel-2015", name: "Diesel 2015", co2GKm: 119.2, noxGKm: 0.08 },
  { id: "diesel-2016-or-newer", name: "Diesel 2016 or newer", co2GKm: 95, noxGKm: 0.08 },
  { id: "custom-emissions", name: "Custom emissions", co2GKm: 0, noxGKm: 0 },
] as const;

export function findEngine(id: string) {
  return CAR_ENGINES.find((e) => e.id === id);
}
