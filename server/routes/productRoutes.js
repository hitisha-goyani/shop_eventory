import express from "express";
import { addProduct, getProducts } from "../controllers/productController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, addProduct);
router.get("/", protect, getProducts);

export default router;
