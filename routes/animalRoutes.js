import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
// import Animal from "../models/Animal.js"; // keep this line commented for now

const router = express.Router();

// ✅ TEMP FIX — Return dummy data for testing (no auth yet)
router.get("/", async (req, res) => {
  try {
    const dummyAnimals = [
      { _id: 1, name: "Bella", type: "Cow", price: 40000, purchaseDate: new Date() },
      { _id: 2, name: "Max", type: "Buffalo", price: 50000, purchaseDate: new Date() },
      { _id: 3, name: "Luna", type: "Goat", price: 25000, purchaseDate: new Date() },
      { _id: 4, name: "Rocky", type: "Sheep", price: 22000, purchaseDate: new Date() },
      { _id: 5, name: "Daisy", type: "Cow", price: 43000, purchaseDate: new Date() },
    ];
    res.json(dummyAnimals);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
