require("dotenv").config();

const express = require("express");
const cors = require("cors");

const analyzeRoutes = require("./routes/analyze");
const jobsRoutes = require("./routes/jobs");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 Madar Backend is Running");
});

app.use("/api/analyze", analyzeRoutes);
app.use("/api/jobs", jobsRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});