import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

export const connectMongoDb = async () => {
     try {
          await mongoose.connect(process.env.MONGO_URI, { dbName: process.env.dbName });
          console.log("Database connection successfully !!");
     } catch (err) {
          console.log("Database connection failed!", err.message);
          process.exit(1);
     }
}