require("dotenv").config();

const express = require("express");
const ideasRouter = require("./src/routes/ideas.routes");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "API running" });
});

app.use("/api/ideas", ideasRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
