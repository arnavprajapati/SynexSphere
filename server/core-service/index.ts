import "dotenv/config";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/db.js";
import citizenRoutes from "./citizen/routes/challenge.js";
import governmentRoutes from "./government/routes/governmentChallenge.js";
import universityRoutes from "./university/routes/universityProposal.js";
import teamRoutes from "./team/routes/team.js";
import industryRoutes from "./industry/routes/industry.js";

dotenv.config({ override: true });

connectDb();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Core Service is running" });
});

app.use("/api/v1/citizen/challenges", citizenRoutes);
app.use("/api/v1/government/challenges", governmentRoutes);
app.use("/api/v1/government", governmentRoutes);
app.use("/api/v1/university", universityRoutes);
app.use("/api/v1/teams", teamRoutes);
app.use("/api/v1/industry", industryRoutes);

const port = process.env.PORT || 5002;

app.listen(port, () => {
  console.log(`Core service is running on port ${port}`);
});

