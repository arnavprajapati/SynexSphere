import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error("MONGO_URI is not defined in environment variables");
      return;
    }
    await mongoose.connect(mongoUri, {
      dbName: "Synexsphere",
    });
    console.log("Core Service connected to MongoDB");
  } catch (error) {
    console.error("Core Service MongoDB connection error:", error);
  }
};

export default connectDb;

