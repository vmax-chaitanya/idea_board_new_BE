require("dotenv").config();

const express = require("express");
const ideasRouter = require("./src/routes/ideas.routes");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const allowedOrigins = new Set([
  "https://idea-board-new-fe.vercel.app",
  ...String(process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (!origin || allowedOrigins.has(origin)) {
    if (origin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
    }
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");

    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Origin not allowed.",
  });
});

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "API running" });
});

app.use("/api/ideas", ideasRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
