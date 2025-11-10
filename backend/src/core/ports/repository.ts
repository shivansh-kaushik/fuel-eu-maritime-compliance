export type Route = {
  id: number;
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumptionT: number;
  distanceKm: number;
  totalEmissionsT: number;
  isBaseline: boolean;
};

export interface RoutesRepository {
  getAll(): Promise<Route[]>;
  setBaseline(id: number): Promise<void>;
}
