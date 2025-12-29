import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number,
  lowStockThreshold: Number
});

export default mongoose.model("Product", productSchema);
