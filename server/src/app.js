import express from "express";
import cors from "cors";
import commissionRoutes from "./routes/commissionRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import { deleteUpdate } from "./controllers/commissionController.js";
import { validateId } from "./middleware/validateId.js";
import { errorHandler } from "./middleware/errors.js";
import { logger } from "./middleware/logger.js";

const app = express();

app.use(cors());
app.use(logger);
app.use(express.json());

app.use("/api/commissions", commissionRoutes);
app.use("/api/clients", clientRoutes);
app.delete("/api/updates/:id", validateId, deleteUpdate);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;