import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();


const connectDb = async () => {
  try {
    // console.log(process.env.DB_ULR)
    await mongoose.connect(process.env.DB_ULR);
    console.log("✅ Connection with database is ready");
  } catch (error) {
    console.error("❌ Error connecting to DB:", error);
    process.exit(1); // stop server if DB not connected
  }
};

export default connectDb