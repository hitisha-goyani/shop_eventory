import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  const token = jwt.sign(
    { id: user._id, role: user.role },
    "shop"
  );
  res.json({ token });
});

export default router;
