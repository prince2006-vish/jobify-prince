import express from "express";
import connectDatabase from "./connectDb.js";
import userRouter from "./routes/user.routes.js";
import cors from "cors";

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

// Routes
app.use("/api/user", userRouter);

// 🔥 IMPORTANT: Render PORT
const PORT = process.env.PORT || 8080;

// Start server after DB connection
(async () => {
  try {
    await connectDatabase();
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("DB Connection Failed:", error);
  }
})();
