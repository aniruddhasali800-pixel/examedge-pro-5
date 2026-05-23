import mongoose from "mongoose";
import fs from "fs";

const connectDb = async () => {
    try {
        if (!process.env.MONGODB_URL) {
            console.warn("MONGODB_URL not found in .env, skipping DB connection");
            return;
        }
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB Connected");
        fs.appendFileSync("mongo_status.txt", `${new Date().toISOString()}: MongoDB Connected\n`);
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        fs.appendFileSync("mongo_status.txt", `${new Date().toISOString()}: MongoDB Error: ${error.message}\n`);
        console.log("Server will continue running in limited mode (no DB functionality)");
    }
}

export default connectDb