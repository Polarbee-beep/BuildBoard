import { Router } from "express";
import * as controller from "../controllers/commissionController.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

router.get("/", controller.listCommissions);
router.get("/:id", validateId, controller.getCommission);
router.post("/", controller.createCommission);
router.put("/:id", validateId, controller.updateCommission);
router.delete("/:id", validateId, controller.deleteCommission);

export default router;
