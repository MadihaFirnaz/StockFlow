import express from "express";
import { createPurchase } from "../controllers/purchaseController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();

router.use(authMiddleware);

router.post("/", createPurchase);

export default router;