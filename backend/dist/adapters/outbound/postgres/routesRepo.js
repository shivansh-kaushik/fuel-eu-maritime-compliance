import { pool } from "./pgClient";
export const routesRepo = {
    async getAll() {
        const res = await pool.query("SELECT * FROM routes ORDER BY id");
        return res.rows.map(r => ({
            id: r.id,
            routeId: r.route_id,
            vesselType: r.vessel_type,
            fuelType: r.fuel_type,
            year: r.year,
            ghgIntensity: r.ghg_intensity,
            fuelConsumptionT: r.fuel_consumption_t,
            distanceKm: r.distance_km,
            totalEmissionsT: r.total_emissions_t,
            isBaseline: r.is_baseline
        }));
    },
    async setBaseline(id) {
        await pool.query("UPDATE routes SET is_baseline = false");
        await pool.query("UPDATE routes SET is_baseline = true WHERE id=$1", [id]);
    }
};
