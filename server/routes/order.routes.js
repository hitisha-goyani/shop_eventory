import express from "express";
import auth from "../middleware/auth.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Notification from "../models/Notification.js";

const router = express.Router();

router.post("/buy/:id", auth, async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product.quantity <= 0)
    return res.status(400).json("Out of stock");

  product.quantity -= 1;
  await product.save();

  await Order.create({
    userId: req.user.id,
    productId: product._id
  });

  await Notification.create({
    message: `${product.name} purchased`,
    type: "purchase"
  });

  req.io.emit("notify");
  res.json("Purchase successful");
});

export default router;
