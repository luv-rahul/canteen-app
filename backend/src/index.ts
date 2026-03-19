import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import snacksRouter from "./routes/snacks";
import studentsRouter from "./routes/students";
import ordersRouter from "./routes/orders";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/canteen_db";

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/snacks", snacksRouter);
app.use("/students", studentsRouter);
app.use("/orders", ordersRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "OK", message: "Canteen API running..." });
});

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

export default app;
