console.log("✅ server.js is running...");

import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("✅ SkillForge Backend is running...");
});

const PORT = process.env.PORT || 5000;

// Add a console.log before listen
console.log("🟡 About to start server...");

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
