import Product from "../models/Product.js";
import Sale from "../models/Sale.js";

export const getDashboardStats = async (req, res) => {
  const products = await Product.countDocuments();
  const lowStock = await Product.countDocuments({ stock: { $lt: 5 } });

  const revenue = await Sale.aggregate([
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  res.json({
    products,
    lowStock,
    revenue: revenue[0]?.total || 0
  });
};
