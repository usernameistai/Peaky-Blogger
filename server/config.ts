import mongoose from "mongoose";
import dotenv from "dotenv";
import { setServers } from "node:dns";
// setServers(['8.8.8.8']);
// Load environment variables from .env
dotenv.config();

// Windows development DNS workaround
if (process.platform === "win32" && process.env.NODE_ENV !== "production") {
  setServers(["8.8.8.8"]);
}

// MongoDB connection
// export const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/peakyblogger';
const configuredDbUrl = process.env.DB_URL;

if (!configuredDbUrl && process.env.NODE_ENV === "production") {
  throw new Error("DB_URL is missing from environment variables");
}

export const dbUrl = configuredDbUrl || "mongodb://localhost:27017/peakyblogger";
export const port = Number(process.env.PORT) || 5000;

console.log("DB_URL loaded:", !!process.env.DB_URL);
console.log("Using Atlas:", dbUrl.startsWith("mongodb+srv://"));

export const connectDB = async () => {
  try {
    // console.log("Using Mongo URI:", dbUrl);
    await mongoose.connect(dbUrl);
    console.log("💚 MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection error", err);
    // process.exit(1);
    throw err;
  }
};