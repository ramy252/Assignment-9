import mongoose from "mongoose";

import { MONGO_URI } from "../config/process.js";

export const connectToDatabase = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Database connected");
    });
    mongoose.connection.on("error", (error) => {
      console.log("Database connection failed", error);
    });
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
  } catch (error) {
    console.log("Database connection failed", error);
  }
};
