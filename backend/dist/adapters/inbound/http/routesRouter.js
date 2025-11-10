import { Router } from "express";
import { routesRepo } from "../../outbound/postgres/routesRepo";
const router = Router();
router.get("/", async (_, res) => {
    res.json(await routesRepo.getAll());
});
router.post("/:id/baseline", async (req, res) => {
    await routesRepo.setBaseline(Number(req.params.id));
    res.sendStatus(204);
});
export default router;
