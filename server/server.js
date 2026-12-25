import cors from "cors";
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());

const userSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model("User", userSchema, "users");

app.get("/users", async (_request, response, next) => {
  try {
    const users = await User.find(
      {},
      {
        password: 0,
        passwordHash: 0,
      },
    ).lean();

    response.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  console.error("Server error:", error);
  response.status(500).json({ message: "Failed to fetch users" });
});

const startServer = async () => {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is required");
  }

  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB connected");

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
