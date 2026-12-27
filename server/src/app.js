import express from "express";
import cors from "cors";
import commissionRoutes from "./routes/commissionRoutes.js";
import { logger } from "./middleware/logger.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/api/commissions", commissionRoutes);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler (must be last, 4 parameters)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;