import mongoose from "mongoose";

let connPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  try {
    if (!connPromise) {
      connPromise = mongoose.connect(process.env.MONGO_URI, {
        dbName: process.env.DB_NAME,
      });
    }
    await connPromise;
    console.log(`MongoDB connected to database: ${process.env.DB_NAME}`);
  } catch (error) {
    connPromise = null;
    console.error("MongoDB connection failed:", error.message);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    throw error;
  }
};

export default connectDB;
