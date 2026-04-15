import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectMongoDb = async () => {
     const { MONGO_URI, DB_NAME } = process.env;
     try {
          await mongoose.connect(MONGO_URI, { dbName: DB_NAME });
          console.log("Database connection successfully !!");
     } catch (err) {
          console.log("Database connection failed!", err.message);
          process.exit(1);
     }
}