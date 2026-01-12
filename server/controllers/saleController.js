import Sale from "../models/Sale.js";
import Product from "../models/Product.js";

export const createSale = async (req, res) => {
  const { items, totalAmount } = req.body;
  let profit = 0;

  for (const item of items) {
    const product = await Product.findById(item.productId);
    product.stock -= item.qty;

    profit +=
      (product.sellingPrice - product.purchasePrice) * item.qty;

    await product.save();
  }

  const sale = await Sale.create({ items, totalAmount, profit });
  res.json(sale);
};
