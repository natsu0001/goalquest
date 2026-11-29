
import express from "express";
import cors from "cors";

import apiRouter from "./routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TaskFlow API",
    endpoints: {
      health: "/api/health",
      tasks: "/api/tasks",
    },
  });
});

// API routes
app.use("/api", apiRouter);

// Error handler
app.use(errorHandler);

export default app;
