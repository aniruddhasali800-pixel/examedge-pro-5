import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const testMongo = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("SUCCESS: MongoDB Connected");
        process.exit(0);
    } catch (error) {
        console.error("FAILURE: MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

testMongo();
