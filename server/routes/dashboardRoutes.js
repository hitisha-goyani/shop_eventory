import express from "express";
import Product from "../models/Product.js";
import Sale from "../models/Sale.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, async (req, res) => {
  const products = await Product.countDocuments();
  const lowStock = await Product.countDocuments({ stock: { $lt: 5 } });

  const todaySales = await Sale.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0))
        }
      }
    },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  const revenue = await Sale.aggregate([
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  res.json({
    products,
    lowStock,
    todaySales: todaySales[0]?.total || 0,
    revenue: revenue[0]?.total || 0
  });
});

export default router;
