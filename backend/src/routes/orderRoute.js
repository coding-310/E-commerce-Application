import express from "express";
import { checkAuth } from "../middlewares/authMiddleware.js";
import { fetchOrders, placeOrder } from "../controllers/ordersController.js";

const router = express.Router();

router.get("/fetch-orders", checkAuth, fetchOrders);

router.post("/place-order", checkAuth, placeOrder);

export default router;
