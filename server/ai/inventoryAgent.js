import Product from "../models/Product.js";
import Notification from "../models/Notification.js";

const inventoryAgent = async () => {
  const products = await Product.find();

  for (let p of products) {
    if (p.quantity <= p.lowStockThreshold) {
      await Notification.create({
        message: `Low stock: ${p.name}`,
        type: "low_stock"
      });
    }
  }
};

export default inventoryAgent;
