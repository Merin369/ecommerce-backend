import express from "express";
import { getProducts, addProduct } from "../controllers/productController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/", getProducts);
router.post("/", protect, adminOnly, addProduct);
export default router;