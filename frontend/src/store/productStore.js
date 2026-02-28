import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const productStore = create((set, get) => ({
  products: [],
  product: null,

  addProduct: async (data) => {
    try {
      const res = await axiosInstance.post("/add-product", data);
      set({ products: res.data });
      toast.success("Product Added Successfully.");
    } catch (error) {
      toast.error("error while Adding new Product.");
    }
  },
  fetchProducts: async () => {
    try {
      const res = await axiosInstance.get("/fetch-products");
      set({ products: res.data });
      toast.success("All Products Fetched Successfully.");
    } catch (error) {
      toast.error("error while fetching products.");
    }
  },

  viewProduct: async (productId) => {
    try {
      const res = await axiosInstance.get(`/view-product/${productId}`);
      set({ product: res.data });
      toast.success("viewProduct fetched.");
    } catch (error) {
      toast.error("error during viewProduct.");
    }
  },
  search: async (text) => {
    try {
      const res = await axiosInstance.post("/search", { text });
      set({ products: res.data });
    } catch (error) {
      toast.error("error while searching.");
    }
  },
}));
