import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Protected Dashboard Route
router.get("/", verifyToken, (req, res) => {
  try {
    // Mock data — you can later connect this to real collections
    res.status(200).json({
      animals: 5,
      cattle: 8,
      progress: 3,
      installments: 2,
      vouchers: 1,
      breeding: 4,
      feedRecords: 6,
    });
  } catch (err) {
    res.status(500).json({ message: "Error loading dashboard data" });
  }
});

export default router;
