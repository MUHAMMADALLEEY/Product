import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    description: { type: String, default: "" }
  },
  {
    timestamps: true
  }
);

export const Product = mongoose.model("Products", productSchema);
