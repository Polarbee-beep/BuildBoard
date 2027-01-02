import { Router } from "express";
import * as controller from "../controllers/commissionController.js";
import { validateId } from "../middleware/validateId.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.get("/", controller.listCommissions);
router.post("/", validate("commission"), controller.createCommission);
router.get("/:id", validateId, controller.getCommission);
router.put("/:id", validateId, validate("commission"), controller.updateCommission);
router.delete("/:id", validateId, controller.deleteCommission);
router.get("/:id/updates", validateId, controller.listUpdates);
router.post("/:id/updates", validateId, validate("update"), controller.createUpdate);
router.get("/:id/budget", validateId, controller.convertBudget);

export default router;