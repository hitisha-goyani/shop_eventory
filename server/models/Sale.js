import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
  items: Array,
  totalAmount: Number,
  profit: Number
}, { timestamps: true });

export default mongoose.model("Sale", saleSchema);
