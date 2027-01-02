import express from "express";
import cors from "cors";
import commissionRoutes from "./routes/commissionRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import { logger } from "./middleware/logger.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/api/commissions", commissionRoutes);
app.use("/api/clients", clientRoutes);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler (must be last, 4 parameters)
app.use((err, req, res, next) => {
  if (err.code === "23505") return res.status(409).json({ message: "Already exists" });
  if (err.code === "23503" || err.code === "23001") {
    return req.method === "DELETE"
      ? res.status(409).json({ message: "Record is in use" })
      : res.status(400).json({ message: "Referenced record does not exist" });
  }
  if (err.status === 400 || ["23514", "22003"].includes(err.code)) {
    return res.status(400).json({ message: "Invalid input" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;