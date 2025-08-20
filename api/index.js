import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.route.js";
import postRoutes from "./routes/post.route.js";
import commentRoutes from "./routes/comment.route.js";
import cookieParser from "cookie-parser";
import path from "path";
import morgan from "morgan";
import { logger } from "./logger.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO)
  .then(() => {
    logger.info("MongoDB connected");
  })
  .catch((err) => {
    logger.error(`MongoDB connection error: ${err.message}`);
  });

const __dirname = path.resolve();

const app = express();

// Use Winston with Morgan to log HTTP requests
app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  })
);

app.use(express.json());
app.use(cookieParser());

app.listen(3000, () => {
  logger.info("Server is running on port 3000");
});

app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);
app.use("/api/comment", commentRoutes);

app.use(express.static(path.join(__dirname, "/client/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});

// Error-handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  logger.error(`Error: ${message} - Status Code: ${statusCode}`);

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});
