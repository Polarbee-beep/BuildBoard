import { Router } from "express";
import * as controller from "../controllers/clientController.js";
import { validateId } from "../middleware/validateId.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.get("/", controller.listClients);
router.post("/", validate("client"), controller.createClient);
router.get("/:id", validateId, controller.getClient);
router.put("/:id", validateId, validate("client"), controller.updateClient);
router.delete("/:id", validateId, controller.deleteClient);
router.get("/:id/commissions", validateId, controller.listClientCommissions);

export default router;