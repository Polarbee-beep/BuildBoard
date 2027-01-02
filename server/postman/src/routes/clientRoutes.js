import { Router } from "express";
import * as c from "../controllers/clientController.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

router.get("/", c.list);
router.post("/", c.create);
router.get("/:id", validateId, c.get);
router.put("/:id", validateId, c.update);
router.delete("/:id", validateId, c.remove);
router.get("/:id/commissions", validateId, c.commissions);

export default router;