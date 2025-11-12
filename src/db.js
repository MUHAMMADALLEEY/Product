import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shopdb";
  await mongoose.connect(uri, { autoIndex: true });
  console.log("Mongo connected");
}
