import express from "express";
import { checkAuth } from "../middlewares/authMiddleware.js";
import {
  addProduct,
  fetchProducts,
  searchProduct,
  viewProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/fetch-products", checkAuth, fetchProducts);

router.post("/add-product", checkAuth, addProduct);

router.get("/view-product/:id", checkAuth, viewProduct);

router.post("/search", searchProduct);

export default router;
