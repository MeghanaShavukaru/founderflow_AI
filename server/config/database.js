import mongoose from "mongoose";

export let databaseMode = "memory";
let connectionPromise;

export async function connectDatabase() {
  if (databaseMode === "mongo" || connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.log("MONGODB_URI not set. Using in-memory storage.");
    return;
  }

  try {
    connectionPromise = mongoose.connect(uri);
    await connectionPromise;
    databaseMode = "mongo";
    console.log("MongoDB connected.");
  } catch (error) {
    connectionPromise = null;
    console.warn("MongoDB connection failed. Falling back to in-memory storage.");
    console.warn(error.message);
  }
}
