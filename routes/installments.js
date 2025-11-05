// routes/installments.js
import express from "express";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

// Dummy data (you can later connect this to MongoDB)
const installments = [
  { id: 1, animal: "Cow A", amount: 5000, status: "paid", date: "9/1/2025" },
  { id: 2, animal: "Cow B", amount: 3000, status: "pending", date: "9/15/2025" },
  { id: 3, animal: "Buffalo C", amount: 4000, status: "overdue", date: "9/20/2025" },
];

router.get("/", verifyToken, (req, res) => {
  res.json(installments);
});

export default router;
