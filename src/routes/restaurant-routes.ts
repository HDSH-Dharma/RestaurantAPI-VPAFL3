import { Router } from "express";
import { RestaurantController } from "../controllers/restaurant-controller";

const router = Router();
router.post("/", RestaurantController.create);
router.get("/", RestaurantController.list);
router.put("/:id", RestaurantController.update);
router.delete("/:id", RestaurantController.delete);

export default router;