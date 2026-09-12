import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/db.js";
import citizenRoutes from "./citizen/routes/challenge.js";

dotenv.config({ override: true });

connectDb();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Core Service is running" });
});

app.use("/api/v1/citizen/challenges", citizenRoutes);

const port = process.env.PORT || 5002;

app.listen(port, () => {
  console.log(`Core service is running on port ${port}`);
});

