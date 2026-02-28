import { json } from "express";
import cloudinary from "../lib/cloudinary.js";
import Products from "../models/Products.js";

export const fetchProducts = async (req, res) => {
  try {
    const products = await Products.find({});
    console.log(products);
    return res.status(200).json(products);
  } catch (error) {
    console.log("error fetching products.".error);
    return res
      .status(500)
      .json({ message: "server error while fetching products." });
  }
};

export const addProduct = async (req, res) => {
  const { name, description, price, discount, category, image } = req.body;
  try {
    if (!name || !description || !price || !discount || !category || !image) {
      return res
        .status(400)
        .json({ message: "all product fields are required." });
    }

    const uploadImage = await cloudinary.uploader.upload(image);
    if (!uploadImage) {
      return res.status(400).json({ message: "image not uploaded." });
    }
    const newProduct = new Products({
      name,
      description,
      price,
      discount,
      category,
      afterDiscount: Math.floor((price * (100 - discount)) / 100),
      rating: Math.floor(Math.random() * 1000),
      image: uploadImage.secure_url,
    });
    await newProduct.save();
    return res.status(201).json(newProduct);
  } catch (error) {
    console.log("error at add product api.", error);
    return res
      .status(500)
      .json({ message: "Server error while adding new product." });
  }
};

export const viewProduct = async (req, res) => {
  const productId = req.params.id;

  try {
    const product = await Products.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "product not found." });
    }
    return res.status(200).json(product);
  } catch (error) {
    console.log("error while fetching product.", error);
    return res
      .status(500)
      .json({ message: "Server error while fetching product." });
  }
};

export const searchProduct = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: "search Text required." });
    }
    const searchProducts = await Products.find({
      name: { $regex: text, $options: "i" },
    });
    return res.status(200).json(searchProducts);
  } catch (error) {
    console.error("searchProduct error", error);
    return res
      .status(500)
      .json({ message: "Server error while searching Products." });
  }
};
