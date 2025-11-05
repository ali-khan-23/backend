// routes/vouchers.js
import express from "express";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

// Dummy data for now (you can later pull this from MongoDB/MySQL)
const vouchers = [
  { month: "January", title: "Winter Start Offer", code: "JAN10", discount: "10%", status: "Paid" },
  { month: "February", title: "Valentine Deal", code: "FEB14", discount: "14%", status: "Unused" },
  { month: "March", title: "Spring Sale", code: "MAR20", discount: "20%", status: "Paid" },
  // ... more months
];

router.get("/", verifyToken, (req, res) => {
  res.json(vouchers);
});

export default router;
