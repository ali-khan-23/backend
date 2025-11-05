// ✅ backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info from token
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

export default verifyToken;
